import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SCREEN_COLUMN } from '@/components/screen';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '@/theme';
import { ClozeBlank } from '@/components/ClozeBlank';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { PhoneticChips } from '@/components/PhoneticChips';
import { DecompositionChips } from '@/components/DecompositionChips';
import { HintPanel } from '@/components/HintPanel';
import { LevelProgress } from '@/components/LevelProgress';
import { ResultBanner } from '@/components/ResultBanner';
import { OptionGrid } from '@/components/OptionGrid';
import { SpellInput } from '@/components/SpellInput';
import { useSession } from '@/hooks/useSession';
import { getDataBundle, type DataBundle } from '@/lib/data';
import type { GradeResult } from '@/lib/grading';
import { speakEnglish } from '@/lib/speech';
import { useHotkeys } from '@/lib/keyboard';
import {
  getCurrentQuestion,
  occurrenceNo,
  parseStartLevel,
  type SessionState,
} from '@/lib/session';

const POS_LABEL: Record<string, string> = {
  n: '名词',
  v: '动词',
  adj: '形容词',
  adv: '副词',
};

export default function QuizScreen() {
  // D11：起始层级走路由参数，不落 SessionState；恢复分支会忽略它（D6）
  const { rootId, level, words, restart } = useLocalSearchParams<{
    rootId: string;
    level?: string;
    words?: string;
    /** '1' = 显式重开（首页「重新开始」）；缺省 = 在途恢复优先 */
    restart?: string;
  }>();
  const startLevel = parseStartLevel(level);
  const wordIds = words && words.trim() ? words.split(',').map((s) => s.trim()).filter(Boolean) : undefined;
  const restartRequested = restart === '1';
  const router = useRouter();
  const bundle = useMemo<DataBundle>(() => getDataBundle(), []);
  const {
    state,
    loading,
    error,
    lastResult,
    lastQuestionId,
    lastPassNo,
    lastScaffolded,
    resumed,
    blocked,
    submit,
    dismissResult,
  } = useSession(rootId, { startLevel, wordIds, restart: restartRequested });

  const question = state ? getCurrentQuestion(state, bundle) : null;
  // 多遍拼写共用同一个 qid，必须把出现次序并进 key，否则后一遍不会清空前一遍的输入
  const questionKey =
    state && question ? `${question.id}#${occurrenceNo(state, question.id)}` : 'none';

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [inputText, setInputText] = useState('');
  const [hintUsed, setHintUsed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const shownAtRef = useRef(Date.now());

  // 换题即重置本题交互态
  useEffect(() => {
    setSelectedIndex(null);
    setInputText('');
    setHintUsed(false);
    shownAtRef.current = Date.now();
  }, [questionKey]);

  // 反馈条关掉后进入总结页（level 透传：总结页「再来一轮」与标题依赖它，D11）
  useEffect(() => {
    if (state?.phase === 'summary' && !lastResult) {
      router.replace({
        pathname: '/summary',
        params: { rootId, level: String(startLevel ?? 1) },
      });
    }
  }, [state?.phase, lastResult, router, rootId, startLevel]);

  const attemptSubmit = useCallback(async () => {
    if (busy || lastResult || !state || !question) return;

    let input: string | number | null = null;
    if (question.type === 'meaning-mcq' || question.type === 'morpheme-match') {
      if (selectedIndex === null) return;
      input = selectedIndex;
    } else if (question.type === 'spell') {
      if (inputText.trim().length === 0) return;
      input = inputText;
    } else {
      const wordId = selectedIndex === null ? null : question.options[selectedIndex];
      if (!wordId) return;
      input = wordId;
    }

    setBusy(true);
    try {
      await submit(input, {
        responseTimeMs: Date.now() - shownAtRef.current,
        hintUsed,
      });
    } finally {
      setBusy(false);
    }
  }, [busy, lastResult, state, question, selectedIndex, inputText, hintUsed, submit]);

  const handleDismiss = useCallback(() => {
    if (!lastResult) return;
    dismissResult();
  }, [lastResult, dismissResult]);

  const handleExit = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.push('/');
  }, [router]);

  useHotkeys(
    {
      onDigit: (n) => {
        if (!lastResult && question && question.type !== 'spell' && n <= (question.options?.length ?? 0)) {
          setSelectedIndex(n - 1);
        }
      },
      onEnter: () => {
        if (lastResult) handleDismiss();
        else void attemptSubmit();
      },
      onSpace: () => {
        if (lastResult) handleDismiss();
        else void attemptSubmit();
      },
      onHint: () => {
        if (!lastResult) setHintUsed(true);
      },
      onEsc: () => setExitConfirm(true),
    },
    !busy,
  );

  if (loading && !state) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>加载会话…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <Text style={styles.errorTitle}>会话加载失败</Text>
        <Text style={styles.errorText}>{error.message}</Text>
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>返回</Text>
        </Pressable>
      </ScrollView>
    );
  }

  // D23 学习计划闸门：先复习再学新词 / 今日新词配额已满 → 不建会话
  if (blocked) {
    const reviewFirst = blocked.reason === 'reviews';
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <View style={styles.blockCard}>
          <Text style={styles.blockTitle}>
            {reviewFirst ? '今天先复习，再学新词' : '今日新词目标已完成'}
          </Text>
          <Text style={styles.blockText}>
            {reviewFirst
              ? `还有 ${blocked.dueCount} 词到期待复习（本次可复习 ${blocked.queueCount} 词）。`
              : `今天已学 ${blocked.newUsed}/${blocked.configuredNewCap} 个新词，明天继续。`}
          </Text>
          {reviewFirst ? (
            <Pressable
              accessibilityRole="button"
              style={styles.btn}
              onPress={() => router.push('/review')}
            >
              <Text style={styles.btnText}>去复习</Text>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            style={styles.btnSecondary}
            onPress={() => router.back()}
          >
            <Text style={styles.btnSecondaryText}>返回</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  if (!state) return null;

  const total = state.levelQueue.length;
  const shownTotal = total === 0 ? (lastResult ? 1 : 0) : total;
  const current = lastResult
    ? Math.max(1, Math.min(state.queueIndex, shownTotal))
    : Math.min(state.queueIndex + 1, shownTotal);
  const answeredQuestion = lastQuestionId
    ? bundle.questionById.get(lastQuestionId) ?? null
    : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.rootId}>{state.rootId}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="退出本轮"
          onPress={() => setExitConfirm(true)}
          hitSlop={8}
        >
          <Text style={styles.exit}>退出</Text>
        </Pressable>
      </View>

      {resumed && !lastResult ? (
        <View style={styles.resumeNote}>
          <Text style={styles.resumeText}>已恢复上次进度</Text>
        </View>
      ) : null}

      <LevelProgress
        phase={state.phase}
        level={state.assessment.level}
        current={current}
        total={total}
      />

      <View style={styles.card}>
        {lastResult && answeredQuestion ? (
          <Feedback
            state={state}
            question={answeredQuestion}
            result={lastResult}
            bundle={bundle}
            passNo={lastPassNo}
            scaffolded={lastScaffolded}
            onDismiss={handleDismiss}
          />
        ) : question ? (
          <QuestionBody
            state={state}
            question={question}
            bundle={bundle}
            selectedIndex={selectedIndex}
            inputText={inputText}
            hintUsed={hintUsed}
            busy={busy}
            onSelect={setSelectedIndex}
            onInput={setInputText}
            onRequestHint={() => setHintUsed(true)}
            onSubmit={() => void attemptSubmit()}
          />
        ) : (
          <View style={styles.center}>
            <Text style={styles.muted}>题目队列为空…</Text>
          </View>
        )}
      </View>

      {Platform.OS === 'web' ? (
        <Text style={styles.footerHint}>
          Web 快捷键：1-4 选择 · Enter/空格 提交 · ? 提示 · Esc 退出
        </Text>
      ) : null}

      <ConfirmDialog
        visible={exitConfirm}
        title="退出本轮？"
        message="本轮进度已保存，可从首页或词库继续。"
        confirmLabel="保存并退出"
        onConfirm={() => {
          setExitConfirm(false);
          handleExit();
        }}
        onCancel={() => setExitConfirm(false)}
      />
    </ScrollView>
  );
}

function QuestionBody({
  state,
  question,
  bundle,
  selectedIndex,
  inputText,
  hintUsed,
  busy,
  onSelect,
  onInput,
  onRequestHint,
  onSubmit,
}: {
  state: SessionState;
  question: NonNullable<ReturnType<typeof getCurrentQuestion>>;
  bundle: DataBundle;
  selectedIndex: number | null;
  inputText: string;
  hintUsed: boolean;
  busy: boolean;
  onSelect: (index: number | null) => void;
  onInput: (text: string) => void;
  onRequestHint: () => void;
  onSubmit: () => void;
}) {
  const spellCard =
    question.type === 'spell' ? bundle.wordById.get(question.wordIds[0]) : undefined;
  // D29：盲测题干每个单词后加音标+读音（用户 2026-12-24）；morpheme-match 测的是词根不渲染
  const mcqCard =
    question.type === 'meaning-mcq' ? bundle.wordById.get(question.wordIds[0]) : undefined;
  // D12 拼写三遍：第 1 遍 scaffold，第 2 遍盲拼，第 3 遍（尾段，L1 only）打乱盲拼。
  // 由已持久化 levelQueue + queueIndex 推导 → 断点恢复天然正确，SessionState 零改动。
  const spellPassNo = question.type === 'spell' ? occurrenceNo(state, question.id) : 0;
  const scaffoldPass = spellPassNo === 1;

  let hintText = '稍后再看';
  // L3 目标提示行只对非拼写题给（拼写题的提示按遍数语义单独处理）
  if (state.phase === 'l3' && state.currentDrillWordId && question.type !== 'spell') {
    const w = bundle.wordById.get(state.currentDrillWordId);
    if (w) hintText = `目标词 ${w.surface} · 词根 ${w.rootIds.join('/')} = ${bundle.rootById.get(w.rootIds[0])?.coreImage ?? '—'}`;
  } else if (question.type === 'spell') {
    // pass1 已给拆词脚手架，提示换助记钩子；pass2/3 用拆词当提示（按 ? 才 cap，第三遍按钮仍可用）
    hintText = scaffoldPass
      ? (spellCard?.mnemonic ?? question.rootHint)
      : `拆词：${question.rootHint}${spellCard?.morphemeGloss ? `；${spellCard.morphemeGloss}` : ''}`;
  } else if (question.type === 'cloze') {
    hintText = `注意词性：${POS_LABEL[question.requiredPos] ?? question.requiredPos}`;
  } else {
    const rootId = question.rootIds[0];
    hintText = rootId ? `词根 ${rootId} = ${bundle.rootById.get(rootId)?.coreImage ?? '—'}` : '想一想词根的核心意象';
  }

  const optionsReady =
    question.type === 'meaning-mcq' ||
    question.type === 'morpheme-match' ||
    question.type === 'cloze';

  return (
    <View>
      {state.phase === 'l3' && state.currentDrillWordId ? (
        <Text style={styles.drillLine}>
          靶向强化 · {bundle.wordById.get(state.currentDrillWordId)?.surface ?? ''} ·
          第 {(state.drills[state.currentDrillWordId]?.attemptCount ?? 0) + 1}/3 轮
        </Text>
      ) : null}

      {question.type === 'meaning-mcq' ? (
        <>
          <Text style={styles.kicker}>选出正确释义</Text>
          <Text style={styles.stem}>{question.stem}</Text>
          <PhoneticChips surface={mcqCard?.surface ?? question.stem} card={mcqCard} />
          <View style={styles.options}>
            <OptionGrid
              options={question.options}
              selectedIndex={selectedIndex}
              disabled={busy}
              onSelect={(i) => onSelect(i)}
            />
          </View>
        </>
      ) : null}

      {question.type === 'morpheme-match' ? (
        <>
          <Text style={styles.kicker}>词素 {question.stem} 的核心意象是？</Text>
          <View style={styles.options}>
            <OptionGrid
              options={question.options}
              selectedIndex={selectedIndex}
              disabled={busy}
              onSelect={(i) => onSelect(i)}
            />
          </View>
        </>
      ) : null}

      {question.type === 'spell' ? (
        <>
          <Text style={styles.kicker}>
            {scaffoldPass
              ? '第一遍 · 看着拆词拼'
              : spellPassNo >= 3
                ? '第三遍 · 打乱盲拼'
                : '第二遍 · 盲拼'}
          </Text>
          <Text style={styles.clue}>{question.clueZh}</Text>
          {/* 盲拼也给音标+读音：听音拼词是拼写题的本意，IPA 不泄露拼写 */}
          <PhoneticChips surface={spellCard?.surface ?? question.wordIds[0]} card={spellCard} />
          {scaffoldPass && spellCard ? (
            <View style={styles.scaffoldBox}>
              <DecompositionChips card={spellCard} />
            </View>
          ) : null}
          <View style={styles.inputArea}>
            <SpellInput
              value={inputText}
              onChangeText={onInput}
              onSubmit={onSubmit}
              disabled={busy}
              autoFocus
            />
          </View>
        </>
      ) : null}

      {question.type === 'cloze' ? (
        <>
          <Text style={styles.kicker}>语境填空</Text>
          <ClozeBlank
            sentence={question.sentence}
            selected={selectedIndex === null ? null : bundle.wordById.get(question.options[selectedIndex])?.surface}
            requiredPos={question.requiredPos}
          />
          <View style={styles.options}>
            <OptionGrid
              options={question.options.map(
                (id) => bundle.wordById.get(id)?.surface ?? id,
              )}
              selectedIndex={selectedIndex}
              disabled={busy}
              onSelect={(i) => onSelect(i)}
            />
          </View>
        </>
      ) : null}

      <View style={styles.hintArea}>
        <HintPanel
          used={hintUsed}
          hintText={hintText}
          onRequestHint={onRequestHint}
          disabled={busy}
        />
      </View>

      {optionsReady ? (
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            (selectedIndex === null || busy) ? styles.btnDisabled : null,
            pressed ? styles.pressed : null,
          ]}
          disabled={selectedIndex === null || busy}
          onPress={onSubmit}
        >
          <Text style={styles.btnText}>提交</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function Feedback({
  state,
  question,
  result,
  bundle,
  passNo,
  scaffolded,
  onDismiss,
}: {
  state: SessionState;
  question: NonNullable<ReturnType<typeof getCurrentQuestion>>;
  result: GradeResult;
  bundle: DataBundle;
  passNo: number | null;
  scaffolded: boolean | null;
  onDismiss: () => void;
}) {
  let answerLine = '';
  let wrongChoice: { label: string; surface: string } | null = null;
  if (question.type === 'meaning-mcq') {
    const correctSurface = bundle.wordById.get(question.optionWordIds[question.correctIndex])?.surface;
    answerLine = `正确答案：${question.options[question.correctIndex]}${correctSurface ? `（${correctSurface}）` : ''}`;
    // 错选才取「你选了 X」；confusionWordId 由 gradeChoice 在选错时写入
    if (result.confusionWordId) {
      const idx = question.optionWordIds.indexOf(result.confusionWordId);
      if (idx >= 0) {
        wrongChoice = {
          label: question.options[idx],
          surface: bundle.wordById.get(result.confusionWordId)?.surface ?? result.confusionWordId,
        };
      }
    }
  } else if (question.type === 'morpheme-match') {
    answerLine = `正确答案：${question.options[question.correctIndex]}`;
  } else if (question.type === 'spell') {
    answerLine = `正确拼写：${question.accepted[0]}`;
  } else if (question.type === 'cloze') {
    answerLine = `正确答案：${bundle.wordById.get(question.correctWordId)?.surface ?? question.correctWordId}`;
  }

  // 近义辨析：被测词 × 误选词，命中才展示（D2：仅错选时展示）
  const discrimination =
    question.type === 'meaning-mcq' && result.confusionWordId
      ? bundle.discriminationByPair.get(
          `${question.wordIds[0]}::${result.confusionWordId}`,
        )
      : undefined;

  // mm 答错时给该词根的含义束 + 跳根屏（D1：mm 错会进 L3，反馈先补含义）
  const mmRootId = question.type === 'morpheme-match' ? question.rootIds[0] : undefined;
  const mmMemory = mmRootId ? bundle.rootMemoryById.get(mmRootId) : undefined;

  // R3/D9 L2 语境题解析：原句（填好正确词）+ 选项（绿对红错）+ 再给句意 + 理解。
  // 无论对错都给，答对也要讲清楚为什么；提交后题干被本 Feedback 替换，故在此重现。
  const cloze = question.type === 'cloze' ? question : null;
  const clozeNote = cloze ? bundle.clozeNoteById.get(cloze.id) : undefined;
  // result.response 对 cloze = 用户选的词 id（grading.ts gradeCloze）
  const clozeChosenIdx = cloze ? cloze.options.indexOf(result.response) : -1;
  const clozeCorrectIdx = cloze ? cloze.options.indexOf(cloze.correctWordId) : -1;

  const willDrill = state.phase === 'l3';

  return (
    <View style={styles.feedback}>
      <ResultBanner correct={result.isCorrect} grade={result.grade} />
      {question.type === 'spell' && passNo ? (
        <Text style={styles.passLine}>
          {`第${passNo}遍 · ${scaffolded ? '看着拆词拼' : passNo >= 3 ? '打乱盲拼' : '盲拼'}`}
        </Text>
      ) : null}
      <Text style={styles.answerLine}>{answerLine}</Text>
      {cloze && clozeNote ? (
        <View style={styles.clozeNote}>
          <Text style={styles.clozeNoteTitle}>原句</Text>
          <ClozeBlank
            sentence={cloze.sentence}
            selected={
              bundle.wordById.get(cloze.correctWordId)?.surface ?? cloze.correctWordId
            }
            requiredPos={cloze.requiredPos}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="朗读例句"
            hitSlop={6}
            onPress={() =>
              void speakEnglish(
                cloze.sentence.replace(
                  /_+/g,
                  bundle.wordById.get(cloze.correctWordId)?.surface ?? '',
                ),
              )
            }
            style={({ pressed }) => [
              styles.speakBtn,
              pressed ? styles.pressed : null,
            ]}
          >
            <Ionicons name="volume-high-outline" size={14} color="#0369A1" />
            <Text style={styles.speakBtnText}> 朗读例句</Text>
          </Pressable>
          <Text style={[styles.clozeNoteTitle, styles.clozeNoteTitleSecond]}>选项</Text>
          <OptionGrid
            options={cloze.options.map(
              (id) => bundle.wordById.get(id)?.surface ?? id,
            )}
            selectedIndex={clozeChosenIdx >= 0 ? clozeChosenIdx : null}
            correctIndex={clozeCorrectIdx >= 0 ? clozeCorrectIdx : null}
            disabled
            onSelect={() => {}}
            showNumbers={false}
            columns={2}
          />
          <Text style={[styles.clozeNoteTitle, styles.clozeNoteTitleSecond]}>句意</Text>
          <Text style={styles.clozeNoteText}>{clozeNote.translation}</Text>
          <Text style={[styles.clozeNoteTitle, styles.clozeNoteTitleSecond]}>理解</Text>
          <Text style={styles.clozeNoteText}>{clozeNote.explanation}</Text>
        </View>
      ) : null}
      {wrongChoice ? (
        <Text style={styles.answerLine}>
          你选了 {wrongChoice.label}（{wrongChoice.surface}）
        </Text>
      ) : null}
      {discrimination ? (
        <View style={styles.discrimination}>
          <Text style={styles.discriminationTitle}>为什么不是它</Text>
          <Text style={styles.discriminationText}>{discrimination.whyNot}</Text>
          {discrimination.anchor ? (
            <Text style={styles.discriminationAnchor}>语域锚点：{discrimination.anchor}</Text>
          ) : null}
        </View>
      ) : null}
      {mmRootId && mmMemory ? (
        <View style={styles.mmSenses}>
          <Text style={styles.mmSensesTitle}>词根 {mmRootId} 的含义束</Text>
          {mmMemory.senses.map((s) => (
            <Text key={s.sense} style={styles.mmSenseLine}>
              {s.sense} — {s.gloss}
            </Text>
          ))}
          <Link href={`/root/${mmRootId}`} asChild>
            <Pressable>
              <Text style={styles.mmLink}>查看 {mmRootId} 词根屏 →</Text>
            </Pressable>
          </Link>
        </View>
      ) : null}
      {result.flags.includes('fast-correct') ? (
        <Text style={styles.flagLine}>用时少于 800ms，判为蒙对 0.5 分</Text>
      ) : null}
      {result.flags.includes('hint-used') ? (
        <Text style={styles.flagLine}>使用了提示，本题封顶 0.5 分</Text>
      ) : null}
      {/* queueIndex=0 = 刚由上一层跨入 L3 的过渡反馈（startDrill 重置）；
          drill 进行中反馈 queueIndex≥1，不再宣称「将进入」 */}
      {willDrill && state.queueIndex === 0 && state.currentDrillWordId ? (
        <Text style={styles.drillLine}>
          {bundle.wordById.get(state.currentDrillWordId)?.surface ?? state.currentDrillWordId}
          {' '}将进入 L3 靶向强化
        </Text>
      ) : null}

      <Pressable
        style={({ pressed }) => [styles.btn, pressed ? styles.pressed : null]}
        onPress={onDismiss}
      >
        <Text style={styles.btnText}>继续（Enter / 空格）</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  center: { paddingVertical: 40, alignItems: 'center' },
  muted: { fontSize: 14, color: '#9CA3AF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rootId: { fontSize: 18, fontWeight: '800', color: '#111827' },
  exit: { fontSize: 14, color: '#6B7280' },
  resumeNote: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 10,
  },
  resumeText: { fontSize: 12, color: '#1D4ED8' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  kicker: { fontSize: 12, fontWeight: '600', color: '#6B7280', marginBottom: 8 },
  stem: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 16 },
  clue: { fontSize: 18, fontWeight: '700', color: '#111827' },
  scaffoldBox: {
    marginTop: 12,
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  options: { marginTop: 14 },
  inputArea: { marginTop: 16 },
  hintArea: { marginTop: 18 },
  drillLine: { fontSize: 12, color: '#7C3AED', fontWeight: '600', marginBottom: 10 },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  btnSecondary: {
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnSecondaryText: { color: '#374151', fontWeight: '600', fontSize: 15 },
  pressed: { opacity: 0.7 },
  feedback: {},

  passLine: { marginTop: 6, fontSize: 13, color: '#7C3AED', fontWeight: '600' },
  answerLine: { marginTop: 8, fontSize: 15, color: '#111827', lineHeight: 21 },
  clozeNote: {
    marginTop: 12,
    backgroundColor: '#F0F9FF',
    borderColor: '#BAE6FD',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  speakBtn: {
    alignSelf: 'flex-start',
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    backgroundColor: '#E0F2FE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  speakBtnText: { fontSize: 12, fontWeight: '700', color: '#0369A1' },
  clozeNoteTitle: { fontSize: 13, fontWeight: '700', color: '#0369A1' },
  clozeNoteTitleSecond: { marginTop: 10 },
  clozeNoteText: { marginTop: 6, fontSize: 13, color: '#0C4A6E', lineHeight: 19 },
  discrimination: {
    marginTop: 12,
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  discriminationTitle: { fontSize: 13, fontWeight: '700', color: '#C2410C' },
  discriminationText: { marginTop: 6, fontSize: 13, color: '#7C2D12', lineHeight: 19 },
  discriminationAnchor: { marginTop: 8, fontSize: 12, color: '#9A3412', fontWeight: '600', lineHeight: 18 },
  mmSenses: {
    marginTop: 12,
    backgroundColor: '#F5F3FF',
    borderColor: '#DDD6FE',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  mmSensesTitle: { fontSize: 13, fontWeight: '700', color: '#6D28D9' },
  mmSenseLine: { marginTop: 4, fontSize: 13, color: '#4C1D95', lineHeight: 19 },
  mmLink: { marginTop: 8, fontSize: 13, color: colors.primaryStrong, fontWeight: '700' },
  flagLine: { marginTop: 6, fontSize: 13, color: '#6B7280' },
  footerHint: { marginTop: 16, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C' },
  errorText: { marginTop: 8, fontSize: 13, color: '#7F1D1D', lineHeight: 19 },
  // D23 学习计划闸门拦截屏（先复习 / 配额已满）
  blockCard: {
    marginTop: 40,
    backgroundColor: colors.yellowSoft,
    borderWidth: 1,
    borderColor: '#EBCB74',
    borderRadius: 16,
    padding: 20,
  },
  blockTitle: { fontSize: 19, fontWeight: '800', color: '#92400E' },
  blockText: { marginTop: 10, fontSize: 14, color: '#78350F', lineHeight: 21 },
});
