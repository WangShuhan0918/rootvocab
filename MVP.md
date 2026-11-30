# 学习闭环 MVP

已 verified 的 15 词条（gen / nat / cog 三根）跑通 `L1 盲测 → L2 语境 → L3 强化` 最小闭环，进入软件使用测试。

## 默认裁决（本轮已落实）

| # | 裁决 | 落点 |
| --- | --- | --- |
| 1 | 无 TTS → 不做音频；Space = Enter 提交别名，S 不绑定 | `src/lib/keyboard.ts` |
| 2 | `hasErrors` 基准 = `grade < 1`（非 `!isCorrect`）：蒙对 0.5、提示后 0.5 都触发 L3 | `src/lib/grading.ts` `collapseHasErrors` |
| 3 | 无 cloze 的词：L1 clean 即 `skipped`；组级 0 cloze 整层跳过 | `src/lib/session.ts` `advanceFromL1` |
| 4 | L3 重轮复用同 3 题，`attemptCount` 上限 3，超则 `hard` | `src/lib/session.ts` `advanceFromL3` |
| 5 | 根未核验可见不阻塞：首页/词条/答题/总结四处 amber 徽章 + debug warning + 总结页脚声明 | `RootStatusBadge`、`UNVERIFIED_ROOT_IDS` |
| 6 | `ResponseEvent` schema 不动；level/hint/flags/confusion/attempt 用 `response_events` 扩展列 | `src/lib/storage.ts`、`src/lib/events.ts` |
| 7 | 键盘流 web only，移动端纯触控，功能对等 | `useHotkeys` + 触控按钮一一回退 |
| 8 | Expo 非空目录：临时 scaffold 拷入，手动合并 .gitignore | 工程初始化方式 |

## 第二轮迭代裁决（记忆机制重设计）

| # | 裁决 | 落点 |
| --- | --- | --- |
| D1 | mm-only-error（仅词根义答错）→ fallback drill 组内首词，该词 status 显式 `pending`，保证根义错误也进 L3 | `src/lib/session.ts` `advanceFromL1` |
| D2 | 近义辨析**仅错选时**在 Feedback 展示 whyNot + anchor；词详情页可主动点开看 | `app/quiz/[rootId].tsx`、`app/word/[id].tsx` |
| D3 | L3 统一 `[mcq, spell, spell]`（mm 永不进 L3；即使只错 mcq 也以拼写产出验收；长度 3 保住 MiniDrill 协议） | `src/lib/session.ts` `l3QuestionIds` |
| D4 | 拼写第一遍按 `?` → 提示换 `card.mnemonic`（拆词脚手架已给，钩子才是新信息） | `app/quiz/[rootId].tsx` hintText |
| D5 | 新建词根屏 `/root/[id]`：含义束 + 钩子 + 联想 + 例词，不塞进词条详情页 | `app/root/[id].tsx` |
| D6 | 旧在途会话不重建队列：`l1GradesByWord` 按 `state.levelQueue` 收分，旧单遍 10 槽照常跑完；新会话走 16 槽新队列 | `src/lib/session.ts` |
| D7 | 拼写两遍 = 同一 spell qid 在队列占两槽；`occurrenceNo` 由已持久化 `levelQueue + queueIndex` 推导 → 断点恢复天然正确，SessionState 零改动 | `src/lib/session.ts` `occurrenceNo`/`isScaffoldPass` |
| D8 | scaffold 脚手架（设计内）**不写 hintUsed、不 cap grade**；capForHint 只认显式 `?` | 判分链路不变（`grading.test.ts` 零改动） |

**方法边界（必须保留）**：联想记忆/能量模型、对比学习、自监督渐进遮蔽、模块化组合的依据来自《科学之路》（LeCun，2019 截面，split0081/0083/0091/0039-0041）。该书**不覆盖**遗忘曲线/间隔重复/记忆巩固——那是 Ebbinghaus/FSRS 一系（认知心理学），本项目 FSRS 仍后置。**L1→L2→L3、重试上限、两遍拼写均为本项目工程裁决，不得归因于 LeCun。**

## 已知缺口

- **根未核验**：gen/nat/cog 主干尚未走 B 车道外包核验，等效 ai-draft，仅作教学骨架。
- **cloze 覆盖**：6/15 词有填空题（每根 2 题）；其余 9 词 L1 clean 后直接 `skipped`，不进 L2。
- **morpheme-match**：每根仅 1 题；第二轮起 mm 移出 L3（D3），L1 也只考 1 次，错则按 D1 用首词拼写组强化。
- **记忆扩展未核验**：`roots.memory.*` 与 `discrimination.*` 全 ai-draft，UI 带 amber 声明；死数据（confusion 不是任何 mcq 选项）已由 `validateDiscriminations` 硬校验阻断。
- **辨析覆盖窄**：当前仅 congenital×innate 1 对；后续按错题频次补条目。
- **词性错选 0 分分支**：真实题库无「同词性但语义错」干扰项，0.25 分分支由单测夹具覆盖。
- **样式**：React Native StyleSheet，未上 NativeWind（与原设计稿偏差，记录备查）。
- **FSRS / Mastered / 导出 / 图谱**：Phase 3-5，本 MVP 不做（间隔重复仍后置）。
- **web 部署**：dev server 已配 COOP/COEP；静态部署需自行加同名响应头，否则 wa-sqlite worker 不可用（本地 SQLite 回退）。
- **iOS 模拟器**：本机未装完整 Xcode，仅验证 web；iPhone 用 Expo Go 实测。

## 30 秒上手

### Web（键盘流）

```bash
npm install
npm run validate:data   # 数据闸门
npm test                # 74 个单测
npx expo start --web
```

打开 `http://localhost:8081`，点「开始训练」。快捷键：`1-4` 选择 · `Enter/空格` 提交 · `?` 提示 · `Esc` 退出。

### iPhone（触控）

```bash
npx expo start
```

手机装 Expo Go，扫二维码。移动端无键盘快捷键，所有操作均可点按完成（选择题点选 + 提交按钮，拼写用软键盘 + 提交）。

### 查看埋点

首页底部「调试 · 事件表 / 闸门报告」，或答完一轮后进 `app/debug.tsx`：最近 50 条事件含 grade / 延迟 / flags / 混淆词 / 提示 / 轮次。第二轮起 flags 追加两遍拼写轨迹：`scaffold`/`blind` + `pass1`/`pass2`（mode 列仍是答题模式唯一权威口径）。

## 验收清单（PLAN §6）

- [x] **Phase 1**：查词根（首页根卡）→ 看拆解（词条详情三色词素 chips + 串讲）→ 做一轮四选一 + 拼写（L1）+ 填空（L2）→ `response_events` 有记录。
  - 范围收窄：当前仅 3 根 / 15 词（PLAN 原口径 50 根），以本批次已 verified 数据为准。
- [x] **Phase 2**：错题自动触发 3 题强化组（mcq + spell×2，按错词靶向，mm 不进 L3）；拼写两遍（第一遍拆词 scaffold、第二遍盲拼）；全键盘可完成整轮练习（Web）。
- [ ] Phase 3：FSRS 调度状态保持（后置，本 MVP 用断点恢复 SQLite 代替调度持久化）。
- [ ] Phase 4：15 分钟专注模式 / 导出（后置）。
- [ ] Phase 5：图谱混淆词对（后置）。

## 工程结构

```
app/            6 屏（index / word/[id] / root/[id] / quiz/[rootId] / summary / debug）
data/           冻结题库（words/questions/roots.sample）+ 第二轮 app 扩展
                （roots.memory.* 含义束/钩子 · discrimination.* 近义辨析，schema.ts 不动）
src/lib/        data 闸门 · grading 判分 · session 状态机（occurrenceNo 两遍拼写）·
                storage SQLite · events 埋点（flags 编码 scaffold/blind/passN）· keyboard 快捷键
src/hooks/      useSession（断点恢复 + 提交前后上下文捕获 + lastPassNo/lastScaffolded）
src/components/ OptionGrid · SpellInput · ClozeBlank · HintPanel · LevelProgress · DecompositionChips · RootStatusBadge · WarningBanner
tests/          nextLevel 6 分支 · grading · session 流转 · spellPass 两遍拼写 ·
                extension 扩展数据 · data 闸门（74 tests）
```

## 已验证

- `npm run typecheck` / `npm test`（74 例）/ `npm run validate:data` 全绿。
- `npx expo export --platform web` 打包通过，`wa-sqlite.wasm` 已入包。
- `npx expo start --web` 返回 200，带 COOP/COEP 头，entry bundle 编译通过。
- 断点恢复专项：拼写 pass1 中途序列化/恢复后 occurrenceNo 与 scaffold 判定不变（`tests/spellPass.test.ts` round-trip）。
