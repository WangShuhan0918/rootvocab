# 词根自适应词汇训练器 · 开发方案

> 以词根图谱为骨架、以 AI 交互评测为核心引擎的自适应词汇训练器。
> 本文档合并了初始四阶段方案与其缺陷修正，是执行的唯一依据。

---

## 0. 产品核心逻辑

传统背单词 App 是「死词库 + 静态卡片」，本产品的核心在于动态生成与多维联动。数据流围绕四个核心模型：

1. **词根节点（Root）**：词根拼写、源语言（拉丁/希腊）、核心意象。
2. **进阶词条（WordCard）**：严格过滤基础词，只存高频进阶词，含音标、结构化拆解、助记、地道搭配。
3. **题目（QuizItem）**：离线批量生成、人工审核入库，运行时只抽题不生成。
4. **动态评测状态机（Assessment Engine）**：
   - **Level 1 英译中盲测**：四选一释义，干扰项强制取同根易混词（如 nascent 的选项含 innate、cognate）。记录混淆词对。
   - **Level 2 语境选词填空**：从题库抽取，句子保证词性/搭配线索唯一。
   - **Level 3 错题靶向强化**：抓取 Level 1/2 错词，生成 3 题迷你强化组；「3 题全对」仅作 UI 反馈，不反向修改 FSRS 状态。

---

## 1. Phase 0：内容策略与数据协议冻结

不动一行 UI 代码，产出后续所有开发的地基。

### 1.1 冻结三个判定标准

| 决策项 | 取值 | 理由 |
| --- | --- | --- |
| 词根范围 | 首批冻结 300 个高频拉丁/希腊词根 | 覆盖 GRE/GMAT 约 80% 学术词汇；MVP 只支持清单内词根，清单外输入返回「即将收录」而非现场生成 |
| 进阶词标准 | CEFR C1+ **且** COCA 词频排名 > 8000，双条件取交集 | 单一标准会漂移（词频榜会把 manual 算进来）；交集过滤掉 generation、nature 等基础词 |
| 词源审核模型 | **两车道 + 降级（A+B+C）**：事实车道 = A Wiktionary 引文比对流水线全覆盖 + B 300 词根主干外包核验（同形异义拆条目）；教学车道 = 维护者判断怎么讲；C = 词根/前缀级 mismatch 才降级只显家族，后缀误差按来源修正不降级 | 维护者非语言学者，无法裁决词源真伪：事实可机器核验/外包，教学法不可外包给来源；记忆主线是词根 |

### 1.1.1 两车道审核与降级（A+B+C）

背景：维护者不是语言学者，无法判断词源拆解的对错。因此把「审核」拆成互不替代的两条车道：

- **事实车道（词源真伪，可核验）**
  - **A · 引文比对流水线（全覆盖）**：`scripts/fetch-etymology.ts` 抓取 Wiktionary Etymology 原文入 `data/cache/etymology.json`（只抽取不解读），与每张卡的 `decomposition` 逐项比对，结论写入 `WordCard.verification`（`method: 'source-quote'` + 原文 quote + sourceUrl + checkedBy/checkedAt）。首批批次已跑通：15 词，**15/15 与来源对齐**（2 词后缀切分初稿有误，已按来源修正并记入 `irregularities`）。
  - **B · 300 词根主干外包核验**：词根清单的 id、lemma、核心意象、同形异义根的拆分，是全产品的事实地基，外包给有词源背景的人核验后签字。A 流水线核验的是「词条对不对」，B 核验的是「骨架对不对」，二者不能互相替代。
- **教学车道（怎么讲，只能维护者判断）**：ipa、例句语法、搭配地道性、认知锚点、助记。`reviewStatus: ai-draft → verified` 由维护者签署；事实车道通过**不等于**可以进学习流。
- **C · 降级展示**：只对**会翻转语义路径**的错误标 `mismatch`（词根归属错、前缀义项/否定方向错）——这类才让 `isDecompositionTrusted(card)` 为 false，前端只展示「属于 X 家族」，**不渲染词素拆解**。后缀标注误差不影响词根义项（记忆主线是词根）：直接按来源修正并记入 `irregularities`，**不降级**。mismatch 记录而非静默「修正」，留给人工裁决。宁可少说，不可错说——会讲错词源的拆解比没有拆解更糟。

数据协议依据：`src/types/schema.ts` 的 `Verification` / `isDecompositionTrusted()` / `assertLearningReady()`。

### 1.2 数据协议（TypeScript 接口，同时定义 JSON Schema）

```typescript
// 词根
interface Root {
  id: string;                       // "gen"
  sourceLanguage: "latin" | "greek";
  coreImage: string;                // "出生/产生"
  assimilationRules?: string[];     // ["sym- < syn- + phony"]
}

// 进阶词条
interface WordCard {
  id: string;
  rootIds: string[];                // 支持多根：cognition = co + gn + ition
  headword: string;
  ipa: string;
  audioUrl: string;                 // 词典 API 音频，不用 Web Speech API
  decomposition: AffixPart[];       // { text, kind: "prefix"|"root"|"suffix", highlight }
  gloss: string;                    // 中文释义，限定 1-2 个最常用义项
  mnemonic?: string;                // 人工撰写或审核确认
  collocations: string[];
  partOfSpeech: "v" | "n" | "adj" | "adv";
  status: "pending_review" | "approved" | "rejected";
  difficulty: "C1" | "C2";
}

interface AffixPart {
  text: string;
  kind: "prefix" | "root" | "suffix";
  highlight: boolean;
}

// 题目（入库，不在运行时生成）
interface QuizItem {
  id: string;
  type: "mcq" | "spelling" | "cloze";
  wordId: string;
  prompt: string;
  options?: string[];               // mcq 四选项
  distractorWordIds?: string[];     // 干扰项必须来自同根/易混词
  answer: string;
  blankPosition?: number;           // cloze
  uniqueBy: "pos" | "collocation" | "grammar";  // 唯一性由规则保证，不靠 AI 自检
  status: "pending_review" | "approved";
}

// 答题事件（Day 1 就写入，数据飞轮的原料）
interface AssessmentEvent {
  id: string;
  wordId: string;
  quizItemId: string;
  level: 1 | 2 | 3;
  correct: boolean;
  latencyMs: number;
  confusionPair?: { chose: string; correct: string };
  timestamp: number;
}
```

### 1.3 手工构造 50 个词根的高质量数据

含拆解、例句、干扰项；每张卡走两车道：事实车道由 A 流水线出引文比对结论（mismatch 自动进降级），教学车道由维护者签署 verified。此步暴露边界情况——不规则音变、同形异义根、前缀同化——**用这些发现反哺 schema，再开始写代码**。300 词根补齐时，骨架部分按 §1.1.1 的 B 走外包核验，不依赖维护者自查。

---

## 2. 修正后的执行顺序

```
冻结标准 + 写 schema
  → 手工做 50 个词根（含题目与干扰项）
    → 用边界情况反哺 schema
      → Phase 1 端到端跑通
        → 批量生成 + 审核扩量到 300 根
          → Phase 2 ~ Phase 5
```

**禁止的顺序**：
- 先搭 UI 框架再补数据协议。
- 先自动化生成再人工审核——顺序反了会把幻觉词源规模化进缓存，清理成本极高。

---

## 3. 技术选型

| 层 | 选型 | 说明 |
| --- | --- | --- |
| 客户端 | Expo (React Native) + TypeScript | 一套代码 iOS/Android；Expo SQLite 做本地优先存储 |
| 同步 | Supabase（PostgreSQL + 认证） | Phase 3 后接入；MVP 阶段可纯本地 |
| 内容生成 | 支持 JSON Schema 的模型（Gemini 2.5 Flash / Qwen） | **仅离线批量调用**；失败重试 2 次 → 超时降级跳过该批，绝不阻塞用户 |
| 缓存 | 生成结果与题目全部入库 | 运行时零 LLM 调用，Token 成本一次性 |
| 复习算法 | ts-fsrs | **唯一调度器** |
| 音频 | 词典 API 音频 URL + 本地缓存 | 避开 Web Speech API 音色不一致与 iOS Safari 权限问题 |

---

## 4. 分阶段计划

### Phase 1：核心闭环跑通

**目标**：输入清单内词根 → 展示拆解 → 做一轮测验，端到端可运行。

1. 内容管线离线化：批量调用 LLM（JSON Schema 强约束）生成 `WordCard` 与 `QuizItem`，全部进入 `pending_review`，**人工审核后才可见**。MVP 不做「用户输入 → 实时生成」路径。
2. Prompt 负向约束（排除 CEFR A1-B1）+ 前端「换一组更难的词」单点刷新。
3. 词性分组规则保证填空唯一性：同批题按 v/n/adj/adv 分组，同组干扰项不混出——这是规则，不依赖 AI 自检。
4. 音频接入词典 API 音频 URL。
5. **答题事件埋点同步落地**：每题作答即写 `AssessmentEvent`（含混淆词对与延迟），不等 Phase 3。

### Phase 2：双模式评测台

**目标**：Level 1/2/3 三档评测 + 错题靶向循环。

1. Level 1 四选一盲测，干扰项强制同根易混词；可选拼写题（中文释义 + 词根提示 → 拼英文），作为词根掌握度硬指标。
2. Level 2 从题库抽题，不再每次 session 现场生成——成本、延迟、缓存一次解决。
3. Level 3 错题靶向循环保留；「3 题全对」仅 UI 反馈，不写回 FSRS。
4. 全键盘操作流从第一版内建：数字键选、空格发音、回车提交跳下一题。

### Phase 3：记忆调度与巩固

**目标**：接入 FSRS，做同根词对比。

1. FSRS 是唯一调度器：答题表现（一次过 vs 错后重练、延迟、混淆）折算为 quality rating 输入。
2. **「已掌握」改为派生状态**：`stability > 21 天` 时 UI 显示 Mastered 徽章，不写回调度器。
3. 同根词对比视图（线性列表，不做图形化图谱）。
4. 自建笔记 / 助记修改功能。

### Phase 4：体验打磨与分发

1. 每日 15 分钟专注模式（5 拆解 + 5 盲测 + 5 填空，均从已审核题库抽）。
2. Markdown / PDF 导出。
3. 打包优先级：**Expo 原生 App 为主路径，PWA 为降级方案**；React Native Web 后期复用做桌面工作台。

### Phase 5：词根图谱与数据飞轮

1. 基于 `AssessmentEvent` 的混淆词对，计算词根图谱的语义关联强度（哪些同根词用户最易混）。
2. 图形化图谱视图。
3. 此为护城河：竞品没有、需真实使用数据才能学出来的部分。

---

## 5. 关键坑位与规避

| 坑 | 规避手段 |
| --- | --- |
| 词根拆解幻觉 | 两车道审核（§1.1.1）：A Wiktionary 引文比对流水线全覆盖 + B 300 词根主干外包核验（同形异义拆条目）；词根/前缀级 mismatch 才降级只显家族；后缀误差按来源修正不降级；教学车道 `assertLearningReady` 闸门 |
| AI 选词难度漂移 | Prompt 负向约束 + 前端单点刷新按钮 |
| 填空题多解歧义 | 词性分组规则 + 强固定搭配约束 + 题库人工审核；不依赖 AI 自检 |
| 自评盲测数据失真 | 改四选一/拼写，消除自评；保留中文输入场景时用模糊匹配而非精确匹配 |
| 通关规则与 FSRS 冲突 | FSRS 唯一调度，通关仅 UI 派生状态 |
| 重 UI 轻交互 | 第一版即完整键盘流，数字/空格/回车 |
| LLM 结构化输出失败 | 重试 2 次 → 超时降级跳过该批；冷门输入返回「即将收录」，不现场生成卡死 |
| 无护城河 | Day 1 埋点，混淆词对与图谱关联强度构成数据飞轮 |
| 四周同时做双端+FSRS+AI+图谱 | 图谱移至 Phase 5；双端收敛为 Expo 一套代码；PWA 降为兜底 |

---

## 6. 验收口径

- Phase 1：对 50 个已审核词根，完成「查词根 → 看拆解 → 做一轮四选一 + 填空」，事件表有记录。
- Phase 2：错题自动触发 3 题强化组；全键盘可完成整轮练习。
- Phase 3：重启 App 后 FSRS 调度状态保持；Mastered 徽章随 stability 派生。
- Phase 4：15 分钟专注模式一键跑完；导出文件可读。
- Phase 5：图谱能标出高频混淆同根词对。
