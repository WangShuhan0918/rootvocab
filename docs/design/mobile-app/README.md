# RootVocab 移动端 App 设计稿

390 × 844 pt · 9 屏核心流程 · 数据为 M4 实况（260 有词根 / 1300 词 / 4160 题）

## 屏幕清单

| # | 屏 | 覆盖 |
| --- | --- | --- |
| 01 | home 首页 | 今日复习状态卡 + 7 日 forecast + 答对率 + 根列表分区/筛选 + 根卡 |
| 02 | train-l1 | L1 盲测：释义四选一 + 模式说明 + 全键盘流提示 |
| 03 | train-l2 | L2 语境（已作答）：cloze + 翻译 + 词素拆解 + 候选辨析 |
| 04 | train-l3 | L3 全词拼写 + 蒙对/提示严判分说明 |
| 05 | summary | 完成统计 + FSRS 播种回执 + 用时/提示次数 |
| 06 | review | 今日复习：cloze 主测 + 遮蔽档位 + 条件辅测（辨析混淆对）+ FSRS 状态 |
| 07 | root-detail | 词根详情：核验状态 + rootMemory + 本根 5 词 + 题库/证据 |
| 08 | word-detail | 单词详情：IPA(UK/US) + 词素拆解 + 词源引文 + 例句 + 同根词 |
| 09 | settings | r 档位 / 每日配额 / 审核队列 / 证据封锁根 / 数据导入导出 / 诚实声明 |

> **D23 实现偏差（2026-12-11）**：「每日配额」未放进 settings 屏，改由独立的**学习计划屏 `/plan`** 承载（6 档新词预设 + 今日「先复习→学新词」流程总览），settings 屏顶部加跳转入口。其余屏与本稿一致。见 `docs/design/study-plan.md`。

## 设计口径

- **视觉语言继承既有 App**：主蓝 `#2563EB`、文本 `#111827–#9CA3AF`、成功 `#15803D`、错误 `#B91C1C`、卡片白底 `#E5E7EB` 描边、根状态 amber（核验前）/ green（verified）。未另起风格。
- **数值全部来自 M4 实况**，无虚构：1300 词 / 4160 题 / 260 有词根 / warnings 1829 / 证据封锁 40 / 答对率 89%（57 次）等。
- **移动端适配新增一处**（已在画面体现，需产品确认）：底部 4 tab 导航（首页 / 复习 / 词库 / 设置）。现有 web 版无导航条，这是「app 形式」的常规适配；如需严格对齐现有信息架构可去掉。
- 判分文案（蒙对/提示 → Hard）取自 D20/D22 裁决；r 档位 0.85/0.90/0.95 取自 D22 3c；遮蔽档位取自 D22 3b。

## 导入 Figma（得到可编辑设计文件）

本机无 Figma 客户端，且 Figma 官方 API 为只读——采用「HTML → Figma」标准路径：

### 路径 A：html.to.design 插件（推荐，转成原生可编辑图层）

1. 安装 Chrome 扩展 [html.to.design](https://www.html.to.design/)（免费额度足够 9 屏）。
2. 起本地静态服务并打开页面：
   ```bash
   cd ~/rootvocab/docs/design/mobile-app && python3 -m http.server 8899
   # 浏览器打开 http://localhost:8899
   ```
3. 点扩展图标 → **Import** → 选择 9 个 `.phone` 画板 → 得到 Figma 内可编辑的文字/形状/自动布局图层。
4. 在 Figma 里补：组件化（按钮、chip、根卡抽成 Component）、连接 Prototype 交互线（首页 → 训练 → 总结 → 返回）、切图导出。

### 路径 B：直接拖 SVG / 截图（更快，但图层编辑性弱）

- `preview/*.png` 可直接拖入 Figma 作为位图参考（每屏一张，带标注）。
- 浏览器打开页面后，可对单个画板右键另存/截图；或用 Chrome DevTools 的 Capture node screenshot 导出。

### 路径 C：若要我直接在 Figma 里建节点

需你侧一次性搭建「Talk-to-Figma」类桥接（Figma 桌面端 + 对应插件 + 本地 MCP），完成后告诉我，我可以直接创建/修改 Figma 图层。当前机器未安装 Figma，故本次未走此路。

## 验证

- 用 Chrome DevTools 打开页面：控制台零 error；每画板内容高度 ≤ 844（无溢出裁切），`preview/` 有 9 张渲染截图。
