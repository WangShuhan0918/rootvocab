import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ClozeBlank } from '@/components/ClozeBlank';
import { HintPanel } from '@/components/HintPanel';
import { LevelProgress } from '@/components/LevelProgress';
import { OptionGrid } from '@/components/OptionGrid';
import { RootStatusBadge } from '@/components/RootStatusBadge';
import { SpellInput } from '@/components/SpellInput';
import { useSession } from '@/hooks/useSession';
import { getDataBundle, type DataBundle } from '@/lib/data';
import type { GradeResult } from '@/lib/grading';
import { useHotkeys } from '@/lib/keyboard';
import { getCurrentQuestion, type SessionState } from '@/lib/session';

const POS_LABEL: Record<string, string> = {
  n: '名词',
  v: '动词',
  adj: '形容词',
  adv: '副词',
};

export default function QuizScreen() {
  const { rootId } = useLocalSearchParams<{ rootId: string }>();
  const router = useRouter();
  const bundle = useMemo<DataBundle>(() => getDataBundle(), []);
  const {
    state,
    loading,
    error,
    lastResult,
    lastQuestionId,
    resumed,
    submit,
    dismissResult,
  } = useSession(rootId);

  const question = state ? getCurrentQuestion(state, bundle) : null;
  const questionKey = question?.id ?? 'none';

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [inputText, setInputText] = useState('');
  const [hintUsed, setHintUsed] = useState(false);
  const [busy, setBusy] = useState(false);
  const shownAtRef = useRef(Date.now());

  // 换题即重置本题交互态
  useEffect(() => {
    setSelectedIndex(null);
    setInputText('');
    setHintUsed(false);
    shownAtRef.current = Date.now();
  }, [questionKey]);

  // 反馈条关掉后进入总结页
  useEffect(() => {
    if (state?.phase === 'summary' && !lastResult) {
      router.replace({ pathname: '/summary', params: { rootId } });
    }
  }, [state?.phase, lastResult, router, rootId]);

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
      onEsc: () => router.back(),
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
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.errorTitle}>会话加载失败</Text>
        <Text style={styles.errorText}>{error.message}</Text>
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>返回</Text>
        </Pressable>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.rootId}>{state.rootId}</Text>
          <RootStatusBadge rootId={state.rootId} />
        </View>
        <Pressable onPress={() => router.back()} hitSlop={8}>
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

      <Text style={styles.footerHint}>
        Web 快捷键：1-4 选择 · Enter/空格 提交 · ? 提示 · Esc 退出
      </Text>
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
  let hintText = '稍后再看';
  if (state.phase === 'l3' && state.currentDrillWordId) {
    const w = bundle.wordById.get(state.currentDrillWordId);
    if (w) hintText = `目标词 ${w.surface} · 词根 ${w.rootIds.join('/')} = ${bundle.rootById.get(w.rootIds[0])?.coreImage ?? '—'}`;
  } else if (question.type === 'spell') {
    hintText = question.rootHint;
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
          <Text style={styles.kicker}>拼出英文单词</Text>
          <Text style={styles.clue}>{question.clueZh}</Text>
          <Text style={styles.rootHint}>{question.rootHint}</Text>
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
  onDismiss,
}: {
  state: SessionState;
  question: NonNullable<ReturnType<typeof getCurrentQuestion>>;
  result: GradeResult;
  bundle: DataBundle;
  onDismiss: () => void;
}) {
  const color = result.grade === 1 ? '#16A34A' : result.grade === 0 ? '#DC2626' : '#D97706';
  const label =
    result.grade === 1
      ? '1 分 · 正确'
      : result.grade === 0.5
        ? '0.5 分 · 快速作答'
        : result.grade === 0.25
          ? '0.25 分 · 部分正确'
          : '0 分 · 错误';

  let answerLine = '';
  if (question.type === 'meaning-mcq') {
    const correctSurface = bundle.wordById.get(question.optionWordIds[question.correctIndex])?.surface;
    answerLine = `正确答案：${question.options[question.correctIndex]}${correctSurface ? `（${correctSurface}）` : ''}`;
  } else if (question.type === 'morpheme-match') {
    answerLine = `正确答案：${question.options[question.correctIndex]}`;
  } else if (question.type === 'spell') {
    answerLine = `正确拼写：${question.accepted[0]}`;
  } else if (question.type === 'cloze') {
    answerLine = `正确答案：${bundle.wordById.get(question.correctWordId)?.surface ?? question.correctWordId}`;
  }

  const willDrill = state.phase === 'l3';

  return (
    <View style={styles.feedback}>
      <Text style={[styles.grade, { color }]}>{label}</Text>
      <Text style={styles.answerLine}>{answerLine}</Text>
      {result.flags.includes('fast-correct') ? (
        <Text style={styles.flagLine}>用时少于 800ms，判为蒙对 0.5 分</Text>
      ) : null}
      {result.flags.includes('hint-used') ? (
        <Text style={styles.flagLine}>使用了提示，本题封顶 0.5 分</Text>
      ) : null}
      {willDrill ? (
        <Text style={styles.drillLine}>该词将进入 L3 靶向强化</Text>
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
  container: { flex: 1, backgroundColor: '#F9FAFB' },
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
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  kicker: { fontSize: 12, fontWeight: '600', color: '#6B7280', marginBottom: 8 },
  stem: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 16 },
  clue: { fontSize: 18, fontWeight: '700', color: '#111827' },
  rootHint: { marginTop: 6, fontSize: 14, color: '#6B7280' },
  options: { marginTop: 14 },
  inputArea: { marginTop: 16 },
  hintArea: { marginTop: 18 },
  drillLine: { fontSize: 12, color: '#7C3AED', fontWeight: '600', marginBottom: 10 },
  btn: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 16,
  },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  pressed: { opacity: 0.7 },
  feedback: {},
  grade: { fontSize: 20, fontWeight: '800' },
  answerLine: { marginTop: 8, fontSize: 15, color: '#111827', lineHeight: 21 },
  flagLine: { marginTop: 6, fontSize: 13, color: '#6B7280' },
  footerHint: { marginTop: 16, fontSize: 11, color: '#9CA3AF', textAlign: 'center' },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C' },
  errorText: { marginTop: 8, fontSize: 13, color: '#7F1D1D', lineHeight: 19 },
});
