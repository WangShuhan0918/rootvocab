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

## 已知缺口

- **根未核验**：gen/nat/cog 主干尚未走 B 车道外包核验，等效 ai-draft，仅作教学骨架。
- **cloze 覆盖**：6/15 词有填空题（每根 2 题）；其余 9 词 L1 clean 后直接 `skipped`，不进 L2。
- **morpheme-match**：每根仅 1 题，L3 第 3 题无备用源，故重轮复用同题。
- **词性错选 0 分分支**：真实题库无「同词性但语义错」干扰项，0.25 分分支由单测夹具覆盖。
- **样式**：React Native StyleSheet，未上 NativeWind（与原设计稿偏差，记录备查）。
- **FSRS / Mastered / 导出 / 图谱**：Phase 3-5，本 MVP 不做。
- **web 部署**：dev server 已配 COOP/COEP；静态部署需自行加同名响应头，否则 wa-sqlite worker 不可用（本地 SQLite 回退）。
- **iOS 模拟器**：本机未装完整 Xcode，仅验证 web；iPhone 用 Expo Go 实测。

## 30 秒上手

### Web（键盘流）

```bash
npm install
npm run validate:data   # 数据闸门
npm test                # 39 个单测
npx expo start --web
```

打开 `http://localhost:8081`，点「开始训练」。快捷键：`1-4` 选择 · `Enter/空格` 提交 · `?` 提示 · `Esc` 退出。

### iPhone（触控）

```bash
npx expo start
```

手机装 Expo Go，扫二维码。移动端无键盘快捷键，所有操作均可点按完成（选择题点选 + 提交按钮，拼写用软键盘 + 提交）。

### 查看埋点

首页底部「调试 · 事件表 / 闸门报告」，或答完一轮后进 `app/debug.tsx`：最近 50 条事件含 grade / 延迟 / flags / 混淆词 / 提示 / 轮次。

## 验收清单（PLAN §6）

- [x] **Phase 1**：查词根（首页根卡）→ 看拆解（词条详情三色词素 chips + 串讲）→ 做一轮四选一 + 拼写（L1）+ 填空（L2）→ `response_events` 有记录。
  - 范围收窄：当前仅 3 根 / 15 词（PLAN 原口径 50 根），以本批次已 verified 数据为准。
- [x] **Phase 2**：错题自动触发 3 题强化组（mcq + spell + mm，按错词靶向）；全键盘可完成整轮练习（Web）。
- [ ] Phase 3：FSRS 调度状态保持（后置，本 MVP 用断点恢复 SQLite 代替调度持久化）。
- [ ] Phase 4：15 分钟专注模式 / 导出（后置）。
- [ ] Phase 5：图谱混淆词对（后置）。

## 工程结构

```
app/            5 屏（index / word/[id] / quiz/[rootId] / summary / debug）
src/lib/        data 闸门 · grading 判分 · session 状态机 · storage SQLite · events 埋点 · keyboard 快捷键
src/hooks/      useSession（断点恢复 + 提交前后上下文捕获）
src/components/ OptionGrid · SpellInput · ClozeBlank · HintPanel · LevelProgress · DecompositionChips · RootStatusBadge · WarningBanner
tests/          nextLevel 6 分支 · grading · session 流转 · data 闸门（39 tests）
```

## 已验证

- `npm run typecheck` / `npm test` / `npm run validate:data` 全绿。
- `npx expo export --platform web` 打包通过，`wa-sqlite.wasm` 已入包。
- `npx expo start --web` 返回 200，带 COOP/COEP 头，entry bundle 编译通过。
