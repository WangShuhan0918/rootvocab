# D15 · M5 简报：收官终验 · UI 规模 · 产品验证（按 M4 实况 1300 词定稿）

> 定稿日期 2026-12-08。本文件取代 2026-12-02 占位稿（其「1500 词 / 4800 题」口径已作废，见偏差⑦⑬）。
> **修订 2026-12-09**：用户拍板「40 根处置 = A 退役 / 软删」——产品面口径由「300 骨架 / 260 有词」改为「260 在编 = 100% 可教」；源 300 条与 M4 锁定率 86.7% 保留为过程事实，档案入 `RETIRED_ROOTS`。
> **唯一数字源**：`npm run validate:data` 与 `data/batches/index` 的实测值。任何文档、测试、演示材料引用终态数字，一律以下表为准，不得回退 1500 / ~1420 旧投影。

## 0. 定稿口径（M4 实况）

| 项 | **M5 断言值（实测）** | 旧口径（作废） | 说明 |
| --- | --- | --- | --- |
| 词根骨架（在编 ROOTS_SAMPLE） | **260** | 300 | 300 源条目 − 40 退役；D15 M5 起 `roots.sample` 全量即在编 |
| 退役根（RETIRED_ROOTS） | **40** | — | 证据封锁档案原样保留（批次 + 理由，可复活）；用户 2026-12-09 拍板 A |
| **有词组根** | **260** | 300 | 256 台账根 + 4 legacy（gen/nat/cog/spect） |
| **词条** | **1300** | 1500 / ~1420 | 260 根 × 5；证据可用率 86.7% 触底（见 §2） |
| **题目** | **4160** | 4800 | meaning-mcq 1300 · spell 1300 · cloze 1300 · morpheme-match 260 |
| 词根记忆 | 260 | 300 | 每有词根 1 条 |
| 语境解析 | 1300 | 1500 | 每词 1 条 clozeNote |
| 辨析 | 1 | 1 | congenital::innate |
| manifest 来源 | **54** | 62 | 2 legacy + 52 组 |
| fallback 登记 | 93 | — | legacy 72 + w7 12 + w8 8 + w9 1 |
| **warnings** | **1829** | ≈2118 | clozeNote 1300 + rootMemory 260 + root 257 + evidence 11 + 辨析 1 |
| errors | 0 | 0 | |
| 证据交集 no-hit | 11/1300 = **0.8%** | 5% 阈值 | 阈值不动、零换词；11 条带 caveat 进审核队列 |
| 证据封锁根 | **40** | 8（仅旧名单） | 全清单见 §2；M4 累计四批 |
| ROOT_STATUSES | 260 条 | 300 条 | 在编根全覆盖；verified = {gen,nat,cog}（3）· **UNVERIFIED = 257**（amber）；40 退役根随退役移出台账 |
| 测试 / tsc / schema | 250 绿 / 0 / 零 diff | 243 绿 | 退役迁移 +1 用例；schema.ts 零改动 |

**口径纪律**
- `brief-M4.md` 的「终态 1500 词 / 4800 题」段为**历史规划值，已作废**（偏差⑦：+96 题/波实为 480；偏差⑬：词量触底定案），保留原文不改，仅以本文件覆盖。
- 根因一句话：**Wiktionary 英语词源（Etymology）+ UK/US 双读音（IPA）的页面覆盖率是词量硬天花板**——`{{rfp|en}}` 无读音占位、仅 `{{audio}}`、医学/技术 stub 页无词源、变体重定向页无独立 Etymology，逐根探测共淘汰 40 根。
- 不为凑满 300 源条目放宽任何闸门；不再机械开波。

## 1. 终态断言（字面量，测试里直接写死）

```
词根 260（在编，100% 有词）｜退役根 40（RETIRED_ROOTS，档案零丢失）｜词条 1300｜题 4160
  meaning-mcq 1300 · spell 1300 · cloze 1300 · morpheme-match 260
词根记忆 260｜语境解析 1300｜辨析 1
manifest 54 来源（2 legacy + 52 组）｜台账 1280 行 / 256 根｜fallback 93
ROOT_STATUSES 260 条 · verified={gen,nat,cog} · UNVERIFIED_ROOT_IDS=257
warnings 1829 = clozeNote 1300 + rootMemory 260 + root 257 + evidence 11 + 辨析 1｜errors 0
no-hit 11 / 1300 = 0.8%｜250 测试绿｜tsc 0｜schema.ts 零 diff
```

> - `root 257` = 260 在编根 − 3 verified；**40 封锁根 D15 M5 退役出清单，不参与校验**（旧稿「297 root」口径不再成立）。
> - `morpheme-match 260` = 每在编根 1 题；40 退役根无 mm。
> - 「词根 260」为产品面口径；源文件 BASE 54 + EXPANSION 246 = 300 条不变（生成器冻结断言依赖），退役仅作用于 `ROOTS_SAMPLE` 导出层。
> - 台账 1280 词 ⊂ 装配产物 1300 词，另 20 词来自 4 个 legacy 根。

## 2. 证据可用率与 40 封锁根（口径事实；D15 M5 已按用户裁决处置）

- **锁定率**：260 / 300 = **86.7%**（M4 终态口径）。40 根经逐根证据探测（每根 5 词 Etymology+UK/US IPA，M4 累计约 500 次探测请求）均无法凑满 5 个合格词。
- **处置（2026-12-09 用户拍板 A = 退役 / 软删）**：40 根自 `ROOTS_SAMPLE` 移出，产品面 260 根 = **100% 可教**（1300/1300 词有证据）；条目原样移入 `RETIRED_ROOTS`（附批次 + 理由，含特写），信息零丢失、可复活；`ROOT_STATUSES` / `UNVERIFIED_ROOT_IDS` 随之收敛（260 条 / 257）；词库「未编词」展示分支与脚注删除。硬删不推荐（毁词源档案、悬空互指、不可逆）。
- **四批封锁清单**
  1. **旧名单 8**（draft-rules §7 永久）：vern · man-flow · heb · ger · scot · actin · bibl · trunc
  2. **wave-7 换根封锁 4**（偏差⑩，证据不足整根顶替）：iter · haem · soma · oste
  3. **wave-8 探测淘汰 20**：poli-gray · ot · nephr · ser-late · ser-silk · ser-whey · zyg · nod · odont · cardi · gnath · lamin · cal-call · nuc · carp-wrist · carp · cry · teg · dors · col-strain
  4. **wave-9 残波淘汰 8**：osm-push · osm · my-shut · my · ophi · copr · hort · metall
- **三个特写（探测器测不出的独立闸，须人工守）**
  - `my-shut` **4/5 触底**：myopia / myopic / mystery / miosis 四铁词齐，第五词全灭（myotic / miotic / myosis 均为无独立 Etymology 的薄页）——距达标最近的封锁根。
  - `hort` **语义死**：探测 4/5 看似可救，但 cohort←cohors（团队）、exhort / hortatory←hortor（劝勉，另源）均非 hortus 园圃，真词仅 horticulture 1 个——**证据探测 ≠ 语义有效**。
  - `stylus` **needs-review**：Wiktionary 自述「Probably not directly related to Greek στῦλος」，台账按台账根保留、草稿已标 needs-review 待 B 核验（ser-sow 同动词异义、dem-build domus 同源链同类）。
- **处置边界**：退役 ≠ 删除——若后续确需复活 / 扩充内容，须**用户先裁决**三条路径之一（复活时从 `RETIRED_ROOTS` 恢复条目并重跑证据闸门）——① 换权威词源库（如 OED/Etymonline 批量源）② 逐词人工补证（绕过页面覆盖率）③ 放宽 IPA 口径（如允许单口音/`{{audio}}`）——**第三条触红线（不降闸门），非裁决不得执行**。本阶段默认不动。

## 3. M5 执行清单

### 3.1 终态字面量同步（tests）
- `tests/data.test.ts` / `tests/extension.test.ts`：断言改为 §1 字面量；题型四值；roots 260 / 退役 40；verified 3 / UNVERIFIED 257；manifest 54；warnings 1829。
- ⚠️ **「每根 5 词」健壮性断言必须改写**：旧稿「300 根 × 每根 5 词 + 1 mm」对终态**不再成立**——新口径 = **260 根 × (5 词 + 1 mm) + 40 根 × (0 词 + 0 mm)**；cognate 0 悬空检查保持。
- `tests/session.test.ts`：保留 `buildGroup` 21 槽规模根用例。
- 每改一处跑该文件单测，最后全量；测试数预期 ≥243（实测 250；新增断言可增，不得减用例）。

### 3.2 UI 规模化（先测后改，视觉不变）
- `app/debug.tsx`：warning 列表**最多渲染 100 条** + 分类计数（clozeNote 1300 / rootMemory 260 / root 257 / evidence 11 / discrimination 1 = 1829；全量渲染会卡）；报告数组本身不变，仅展示层截断并标明「显示 100 / 共 1829」。
- `app/index.tsx`：首页卡片列表改 `FlatList`（260 卡首屏）——已在 `e6fd56b` 提前落地（12386→338 DOM 节点，连招 195ms 实测），本项无需再动。
- 手测回归：debug 页分类计数与 validate 一致；首页滚动、空态、已学高亮不变。

### 3.3 文档与口径回扫
- `MVP.md`：加 **D15 行**（M4 九波完成 · 1300 词实况 · 86.7% 锁定率 · brief-M5 定稿）；更新诚实声明——
  **语义无权威源 / IPA 为页面抽取启发式 / `verified(word)` = pipeline-verified（机械闸门+引文+ ≠ 逐词人工核验）/ B 车道未执行 / 本交付覆盖「根覆盖率 86.7% + 可训练性」，不交付语义准确性**。
- 口径回扫：`grep -rn "1500 词\|4800 题\|记忆 300" docs/ DESIGN.md MVP.md 2>/dev/null | grep -vE 'brief-M4.md|brief-M5.md'`——除两份 brief（M4 = 历史规划、M5 = 本权威文件）外**不得再有作废口径**；`brief-M5.md` 内旧值仅允许出现在 §0「旧口径（作废）」列与「取代声明」处；`DESIGN.md` 若有终态数字同步为本文件值。
- 产品定位（`16063e3`）两道未决**在本阶段必须给出处置建议并交用户拍板**（见 3.4），不得悬置到上线后。

### 3.4 产品裁决（需用户拍板，非脚本任务）
1. **词量偏薄**：1300 词对背单词品类明显偏薄。二选一 + 红线：
   - **[a] 诚实定位 + 精选例词**（默认推荐）：明示「词根方法 + 精选 1300 词」，不宣称词库规模；可评估词书组织方式是否需要 exam-list（按考试/场景分册）。
   - **[b] 扩充内容模型**：先裁决 §2 的解锁路径，再谈扩容。
   - 红线：**任何宣传/文案不夸大词量宣称**。
2. **移动分发**：TestFlight 前低成本路径 = **Expo Go + tunnel / EAS，免 App Store 账号**先行拿真人反馈；确定上架时机与首批验证人数（建议 3–5 人）。
3. **节奏**：建议 **beta 先行、据反馈决定是否补内容**，而非先补词再验证（补词依赖未裁决的解锁路径，且验证假设「理解入手」不依赖词量）。

> **拍板记录（2026-12-09 用户裁定）**
> - **1 = [a] 诚实定位 + 精选例词**：对外「词根方法 + 精选 1300 词」，不宣称词库规模；exam-list 可评估不阻塞；[b] 扩充不启动。红线（文案不夸大词量）有效。
> - **2 = 现在上架，至少网页端可用**：PWA prod 已上线（`rootvocab--ohn0icwunc`，线上验证通过）= 网页端已可用；Android APK 已可直装分发；商店上架需开发者账号成本，非前置条件。
> - **3 = 节奏：beta 先不开（用户 2026-12-09 裁定）**——§3.5 暂缓执行，不启动真人 beta；命题、观察点与反馈出口定义原样保留，日后需要时按 §3.5 执行。

### 3.5 M5 阶段定义：真人 beta 验证
- **待验证命题**（来自产品定位）：给碎片化时间背单词的人，**靠词根联想记忆、从理解词义入手而非死记硬背**——这一路径真人是否买账、是否真的「理解了」。
- 观察点：词源拆解 / 助记是否先于拼写产出被用户感知；**蒙对与提示不算通过的严判分**是否被接受；碎片场景（通勤/排队）能否随时暂停幂等续接；rootMemory 联想是否被复述出来。
- 反馈出口：补词（须先过 §2 解锁裁决）/ 调教学文案与判分 / 直接进入分发准备。**不再启动机械波次。**

## 4. M5 终验与手测

```bash
npm run batch:index && npm run typecheck && npm test && npm run validate:data
npx tsx scripts/audit-root-evidence.ts
npx expo export --platform web          # 记录 dist 体积，与前次对比
# 末组 assemble dry-run → git diff 为空（装配确定性）
```
期望：`typecheck exit 0` · 测试 ≥243（实测 250）全绿 · `词根 260 | 词条 1300 | 题目 4160` · `WARNINGS (1829)` · 无 `ERRORS` · no-hit ≤0.8%。

手测清单：
- 首页 260 卡（FlatList 改造后）· debug 页 warning 分类计数与截断
- 随机 5 根：L1 = 21 槽 · L2 含翻译 + 解析 · L3 强化（蒙对/提示判分）
- `/root` 记忆页 · `/word` IPA + 词源引文页
- **257 amber / 3 green**（root 核验状态展示与 root-status 一致）

验收后：更新 `D15-STATUS.md` 四行、标记 **D15 全部完成** → 显式 pathspec 最终提交。

## 5. 红线（全程有效）
- `src/types/schema.ts` diff 为空。
- verified 只增不减。
- 无证据不装配；`--apply` 必带 `--sign`。
- 生成物无墙钟（时间取 pipeline-config / 字面量）。
- 不删、不降任何闸门；不为变绿放宽；数字不达标只报实况不改口径。
- 已落盘组冻结：改早期组必须 `--rebuild-from` 级联；`inputsHash` 陈旧检查保持。
- 子代理产物一律 `ls + git status` 查盘后采信（零落盘 / 幻觉路径 / 传输中断三型死法均已登记，见 STATUS 偏差①⑪⑫）。

## 附：M4 收官事实卡（2026-12-08）
- 提交链（本段）：`e4a9b96`（wave-9 台账 256 根 + 证据 30/30）→ `0b194ed`（group-51/52 起草装配）→ `4052b2a`（STATUS 交接）；前序 `37b6c7a`（wave-8）、`b474c3f`（wave-7）、`1479577`（偏差⑤ 归一化裁决）。
- 波次规模：9 波 / 52 组 / 260 有词根 / 1300 词；wave-9 为残波 6 根（5+1 两组）。
- 波内质控基线：闸门 0/0 ×组 · 比对器 surface+pos+cefr 逐词等值 ×组 · 语义人审逐根 PASS · assemble 幂等 0/0 · 终验三连 exit 0 · schema 零 diff——**M5 各改动沿用同一套验收**。
- 工具全在 `~/rootvocab-tools/`（任务书 w7/w8/w9_draft_brief、比对器 w*_match、语义视图 w*_qc、台账生成器 gen_wave*_ledger、探测器），**勿提交进仓库**。
