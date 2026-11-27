# RootVocab 设计文档 v0.1

> 词根图谱 × AI 交互评测 × 自适应间隔复习的进阶词汇训练器
> 本文档是开发依据；`src/types/schema.ts` 是数据协议唯一真相源。

---

## 0. 与原方案的关键差异

| 原方案 | 本方案 | 原因 |
| --- | --- | --- |
| AI 生成 → 直接入库 → 缓存复用 | AI 生成 → **待审核** → 人工确认 → 入正式库 | 词源拆解是幻觉高发区，词源错则整个产品价值为负 |
| 运行时按 session 实时生成填空句 | **题目离线批量生成入库**，运行时只抽题 | 降本、降延迟、可审核、可复用 |
| 让 LLM 自检填空唯一性 | **词性隔离规则**保证唯一解 | 规则可证明，LLM 自检不可靠 |
| 盲测支持「输入中文或自评判定」 | Level 1 = 4 选 1 释义；Level 1b = 拼写 | 自评失真会污染 FSRS 输入 |
| 「3 题全对即 Mastered」混入 FSRS | FSRS 是唯一调度器；Mastered 是 UI 派生视图 | 硬规则与概率模型混用会互相打架 |
| 4 周双端 + 图谱 + FSRS 全做 | Phase 1-2 先做 **单端线性闭环**；图谱后置 | 先验证学习闭环，再做增值视图 |
| 技术栈三选一悬而未决 | **Expo (React Native) + TS**；Web 工作台用 RN Web 复用 | 主载体是移动端；避免三套代码 |

---

## 1. Phase 0：内容策略（动手前必须冻结）

### 1.1 词根范围

英语可用词根约 400+，覆盖考试词汇的核心约 **200-300 个**。建议：

- **首批冻结 50 个**（见 `data/roots.sample.ts`，已按语义家族排序）
- 二期扩到 200（覆盖 GRE/GMAT/考研核心）
- 用户输入**未收录词根**时：进入「候选队列」，由 AI 生成草案 + 人工审核后入库，而非实时返回未审核结果

### 1.2 「进阶词」判定标准

`cefr >= C1` 且 `frequencyRank > 8000`（二者取严）。例外：词根教学必需的基础词（如 novel 教 gen 家族）可保留，但必须在 `irregularities` 标注 `root-teaching-required`，且**不计入学习进度统计**。

判定数据源：CEFR 用 [New General Service List](https://www.newgeneralservicelist.org/) / Oxford 5000；词频用 COCA / BNC 排名。

### 1.3 词源核验基准

- 一级：Etymonline（免费、覆盖全）
- 二级：OED / Merriam-Webster etymology（争议时仲裁）
- 每条 `WordCard.provenance.sources` 必须记录核验链接

---

## 2. 数据模型

三个核心实体 + 两个辅助实体（详见 `schema.ts`）：

```
RootDefinition ──1:N──▶ WordCard ──1:N──▶ Question
                                      │
                                      ├──▶ ResponseEvent ──聚合──▶ ConfusionPair
                                      └──▶ ReviewCard (FSRS)
```

### 2.1 关键设计决策

**① Morpheme 是结构化对象，不是字符串**

```ts
decomposition: [
  { form: 'in', lemma: 'in',   type: 'prefix', coreImage: '向内 / 使…', lang: 'latin', polysemy: 'into' },
  { form: 'nas', lemma: 'nasci', type: 'root',  coreImage: '出生',      lang: 'latin', stemVariant: 'present' },
  { form: 'c',   lemma: '-c-',  type: 'root',  coreImage: '连接音',     lang: 'latin' },
  { form: 'ent', lemma: '-ent', type: 'suffix',coreImage: '正在…的',    lang: 'latin' },
]
```

收益：
- 前端按 `type` 做三色词素高亮（prefix 红 / root 蓝 / suffix 绿）
- 检索 `lemma = 'nasci'` 即得全部同根词，支撑图谱
- `polysemy` 字段区分 in- 的「否定/向内」分叉，防止助记串味
- `stemVariant` 记录 capio/captum 这类双词干，UI 可提示形态家族

**② 词根 id 与词素 lemma 解耦**

词根 `gen` 是主键；词素 lemma 可以是 `gignere` / `genus` / `-gen`。一个 RootDefinition 聚合多个 lemma 的同族词素。

**③ Question 是一等公民**

四类题（`meaning-mcq` / `spell` / `cloze` / `morpheme-match`）全部落库，带 `generatorVersion` 与 `reviewStatus`。运行时只做抽题与判分，**零实时 LLM 调用**。

**④ ConfusionPair 从答题事件聚合**

用户把 nascent 选成 innate 的每一次记录，都是竞品没有的数据资产。Phase 3 用它生成定制干扰项。

---

## 3. 内容质量流水线（Phase 1 核心）

```
用户输入词根
    │
    ▼
[命中已审核库?] ──是──▶ 直接返回
    │否
    ▼
LLM 结构化生成（Prompt v1，见 §6）
    │
    ▼
规则校验（validateRoot / validateWordCard）
    │ error ──▶ 重试 1 次 → 仍失败则报「暂不支持该词根」
    │ warning / 通过
    ▼
状态 = ai-draft ──▶ 人工审核（你）
    │                  ├ 确认 → verified，进正式库
    │                  └ 驳回 → rejected，回流 Prompt 改进
    ▼
入库 + 缓存
```

**审核界面最小形态**：左栏词根/词条 JSON，右栏三色拆解预览 + 例句，快捷键 `V` 通过 / `R` 驳回 / `E` 编辑。MVP 阶段审核 50 词根 × 2-3 词 ≈ 120 条，一个晚上可完成。

**为什么不能跳过人工**：
- `innate` 的 `in-` 是「向内」还是「否定」，LLM 常搞反
- `cognate` 在语言学与遗传学语域不同
- `orthodox` 的 `dox` 是「意见」不是「医生」（与 doctor 混淆）
- 这些错误一旦缓存，会被所有用户反复学到

---

## 4. 评测引擎（Phase 2）

### 4.1 三层闭环

| Level | 名称 | 形式 | 考察 | 数据产出 |
| --- | --- | --- | --- | --- |
| 1 | 英译中盲测 | 4 选 1 释义，干扰项为同根易混词 | 第一反应提取 | confusionPair |
| 1b | 拼写检验 | 中文释义 + 词根提示 → 拼英文 | **词根掌握度硬指标** | 拼写错误模式 |
| 2 | 语境填空 | 无提示英文句，6 词 6 空，词性混编 | 词性判断 + 搭配 | 语境正确率 |
| 3 | 靶向强化 | 每个错词 3 题迷你组（1 释义 + 1 拼写 + 1 词素） | 补漏 | 通关标记 |

### 4.2 状态机

```
blind(L1) ──全对──▶ context(L2) ──全对──▶ 下一组词
    │ 有错               │ 有错
    └────────┬───────────┘
             ▼
      targeted(L3) 3 题迷你组
             │
     ┌───────┴───────┐
   全对            仍有错
     │               │
   本轮通关      重新出 3 题（≤3 轮，超出则标记 hard）
```

代码依据：`schema.ts` 中 `nextLevel()`。

### 4.3 判分规则

- **meaning-mcq / morpheme-match**：客观判分；`responseTimeMs < 800ms` 的正确答案标记为「疑似蒙对」，grade 记 0.5 而非 1
- **spell**：归一化比较（小写、去连字符、允许 `c/k` 等容错）；拼错记 grade 0.25
- **cloze**：区分「词错」与「词性错」——填了同词性但语义不符记 0.25，填了错误词性记 0

### 4.4 全键盘流（从第一版开始）

```
1-4   选择释义/干扰项
S     听发音（空格保留给提交）
Enter 提交并自动跳下一题
?     显示词素拆解提示（使用后本题最高 grade 降为 0.5）
Esc   退出本轮
```

---

## 5. 复习调度（Phase 3）

- 库：[ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)（TypeScript 原生，MIT）
- 参数：默认 `w` 向量起步，积累 500+ 次答题后可自行调优
- **grade 映射**：
  - 一次过 = 1（Again 0 / Hard 2 / Good 4 / Easy 5 的 0-1 归一）
  - 错题强化后才对 = 0.6
  - 查看提示后对 = 0.5
- **Mastered 派生视图**：`stability >= 21 && retrievability >= 0.9`，仅用于 UI 徽章，不写回 FSRS
- 每日队列：`due <= now` 的卡片，按 root `order` 排序

---

## 6. LLM 集成（Prompt 模板 v1）

### 6.1 System Prompt（核心约束）

```
你是英语词源与词根教学专家，为中文高阶英语学习者（备考 GRE/GMAT/考研）生成词条数据。

【输入】词根拼写 + 源语言 + 核心意象

【输出】严格符合 JSON Schema，禁止任何 schema 外字段，禁止 markdown 代码块。

【选词硬约束】
1. 仅输出 CEFR C1-C2 或 COCA 词频 8000 名以后的进阶词；
2. 禁止：nature, generate, manual, visual, portable, decision 等 A1-B1 基础词；
3. 每个词必须能拆出输入的词根（含同化变体）；
4. 优先 GRE/GMAT/学术高频词；每词标注 cefr 与 frequencyRank。

【拆解硬约束】
5. decomposition 按书写顺序输出，form 必须能无空格拼回 surface；
6. in-/ad-/com-/sub- 等前缀须判断语义分叉（否定 vs 方向），标 polysemy；
7. 拉丁动词标注 stemVariant（present/perfect/participle）；
8. coreImage ≤12 字，必须是可想象的具体意象，禁止抽象概括。

【例句与搭配硬约束】
9. examples.en 必须是 C1 语域的真实语境句，含一个考点级搭配；
10. collocations 至少 2 个，作为填空题唯一性的锚点；
11. 每句中文翻译准确对应英文语境，禁止直译腔。

【诚实性约束】
12. 若对某词的词源拆解无把握，reviewStatus 输出 "needs-review"，不得编造；
13. morphemeGloss 用一句话讲清语义演变路径。
```

### 6.2 输出 JSON Schema（摘要）

```jsonc
{
  "type": "object",
  "required": ["root", "words"],
  "properties": {
    "root": { "spelling": "string", "coreImage": "string", "sourceLang": "string" },
    "words": {
      "type": "array",
      "minItems": 2,
      "maxItems": 4,
      "items": {
        "required": ["surface","ipa","pos","cefr","frequencyRank","difficulty",
                     "decomposition","morphemeGloss","mnemonic","examples",
                     "collocations","synonyms","cognates"],
        // decomposition.items 必须含 form/lemma/type/lang/coreImage
        // examples.items 必须含 en/zh
        "additionalProperties": false
      }
    }
  },
  "additionalProperties": false
}
```

### 6.3 运行策略

| 环节 | 模型 | 理由 |
| --- | --- | --- |
| 词根拆解生成 | Gemini 2.5 Flash / Qwen-Plus（选便宜的） | 结构化输出稳、成本低 |
| 题目批量生成 | 同上 | 离线批量，无延迟敏感 |
| 争议词源仲裁 | Claude / GPT-4o 级别 | 低频调用，质量优先 |

**缓存策略**：`rootId` + `generatorVersion` 为缓存键。Prompt 升级时旧缓存进入 `needs-review` 重新走审核，而非直接失效。

**失败降级**：schema 校验失败 → 重试 1 次（temperature 0）→ 仍失败返回 `409 root-not-ready`，前端提示「该词根正在整理中」，**绝不返回未审核内容**。

---

## 7. 技术选型

| 层 | 选型 | 备注 |
| --- | --- | --- |
| 移动端 | **Expo (React Native) + TypeScript** | 一套代码 iOS/Android；EAS Build 出包 |
| Web 工作台 | Expo Router 的 web target（RN Web） | 审核界面、键盘流复用同一套组件 |
| 样式 | NativeWind (Tailwind) | 与 Web 心智一致 |
| 本地存储 | SQLite (expo-sqlite) | 词库 + 题库 + 复习状态全离线可用 |
| 云同步 | Supabase（Postgres + Auth + Realtime） | Phase 3 再接；MVP 纯本地 |
| LLM | Vercel AI SDK / 直接 fetch + JSON Schema | 结构化输出校验 |
| FSRS | ts-fsrs | 见 §5 |
| TTS | 词典音频 URL 优先（有道/欧路 API），Web Speech API 兜底 | 各浏览器音色不一致是已知坑 |
| 测试 | Vitest（纯逻辑）+ Maestro（E2E 键盘流） | 状态机与校验函数必须有单测 |

---

## 8. 四阶段路线图（修订版）

> 前提：Phase 0 已完成（词根清单冻结 + 50 词根手工数据）

### Phase 1 — 数据协议与审核流水线（交付：可审核的 50 词根词库）

1. `schema.ts` 落地 + `validateRoot` / `validateWordCard` 单测
2. LLM Prompt v1 编写，跑通「输入 gen → 输出 3 张 verified 词卡」
3. 审核界面（Expo web，键盘 `V/R/E`）
4. 人工审核完首批 50 词根 ≈ 120 词卡
5. TTS 发音接入

**验收**：随机抽 10 张词卡，词源拆解 100% 正确、例句无语法错误。

### Phase 2 — 双模式评测台（交付：单次完整闭环可跑）

1. blind(L1) 4 选 1 + 拼写(L1b)
2. context(L2) 语境填空（词性隔离抽题）
3. targeted(L3) 3 题迷你组 + 状态机（`nextLevel` 单测覆盖全分支）
4. 全键盘操作流 + Maestro E2E

**验收**：输入 1 个词根 → 拆解 → L1 → L2 → L3 → 通关，全程无 LLM 实时调用、无卡顿。

### Phase 3 — 记忆曲线与数据飞轮（交付：长期记忆系统）

1. ts-fsrs 接入 + 每日复习队列
2. ResponseEvent 全量埋点 + ConfusionPair 聚合
3. 同根词对比视图（nascent / innate / congenital 并排）
4. 用户自建笔记（`UserNote`）
5. Supabase 云同步

**验收**：连续使用 7 天，复习队列准时推送，混淆词对统计可查。

### Phase 4 — 体验打磨与发布

1. 每日 15 分钟专注模式（5+5+5）
2. 数据导出 Markdown/PDF
3. 图谱可视化（词根节点 → 词条，按 family 分组）
4. EAS Build 出 iOS/Android 包 + TestFlight 分发

**后置项**（原方案 Phase 3 的图谱视图移到这里）：图谱是增值，线性闭环是必需。

---

## 9. 风险清单

| 风险 | 等级 | 对策 |
| --- | --- | --- |
| LLM 词源幻觉 | **高** | §3 审核流水线，verified 才入库 |
| 无护城河，大厂复制 | **高** | 数据飞轮：confusionPair + 自建助记 + 审核词库 |
| 进阶词判定标准错 | 中 | Phase 0 冻结 CEFR+词频双门槛，先小样本验证 |
| 题目多解歧义 | 中 | 词性隔离规则（`assertClozeUnique`） |
| 4 周工期过于乐观 | 中 | 图谱、云同步、双端后置；先单端线性闭环 |
| TTS 体验不一致 | 低 | 词典音频 URL 优先 |
| 冷门词根无数据 | 低 | 候选队列异步生成，前端明确提示「整理中」 |

---

## 10. 立即可执行的下一步

1. **确认内容策略**：50 词根清单（`data/roots.sample.ts`）是否符合你的目标考试范围
2. **跑通 Prompt v1**：选 5 个词根（如 `gen` `spect` `port` `dict` `form`）让 LLM 生成，对照 `data/words.sample.ts` 检查质量差距
3. **初始化 Expo 工程**：`npx create-expo-app rootvocab-app --template tabs`
4. **实现审核界面**：这是 Phase 1 的第一个真实用户故事

---

*文档版本：v0.1 · 2026-11-27 · 配套数据见 `data/`，协议见 `src/types/schema.ts`*
