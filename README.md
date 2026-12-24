# RootVocab

<p align="center">
  <img src="./assets/images/icon.png" alt="RootVocab app icon" width="240">
</p>

> 词根图谱 × AI 交互评测 × 自适应间隔复习的进阶词汇训练器

RootVocab 是一个面向中文高阶英语学习者（GRE / GMAT / 考研）的词汇训练 App。它不按字母表背单词，而是以**词根**为单位组织学习：先把词根的「核心意象」讲清楚，再通过结构化词素拆解、四选一盲测、拼写检验、语境填空和靶向强化，把同根词串成一条可推理的记忆链。

<p align="center">
  <img src="./assets/readme/product-features.svg" alt="RootVocab 的六个产品支柱" width="100%">
</p>

---

## 项目说明

### 我们要解决什么问题

- **词源是幻觉高发区**：让 LLM 现场生成词根拆解，错误会被缓存并被所有用户反复学到。因此 RootVocab 采用「AI 生成 → 机器引文比对 → 人工教学审核 → 才入库」的质量流水线，宁可少说，不可错说。
- **自评会污染记忆模型**：「我好像会了」不是可靠信号。RootVocab 用客观题型（四选一、拼写、语境填空）采集答题事件，把掌握度建立在可判分的行为数据上。
- **背了就忘**：题目离线批量生成入库，运行时零实时 LLM 调用，配合断点恢复与本地 SQLite，保证每日训练流畅、可审计。

### 核心学习闭环

<p align="center">
  <img src="./assets/readme/learning-loop.svg" alt="RootVocab 学习闭环：L1 盲测 → L2 语境填空 → L3 靶向强化" width="100%">
</p>

- **L1 拼写三遍**：前两遍同词相邻（第一遍看着拆词拼、第二遍盲拼），第三遍打乱顺序再来一遍，拉开队列内距离。
- **分数即掌握度**：一次过记满分；蒙对 / 查看提示后对会降分，并照样触发 L3 强化。
- **词根未核验不阻塞**：首页、词条、答题、总结页均有 amber 徽章提示当前词根 / 数据的核验状态。

### 数据规模（当前）

| 维度 | 规模 |
| --- | --- |
| 在编词根清单 | 260 个（同形异义已拆分为独立条目；40 个证据封锁根已退役，档案见 `RETIRED_ROOTS`） |
| 已入库词根卡 | 260 张（gen / nat / cog 祖传豁免 verified，其余 257 张 ai-draft） |
| 词条 | 20 词 |
| 题目 | 64 题（mcq / spell / cloze / morpheme-match） |
| 自动化测试 | 312 例 |

---

## 核心特性

- **结构化词素拆解**：词素是对象而非字符串，按 `type` 三色高亮（前缀红 / 词根蓝 / 后缀绿），支持 `polysemy` 语义分叉与 `stemVariant` 词干变体。
- **离线题库，零实时 LLM**：四类题全部落库，带 `generatorVersion` 与 `reviewStatus`，运行时只抽题、判分、埋点。
- **两车道词源核验**：事实车道 A 用 Wiktionary 引文逐项比对拆解（可机器化），B 核验在编 260 词根骨架；教学车道由维护者审核「怎么讲」。事实通过 ≠ 可进学习流，两道闸门独立。
- **核验账本 fail-safe**：`data/root-status.ts` 是核验状态唯一事实源，缺省即 ai-draft（不在台账即未核验），杜绝写死白名单。
- **全键盘流（Web）**：从选词到通关全程键盘可达；移动端纯触控，功能对等。
- **英 / 美双发音**：词条详情页音标下「英」「美」两枚 chip，L1 盲测/拼写题干同样挂音标+读音 chip（D29）；桌面 web 与原生端经 `expo-speech` 系统 TTS 播 `en-GB` / `en-US`，**移动端 web（PWA）走真实音频流外放通道**（`src/lib/read-aloud.ts` 端点 + `speech.ts` 媒体播放），与 iOS 静音键/蓝牙路由无关，端点失败自动回退 TTS。
- **答题事件全量埋点**：grade / 延迟 / flags / 混淆词 / 提示 / 轮次落 SQLite，调试页可查最近 50 条，为后续混淆词对聚合与自适应干扰项打基础。
- **断点恢复**：会话状态持久化到 SQLite，刷新 / 重启后从中断处继续，拼写遍次与脚手架判定天然正确。

---

## 与市面产品的差异

多数背单词产品优化的是「背了多少个词」，RootVocab 优化的是「这个词族理解得对不对、记得牢不牢」。

<p align="center">
  <img src="./assets/readme/differentiation.svg" alt="RootVocab 与常见背单词 App 的差异对比" width="100%">
</p>

---

## 技术栈

| 层 | 选型 |
| --- | --- |
| 移动端 / Web | Expo SDK 58 · React Native 0.88 · React 19.3 · TypeScript |
| 路由 | expo-router（typed routes） |
| 本地存储 | expo-sqlite（词库 + 题库 + 复习状态全离线） |
| 语音 | 桌面/原生：expo-speech（系统 TTS）；移动端 web：外放音频流（免费 TTS 端点，失败回退 TTS） |
| 动画 | react-native-reanimated |
| 测试 | Vitest（纯逻辑单测） |
| 数据管线 | tsx 脚本（Wiktionary 词源 / IPA 抽取 → 模板出题 → 形状闸门 → 签署） |

---

## 快速开始

### 环境要求

- Node.js 18+
- npm
- Web 端：现代浏览器
- iOS 端：手机安装 [Expo Go](https://expo.dev/client)

### Web（键盘流）

```bash
npm install
npm run validate:data   # 数据闸门（0 error 为通过）
npm test                # 312 个单测
npx expo start --web
```

打开 `http://localhost:8081`。

### iPhone（触控）

```bash
npm install
npx expo start
```

手机打开 Expo Go 扫描终端二维码。移动端无键盘快捷键，所有操作均可点按完成。

### 其他平台

```bash
npm run android   # Android 模拟器 / 设备
npm run ios       # iOS 模拟器（需完整 Xcode）
npm run web       # Web
```

---

## 使用手册

### 1. 首页：选择词根与起始层级

首页展示根卡清单，由**核验账本 × 在编 260 根动态派生**——词条落库后根卡自动扩展。

每张根卡上：

1. 先选择**起始层级** chip：
   - **L1 盲测**（默认）：从释义盲测开始完整闭环
   - **L2 语境**：直接进语境填空
   - **L3 全词强化**：直接做全词 3 题强化组
2. 点击「开始训练」进入答题页。
3. 若存在未完成的在途会话，首页会提供「继续」（忽略所选层级，恢复原进度）与「重新开始」（尊重所选层级）。

> 根卡展示不代表核验完成：账本当前 verified={gen,nat,cog}、其余 257 根 ai-draft；核验状态以调试页 `root.*` warning 与 `data/root-status.ts` 账本为准（界面已无根核验徽章）。

### 2. 答题页与训练流程

进入答题页后按 L1 → L2 → L3 自动流转：

| 层级 | 题型 | 说明 |
| --- | --- | --- |
| L1 | 四选一释义 | 干扰项为同根易混词；选项带编号 |
| L1 | 拼写（中译英） | 三遍：脚手架拼 → 盲拼 → 打乱盲拼 |
| L1 | 词素匹配 | 每根 1 题，错则按首词拼写组强化 |
| L2 | 语境填空 | 无提示英文句；答后展示中文句意与理解解析（ai-draft 声明） |
| L3 | 靶向强化 | 每错词 3 题：1 释义 + 2 拼写；同 3 题最多重轮 3 次 |

**判分规则**：

- 客观题答对记满分；`responseTimeMs < 800ms` 的正确答案标「疑似蒙对」，降分。
- 拼写归一化比较（小写、去连字符、`c/k` 容错），拼错记低分。
- 语境填空区分「词错」与「词性错」，词性错记 0。
- `grade < 1` 即视为有错，会触发 L3（含蒙对、提示后对）。

**提示机制**：按 `?`（Web）或点「提示」按钮可查看提示；使用提示后本题最高分降为 0.5。L3 拼写第一遍的脚手架（拆词提示）属于设计内引导，不计提示、不降分。

### 3. 键盘快捷键（仅 Web）

| 按键 | 功能 |
| --- | --- |
| `1` – `4` | 选择释义 / 干扰项 |
| `Enter` / `空格` | 提交并自动跳下一题 |
| `?` | 显示提示（本题最高分降为 0.5） |
| `Esc` | 退出本轮，返回首页 |

移动端无快捷键，对应操作均为点按：选择题点选项 + 提交按钮，拼写用软键盘 + 提交。

### 4. 词条详情页

从答题反馈或根卡可进入 `/word/[id]`：

- **三色词素拆解**：按书写顺序展示 form / lemma / 词素类型 / 核心意象，前缀红、词根蓝、后缀绿。
- **词源与串讲**：`morphemeGloss` 一句话讲清语义演变路径；带 Wiktionary 核验引文与来源链接。
- **英 / 美发音**：音标行下方「英 /ipa.uk/」「美 /ipa.us/」两枚蓝色 chip，点按播放对应口音（en-GB / en-US）。音色依设备系统英语包而异；iOS 静音键开启时可能无声。
- **例句与搭配**：C1 语域例句 + 中文翻译 + 考点级搭配。
- **近义辨析**：存在辨析数据时展示 whyNot 与 anchor（当前仅 congenital × innate 1 对）。

### 5. 词根详情页

`/root/[id]` 展示词根级信息：

- 核心意象与含义束
- 助记钩子与联想
- 例词列表（点击进入对应词条）

### 6. 总结页

一轮训练结束后进入 `/summary`：

- 各词在本轮的掌握情况（clean / 强化通过 / hard）
- 层级流转摘要
- 「再来一轮」按钮（层级取自当前 URL 参数）
- 页脚核验状态声明

### 7. 调试与埋点

首页底部「调试 · 事件表 / 闸门报告」，或答完一轮后进入 `/debug`：

- 最近 50 条 `response_events`：grade / 延迟 / flags / 混淆词 / 提示 / 轮次
- 第三轮起 flags 追加三遍拼写轨迹：`scaffold` / `blind` + `pass1` / `pass2` / `pass3`
- 数据闸门报告：error / warning 明细（ai-draft 类警告为预期）

---

## 数据与质量保证

### 两车道核验模型

| 车道 | 职责 | 执行方式 |
| --- | --- | --- |
| 事实车道 A | 词条拆解是否与来源一致 | `scripts/fetch-etymology.ts` 抓 Wiktionary Etymology 原文，与 `decomposition` 逐项比对，结论写入 `WordCard.verification`（机器化） |
| 事实车道 B | 在编 260 词根骨架（id / 核心意象 / 同形异义拆分）是否正确 | 外包有词源背景者核验签字（人工，尚未执行） |
| 教学车道 | 例句语法、搭配地道性、认知锚点、助记怎么讲 | 维护者审核，`ai-draft → verified` |

**降级展示**：当 `isDecompositionTrusted(card)` 为 false（无核验方法或存在未解决 mismatch）时，前端只展示「属于 X 家族」，不渲染词素拆解、不出拆解类题目。

### 核验账本

`data/root-status.ts` 是词根核验状态的唯一事实源：

- 缺省 `ai-draft`（fail-safe：不在台账即未核验）
- gen / nat / cog 以 `lane: 'grandfathered-phase0'` 祖传豁免
- `UNVERIFIED_ROOT_IDS` 由账本 × 在编 260 根动态派生（当前 257）

### 数据闸门命令

```bash
npm run validate:data   # 运行时与 CLI 同构的硬闸门：0 error 才算通过
npm run batch:fetch     # 从 Wiktionary 机械抽取词源 + IPA（只抽取、不解读）
npm run batch:assemble  # 批次流水线：草稿 → 组装 → 模板出题 → 形状闸门（--sign 才落 verified）
```

闸门覆盖：IPA 双口径完整性、题 / 词 id 冲突、cloze 同词性候选破坏唯一解、rootId 不符、MCQ 池枯竭等，只加不放。

---

## 开发指南

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm install` | 安装依赖 |
| `npm start` / `npx expo start` | 启动 Expo 开发服务器 |
| `npm run web` / `npm run ios` / `npm run android` | 启动对应平台 |
| `npm test` | 运行 Vitest 单测 |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run validate:data` | 数据闸门校验 |
| `npm run batch:fetch` | 抽取词源 / IPA 证据 |
| `npm run batch:assemble` | 组装批次并出题 |

### 工程结构

```
app/            页面（expo-router）
                index / word/[id] / root/[id] / quiz/[rootId] / summary / debug
data/           冻结题库（words / questions / roots.sample）
                扩展数据（roots.memory.* 含义束 · discrimination.* 近义辨析 ·
                 cloze.notes.* 语境解析，schema 不动）
                root-status.ts 核验账本 · drafts/ 批次草稿 · 批次汇聚产物
src/lib/        data 闸门（IPA 双闸门 · 批次汇聚 · 账本派生）· grading 判分 ·
                session 状态机（直起三分支 + 三遍拼写 + 尾段种子打乱）·
                storage SQLite · events 埋点 · keyboard 快捷键
src/hooks/      useSession（断点恢复 + startLevel 定格）
src/components/ OptionGrid · SpellInput · ClozeBlank · HintPanel ·
                LevelProgress · DecompositionChips · RootStatusBadge · WarningBanner
scripts/        validate-phase0 CLI 闸门 · fetch-etymology · assemble-batch ·
                batch-lib 批次纯函数库 · etymology-types
tests/          状态机 / 判分 / 数据闸门 / 复习收口 / 批次流水线单测（311 例）
```

### 数据协议

`src/types/schema.ts` 是数据协议的唯一真相源。核心实体关系：

```
RootDefinition ──1:N──▶ WordCard ──1:N──▶ Question
                                      │
                                      ├──▶ ResponseEvent ──聚合──▶ ConfusionPair
                                      └──▶ ReviewCard (FSRS, Phase 3)
```

修改 schema 前请先阅读 `DESIGN.md` §2 与相关单测。

### 提交前自检

```bash
npm run typecheck && npm test && npm run validate:data
```

三项全绿再提交。

---

## 路线图

| 阶段 | 目标 | 状态 |
| --- | --- | --- |
| Phase 0 | 内容策略：冻结 300 词根清单 + 首批词条 | ✅ 完成 |
| Phase 1 | 数据协议与审核流水线（可审核词库） | ✅ 完成 |
| Phase 2 | 双模式评测台（L1 → L2 → L3 闭环） | ✅ 完成 |
| Phase 3 | 记忆曲线与数据飞轮（FSRS / 混淆词对 / 云同步） | ⏳ 后置 |
| Phase 4 | 体验打磨与发布（专注模式 / 导出 / 图谱 / EAS Build） | ⏳ 后置 |

详见 `DESIGN.md` §8 与 `PLAN.md`。

---

## 已知限制

- **词根核验缺口**：257 / 260 根缺省 ai-draft；B 车道（外包核验）尚未执行（40 个证据封锁根已退役出清单，档案见 `RETIRED_ROOTS`）。警告 ≠ 核验完成。
- **语义字段无权威源**：gloss / CEFR / 例句 / 搭配 / 助记为 AI 草拟，无逐词人核；词频排名与难度为估算值。
- **模板题语义待核验**：题目由确定性规则生成（同 seed 同输出、可单测），但内容语义仍待人工审核。
- **FSRS 未接入**：间隔重复调度后置，当前用 SQLite 断点恢复代替调度持久化；打乱拼写只是队列内间隔，不是时间间隔。
- **系统 TTS 音色依设备而异**：非真人录音；可用音色集合取决于设备系统英语包。
- **辨析覆盖窄**：当前仅 1 对近义辨析，后续按错题频次补充。
- **样式**：使用 React Native StyleSheet，尚未接入 NativeWind。
- **Web 静态部署**：需自行配置 COOP/COEP 响应头，否则 wa-sqlite worker 不可用（会回退本地 SQLite）。

---

## 相关文档

| 文档 | 内容 |
| --- | --- |
| [`DESIGN.md`](./DESIGN.md) | 设计文档：内容策略、数据模型、核验流水线、评测引擎、技术选型、路线图 |
| [`MVP.md`](./MVP.md) | MVP 说明：裁决记录、验收清单、30 秒上手、已知缺口 |
| [`PLAN.md`](./PLAN.md) | 项目计划与执行口径 |
| `src/types/schema.ts` | 数据协议唯一真相源 |
