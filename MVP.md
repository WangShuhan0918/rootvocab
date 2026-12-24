# 学习闭环 MVP

已 verified 的 20 词条（gen / nat / cog / spect 四根）跑通 `L1 盲测 → L2 语境 → L3 强化` 最小闭环，进入软件使用测试。

## 产品定位（用户 2026-12-07 裁定）

RootVocab 是给**碎片化时间背英文单词的人**，靠词根联想记忆，从理解单词的含义入手，而非死记硬背。

**两道产品裁决（用户 2026-12-09 拍板，brief-M5 §3.4 落实）**：

1. **词量承诺口径 = [a] 诚实定位 + 精选例词**：对外明示「**词根方法 + 精选 1300 词**」（260 根 × 5），**不宣称词库规模**；可评估 exam-list（按考试 / 场景分册）的组织方式，但不作为阻塞项。**红线：任何宣传 / 文案不夸大词量。**[b] 扩充内容不启动——补词依赖解锁路径裁决（换权威词源库 / 逐词人工补证 / 放宽 IPA 触红线），当前不动。
2. **移动分发 = 现在上架，至少网页端可用**：**PWA 已上线 `https://rootvocab.expo.app`（prod 部署 `rootvocab--ohn0icwunc`，2026-12-09 线上验证「260 根 · 1300 词」、零「未编词」、console 零错）**，手机浏览器打开 → 分享 → 添加到主屏幕即当 App 用，「网页端可用」已满足；Android 独立 APK 1.0.0（103MB，`~/Desktop/RootVocab-1.0.0.apk`）可免费直装分发（iOS 不可装）。**iOS App Store / Google Play 商店上架需开发者账号成本**（Apple $99/年、Google Play $25 一次性 + 审核周期）——非「网页端可用」的前置条件，按需追加。
3. **节奏 = beta 先不开（用户 2026-12-09 裁定）**：不启动真人 beta（brief §3.5 暂缓）——待验证命题、观察点与反馈出口定义保留，日后需要时按 §3.5 执行；当前保持网页端可用，其余按需追加（埋点 / APK 图标 / 商店账号评估）。

## 默认裁决（本轮已落实）

| # | 裁决 | 落点 |
| --- | --- | --- |
| 1 | TTS 用系统发音（D13）：词条详情英/美 IPA chip 点按播 en-GB/en-US，不引入音频素材；Space = Enter 提交别名，S 不绑定 | `app/word/[id].tsx`、`expo-speech` |
| 2 | `hasErrors` 基准 = `grade < 1`（非 `!isCorrect`）：蒙对 0.5、提示后 0.5 都触发 L3 | `src/lib/grading.ts` `collapseHasErrors` |
| 3 | 无 cloze 的词：L1 clean 即 `skipped`；组级 0 cloze 整层跳过 | `src/lib/session.ts` `advanceFromL1` |
| 4 | L3 重轮复用同 3 题，`attemptCount` 上限 3，超则 `hard` | `src/lib/session.ts` `advanceFromL3` |
| 5 | 根未核验可见不阻塞：首页/词条/答题/总结四处 amber 徽章 + debug warning + 总结页脚声明 | `RootStatusBadge`、`UNVERIFIED_ROOT_IDS` |
| 6 | `ResponseEvent` schema 不动；level/hint/flags/confusion/attempt 用 `response_events` 扩展列 | `src/lib/storage.ts`、`src/lib/events.ts` |
| 7 | 键盘流 web only，移动端纯触控，功能对等 | `useHotkeys` + 触控按钮一一回退 |
| 8 | Expo 非空目录：临时 scaffold 拷入，手动合并 .gitignore | 工程初始化方式 |
| 9 | 根核验状态唯一事实源 = `data/root-status.ts` 账本（缺省 ai-draft，fail-safe）；三处写死 3 根（运行时 `UNVERIFIED_ROOT_IDS`、首页 `ROOT_ORDER`、CLI 缺镜像）已全部移除或改为派生 | `data/root-status.ts`、`src/lib/data.ts` `isRootVerified`/`UNVERIFIED_ROOT_IDS`、`app/index.tsx`、`scripts/validate-phase0.ts` |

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
| D9 | L2 语境题解析（英文原句+选项→中文翻译+理解）走 app 扩展 `cloze.notes.*`：schema 冻结不加字段；悬空 questionId 死数据 → error；对错都展示，带 ai-draft 声明；解析排在题干语境正下方 | `data/cloze.notes.gen-nat-cog.ts`、`src/lib/data.ts`、`app/quiz/[rootId].tsx` Feedback（`ClozeBlank` + `OptionGrid` 复用） |
| D10 | 每词必有 L2 语境测验：补 cloze-7..15（15 词全覆盖，干扰项异词性）+ 对应解析；`coverage.*.cloze` 硬闸门防回落；`l2GradesByWord` 改按 `state.levelQueue` 收分（D6 同款），旧在途 2 槽 L2 不被新 5 槽错位 | `data/questions.*`、`data/cloze.notes.*`、`src/lib/data.ts`、`src/lib/session.ts`、`scripts/validate-phase0.ts` |
| D11 | 首页每张根卡可直选起始层级（L1 盲测 / L2 语境 / L3 全词强化）：`startLevel` 只在 `createSession` 消费一次，经路由参数透传，**SessionState/SQLite 零字段**；在途恢复永远优先（D6）；起点后正常流转（L2 错→L3）；L2 空题组 / L3 无可强化词 → 防御性降级 L1 | `src/lib/session.ts` `StartLevel`/`parseStartLevel`/`resolveStartLevel`/`createSession` 三分支；`src/hooks/useSession.ts` `startLevelRef`（render 定格）；`app/index.tsx` 层级 chip；`app/quiz/[rootId].tsx`、`app/summary.tsx` 路由参数 |
| D12 | L1 拼写三遍（中译英）：前两遍同词相邻（第一遍看着拆词拼、第二遍盲拼），第三遍等 5 词两遍拼完后**打乱顺序**再来一遍（无脚手架、`?` 仍可用）；仅 L1，判分链路零改动，尾段打乱用 session id 作种子（同 id 可复现）；L3 仍是两遍不变 | `src/lib/session.ts` `l1TailStart`/`seededShuffleTail`（FNV-1a + mulberry32 + Fisher-Yates，只打乱 slice(l1TailStart)）；`app/quiz/[rootId].tsx` QuestionBody kicker/scaffoldBox/hintText + Feedback passLine |
| D13 | 词条详情音标行插英美双发音：schema `ipa.{us,uk}` 已存在（冻结不动），meta 行只留「词性 · CEFR」，其下两枚蓝色 chip「英 /ipa.uk/」「美 /ipa.us/」，点按经 `expo-speech` 系统 TTS 播 `en-GB`/`en-US`（无音频素材、无持久化、无事件、无快捷键）；挂载时 `getAvailableVoicesAsync` 按名称优先级钉最佳可用 voice、排除 macOS 机械音黑名单，避免系统默认挑中 Fred/Ralph 这类音色；us/uk 非空为每词硬闸门（`ipa.*`，运行时 + CLI 双镜像，D10 同款）；仅词条详情页，根卡/root 详情/答题页不加 | `app/word/[id].tsx`（Speech + phonRow chips）、`src/lib/data.ts`、`scripts/validate-phase0.ts`、`tests/data.test.ts` |
| D14 | **根核验账本 + 批次流水线**：核验状态唯一事实源 = `data/root-status.ts` 账本，缺省 ai-draft（fail-safe：不在台账即未核验），gen/nat/cog 祖传豁免 `verified`（lane=`grandfathered-phase0`）、spect 试点 ai-draft；`UNVERIFIED_ROOT_IDS` 由账本 × 冻结 300 根派生（297 = 300 − 3），三处写死 3 根全部移除或改派生；批次流水线按**草稿（AI 语义）→ 机械证据抽取（Wiktionary 词源+IPA）→ 确定性模板出题 → 形状闸门 → 签署**顺序执行，`--sign` 才落 verified；spect 5 词（circumspect/introspection/retrospect/suspect/prospect，全 C1）走完全流程，新增 16 题（5 mcq + 5 spell + 5 cloze + 1 morpheme-match），首页根卡随账本动态扩展；闸门只加不放（`ipa.*`、题 id/词 id 冲突、cloze 同词性候选破坏唯一解均硬拦） | `data/root-status.ts`、`data/drafts/`、`data/words.batch2-spect.ts`、`data/questions.batch2-spect.ts`、`scripts/fetch-etymology.ts`、`scripts/etymology-types.ts`、`scripts/batch-lib.ts`、`scripts/assemble-batch.ts`、`src/lib/data.ts`、`scripts/validate-phase0.ts`、`app/index.tsx` |
| D15 | **L1/L2 → L3 词级耦合**（破组级连坐）：L1 后按**词**路由——某词全部 L1 成绩 = 1 才进 L2（队列按词过滤到其余过关词的 cloze），任一 grade < 1（答错/蒙对 0.5/显式提示 0.5）的词直接进 L3；L2 语境按词收分，错词并入 L3 名单，过关词 clean；L3 = (L1 错 ∪ L2 错)，顺序按词表序，mm 错仍走 D1 首词代表根。**schema.ts 零改动**（advanceFromL1/L2 不再调 nextLevel，L3 分支仍守「先写 drill.passed 再调 nextLevel」）；D6 语义保留（旧在途短队列未覆盖的词维持原状、不误判 L3）；`wrongWords` 进 L1→L2 状态随 SessionState 持久化 + normalize 恢复链已测 | `src/lib/session.ts`、`tests/session.test.ts`（33 测试，5 条裁决验收） |

**方法边界（必须保留）**：联想记忆/能量模型、对比学习、自监督渐进遮蔽、模块化组合的依据来自《科学之路》（LeCun，2019 截面，split0081/0083/0091/0039-0041）。该书**不覆盖**遗忘曲线/间隔重复/记忆巩固——那是 Ebbinghaus/FSRS 一系（认知心理学），本项目 FSRS 仍后置。**L1→L2→L3、重试上限、直起层级（D11）、三遍拼写（D12）均为本项目工程裁决，不得归因于 LeCun。**D12 的「间隔」只是队列内与前两遍拉开距离，**不是时间间隔**。D13 的发音是系统 TTS 朗读，非记忆机制，与 LeCun/FSRS 均无关。**D14 的模板出题是确定性规则生成（同 seed 同输出、可单测），不是记忆机制；B 车道词根核验仍是人的语言学判断，脚本只负责抽取证据（词源/IPA/引文），不代替核验。**

## 已知缺口

- **交付边界（诚实声明，brief-M5 §3.3）**：语义字段（gloss / 例句 / 助记 / CEFR / 词频）无权威源、为 AI 草拟待人核；IPA 为 Wiktionary 页面模板抽取启发式；`verified(word)` = pipeline-verified（机械形状闸门 + 词源引文比对通过，**≠ 逐词人工核验**，更 ≠ 词源权威裁决）；B 车道（词根主干外包核验）尚未执行；本交付覆盖「在编根覆盖率 100%（260 根 × 5 词；M4 锁定率 86.7%）+ 可训练性（L1→L2→L3 + FSRS 复习闭环）」，**不交付语义准确性**。
- **根未核验（D14 账本口径 → 在编 260 条全覆盖）**：D15 M5 退役后账本为 260 条（`verified` 只增不减，当前 verified={gen,nat,cog}、ai-draft=257 = 256 `lane: 'pending-B'` fail-safe + spect `lane: 'B-outsourced'`）。gen/nat/cog 以 `lane: 'grandfathered-phase0'` 祖传豁免 `verified`（Phase 0 时无账本、手选小样本建闸，补登台账非重核），仅作教学骨架。B 车道（外包核验）尚未执行——核验状态以账本与调试页 warning 为准（界面已无根核验徽章）。
- **40 个证据封锁根已退役（D15 M5，用户拍板 A）**：Wiktionary 英语词源 + UK/US 双 IPA 页面覆盖率所限，40 根凑不满 5 个合格词（M4 锁定率 86.7%），自产品面退役出 `ROOTS_SAMPLE`（300→260，在编 100% 可教）；档案原样入 `RETIRED_ROOTS`（批次 + 理由，含 my-shut 4/5 触底、hort 语义死特写），可复活。解锁 / 复活须用户先裁决：换权威词源库 / 逐词人工补证 /（触红线）放宽 IPA 口径。
- **语义字段无权威源**：gloss/CEFR/examples/collocations/mnemonic 为 Claude 按词源草拟，无逐词人核；frequencyRank/difficulty 为估算值（无词频表来源）。模板题（mcq/spell/cloze/morpheme-match）为确定性规则生成、经形状闸门与单测，但内容语义仍待核验。
- **IPA/locale 抽取启发式**：批次流水线的 IPA 从 Wiktionary 模板机械抽取（UK/US 模板优先、a=RP/GA 次之、block 去重兜底），偶发口径偏差需人工抽查；非发音学权威。
- **cloze 覆盖**：已补齐 20/20 词（D10 + D14 批次2，每词 1 道）+ `coverage.*.cloze` 硬闸门；组级 0 cloze 仍整层跳过（无题可用时的兜底）。
- **L2 是过关词的奖励轮（D15 词级耦合）**：L1 某词任一 grade < 1 即跳过 L2 直进 L3；L2 只含 L1 全对词的 cloze，语境答错同样并入 L3。**组级连坐已破**，但判分口径未放宽——蒙对（<800ms 得 0.5）与显式提示（0.5）仍使**该词**失去 L2。L2 未覆盖的旧在途短队列词维持原状（D6），不误判。
- **morpheme-match**：每根仅 1 题；第二轮起 mm 移出 L3（D3），L1 也只考 1 次，错则按 D1 用首词拼写组强化。
- **记忆扩展未核验**：`roots.memory.*`（4 条）、`discrimination.*`（1 条）、`cloze.notes.*`（20 条语境解析）全 ai-draft，UI 带 amber 声明；死数据（confusion 不是任何 mcq 选项、解析 questionId 不是 cloze 题）已由校验器硬阻断。
- **辨析覆盖窄**：当前仅 congenital×innate 1 对；后续按错题频次补条目。
- **词性错选 0 分分支**：真实题库无「同词性但语义错」干扰项，0.25 分分支由单测夹具覆盖。
- **样式**：React Native StyleSheet，未上 NativeWind（与原设计稿偏差，记录备查）。
- **FSRS / Mastered / 导出 / 图谱**：**FSRS 部分经 D22（2026-12-05）裁决提前进入实施**（设计见 `docs/design/daily-review-plan.md`）；导出 / 图谱仍 Phase 4-5 后置。
- **startLevel 不持久化（D11）**：起始层级只经路由参数透传，不落 SessionState/SQLite。「再来一轮」的层级取自 URL 参数；手输 summary 链接无参回退 L1。恢复的在途会话若 URL 层级与原点不同，以 URL 为准显示，但会话本身按 D6 不变——不得用 `assessment.level` 反推起始层级（L1 流入 L3 会被误判）。
- **打乱是队列内间隔，非时间间隔（D12）**：第三遍与前两遍在队列中拉开距离，但同一轮内完成，不构成 Ebbinghaus/FSRS 意义上的间隔重复。
- **系统 TTS 音色与静音（D13）**：英/美发音由设备系统 TTS 产出，音色/口音保真度依设备而异（iOS/Android 系统英语包），非真人录音；页面挂载时按 `VOICE_NAME_PRIORITY`（Google/Microsoft/Alex/Samantha…）钉最佳可用 voice、并排除 macOS 玩具/机械音黑名单，但可用 voice 集合仍取决于设备——本机未装 Alex 时美音会落到 Samantha（女声），想要美音男声须在 macOS「系统设置 → 辅助功能 → 朗读内容 → 系统嗓音 → 管理嗓音」安装 Alex；iOS 静音键开启时可能无声；无离线音源保证。若后续需真人发音，走音频素材目录（届时须重开「不做音频素材」裁决）。**D29 起移动端 web 不再依赖 TTS**：手机 UA 走真实音频流外放通道（见上 D29 条），静音键/蓝牙路由不再影响出声；桌面 web 与原生端仍走钉选音色 TTS。
- **web 部署**：dev server 已配 COOP/COEP；静态部署需自行加同名响应头，否则 wa-sqlite worker 不可用（本地 SQLite 回退）。
- **iOS 模拟器**：本机未装完整 Xcode，仅验证 web；iPhone 用 Expo Go 实测。
- **证据交集机械代理（D15 M3）**：`verification.quote ∩ root 词素 {form,lemma}` 归一化求交（`scripts/evidence-audit.ts`），70 试点卡命中 **70/70，no-hit 率 0.0%**（报告：`data/cache/root-evidence-audit.md`）；warning 级、**不升 error**（日后单独决策）。该代理只证明词根表层形出现在词源引文里，**不区分同形异义义项**（noc-*、ment-* 等交集无语义判别力）；lemma 侧为粗词干 + e/i 交替召回，希腊字母原形不参与。**M4 wave-1 实测：220 卡命中 214 / no-hit 6（2.7%，该代理首现真实告警）**——phenomenon/nomothetic（希腊转写不可达）、oracle/oration/orator（`or` 形<3、`ōrāre` 词干 `orar` 与 `oraculum/orationem` 形态不交）、pending（音变），全部 warning 进人工队列，无一误伤 M2 试点 70 卡。warning 总量 **312**（96 基线 + 30 根 + 30 记忆 + 150 解析 + 6 证据交集）。

## 30 秒上手

### Web（键盘流）

```bash
npm install
npm run validate:data   # 数据闸门
npm test                # 250 个单测
npx expo start --web
```

打开 `http://localhost:8081`：根卡清单由核验账本 × 在编 260 根动态派生（260 张卡全部可训；核验状态见调试页 warning），随词条落库自动扩展；每张根卡先选「起始层级」（L1 盲测 / L2 语境 / L3 全词，缺省 L1），再点「开始训练」。快捷键：`1-4` 选择 · `Enter/空格` 提交 · `?` 提示 · `Esc` 退出。

### iPhone（触控）

```bash
npx expo start
```

手机装 Expo Go，扫二维码。移动端无键盘快捷键，所有操作均可点按完成（选择题点选 + 提交按钮，拼写用软键盘 + 提交）。词条详情页音标下方有「英」「美」两枚 chip，点按播对应口音发音。

### 查看埋点

首页底部「调试 · 事件表 / 闸门报告」，或答完一轮后进 `app/debug.tsx`：最近 50 条事件含 grade / 延迟 / flags / 混淆词 / 提示 / 轮次。第三轮起 flags 追加三遍拼写轨迹：`scaffold`/`blind` + `pass1`/`pass2`/`pass3`（L3 仍是两遍；mode 列由 phase 自动判定，是直起会话 mode/level 的唯一权威口径）。

## 验收清单（PLAN §6）

- [x] **Phase 1**：查词根（首页根卡）→ 看拆解（词条详情三色词素 chips + 串讲）→ 做一轮四选一 + 拼写（L1）+ 填空（L2，答后给中文句意与理解解析）→ `response_events` 有记录。
  - 范围收窄：当前 4 根 / 20 词（PLAN 原口径 50 根；gen/nat/cog 祖传豁免 + spect 试点），以本批次已 verified 数据为准。
- [x] **Phase 2**：错题自动触发 3 题强化组（mcq + spell×2，按错词靶向，mm 不进 L3）；L3 拼写两遍（第一遍拆词 scaffold、第二遍盲拼）；全键盘可完成整轮练习（Web）。
- [x] **直起层级（D11）**：首页每卡三档 chip 可选 L1/L2/L3 起点；L2 直起 5 槽语境全对 summary 全 clean；L3 直起 5 词×3 题强化全过 summary 全强化通过；在途会话「继续」忽略所选层级、「重新开始」/「再来一轮」尊重它。
- [x] **拼写第三遍（D12）**：L1 进度 21 槽，前两遍同词相邻，尾 5 槽为打乱盲拼（kicker「第三遍 · 打乱盲拼」、无脚手架、`?` 可用）；第三遍答错照样进 L3。
- [x] **英美发音（D13）**：词条详情音标行为「英 /ipa.uk/」「美 /ipa.us/」双 chip；点「英」播 en-GB、点「美」播 en-US（Web 与 iPhone Expo Go 均有声，连点不叠音）；坏数据（ipa 为空）被 `ipa.*` 闸门拦死。
- [x] **根核验账本 + 批次流水线（D14）**：首页 4 张根卡随账本动态派生，spect 卡带 amber 徽章；spect 训练流（L1 mcq 池来自 20 词、L2 cloze、拼写、morpheme-match）可跑，无辨析不渲染混淆框；`/root/spect` 记忆（3 义项）、`/word/circumspect` 词源/IPA/串讲可读；CLI 与运行时闸门同构：0 error / 26 warning（1 root.spect + 4 记忆 + 1 辨析 + 20 解析，全 ai-draft 类）；`UNVERIFIED_ROOT_IDS` = 297，三处写死 3 根已移除。
- [x] **词级耦合（D15）**：L1 一词错 → L2 队列按词过滤为其余过关词的 cloze，错词留 L3；L2 语境错词并入 L3 名单、过关词 clean；L1 错 ∪ L2 错按词表序强化；schema.ts 零改动，33 session 测试（含 5 条裁决验收）全绿，旧在途短队列（D6）不误判。
- [x] **已学习/未学习分区（D16，用户 2026-12-03 指定）**：根的整轮训练到达总结页即登记已学习（`meta.completed_roots` = { rootId: 最近完成时间 }，挂在 `saveSessionTx` 唯一收口；abort 改 status 不带 summary 态，天然不计，再次完成覆盖时间戳）；首页两段分类列出 —— 未学习在前（保持 root.order 原序）· 已学习沉底（按完成时间升序，**最近完成的排最底**），已学习卡带绿色徽章与 M/D 完成日期；**最上方三枚分类选择键「全部 / 未学习 / 已学习」（带实时计数、选中即过滤、空态给引导文案）**；`useFocusEffect` 聚焦即重分区，完成返回首页无需手动刷新；分区为纯函数 `src/lib/progress.ts`（6 条单测，含忽略幽灵完成记录/空时间/稳定排序边界），schema.ts 零改动，173 tests + typecheck 绿。
- [x] **盲测未过词的语境补练（D18，用户 2026-12-03 指定）**：L1 盲测未过的词在完成 L3 强化后必须补一轮 L2 语境——`advanceFromL1` 把 L1 错词写入新可选字段 `SessionState.pendingContextWordIds`，L3 队列收口时按词表序取这些词的 cloze 重入 `phase='l2'`（`assessment.level=2` → 事件记 `mode='context'`），补练队列一建成即清空 pending（exactly-once，断点恢复不会二次触发），`normalizeSessionState` 对旧会话缺失/畸形一律默认 `[]`；
  补练**单轮**：队尾直接 summary，cloze 答错也不回 L3（错分仍进 response_events，下次会话接手），无 cloze 的词跳过、全跳过则正常结束；正常 L2 仍只含 L1 过关词、L2 错词并入 L3（D15 不变），L2/L3 直起 pending 恒空、行为不变；`schema.ts` 零改动，`tests/session.test.ts` 新增 6 条 D18 用例（L3→补练→summary / 全对无补练 / 单轮不回 L3 / 直起无补练 / 在途 round-trip / 无 cloze 跳过）+ normalize 默认值，`tests/spellPass.test.ts` hard 收口同步补练断言。**（2026-12-05 D20 修订：「补练答错不回 L3」废止，改为回 L3 强化，见下 D20）**
- [x] **同根词条导航（D19，用户 2026-12-03 指定）**：词条学习页 `app/word/[id].tsx` 在词性/CEFR 元信息下方新增「本根词条 · <rootId>（5）」导航块，数据源为 `bundle.wordsByRoot`（完整同根词条，非卡上 cognates 数组），多根词条按 `card.rootIds` 每根一块；当前词条为高亮不可点 chip「surface（当前）」，其余 4 词为可点 chip，点击直达 `/word/<id>` 该词学习页；`Link asChild` 子组件用 `StyleSheet.flatten` 扁平样式（与既有同根词区约定一致，规避 expo-router Slot 数组样式报错）。Chrome DevTools Web 实测 orth 四词互跳、current 高亮与 href 集合正确、控制台零 warning/error（Stack 后台屏 DOM 残留属正常栈行为，可见实例唯一）；UI 无自动化测试，验收为人工+DevTools 实测。`schema.ts` 零改动，187 tests + typecheck 绿。
- [x] **补练语境答错回 L3（D20，用户 2026-12-05 指定「需要补」）**：用户裁定「L2 阶段没做对要进行 L3 强化」，覆盖 D18「补练单轮答错不回 L3」——`advanceFromL2` 在 `remedialL2` 相改为按**本轮补练队列**裁决（`l2GradesByWord` 依已持久化 `levelQueue` 收分，不按 `group.l2Queue` 重索引，沿用 D6 口径）：答错词置 `wordStatuses='pending'` 并经 `startDrill` 回 L3；答对词维持原状态（`drilled`/`hard` 不降级为 `clean`）；队列未覆盖词不动；**不从历史 `wrongWords` 重算**（那些词的 L1/L2 失败已在前序 L3 消化）。防循环：补练队列建成时 `pendingContextWordIds` 已清空（exactly-once）且本分支不回填 → 补练后 L3 收口时 `finishOrEnterRemedialL2` 见空即 summary，L2↔L3 不会无限循环；`schema.ts` 零改动（无新字段，`remedialL2` 既有）。`tests/session.test.ts` 两条原「不回 L3」用例改写为「回 L3 + 不二次补练」，`tests/spellPass.test.ts` hard 收口断言同步为「补练错→L3 连错→attemptCount 4→hard→summary」；typecheck + 187 tests 绿。
- [x] **每日复习计划设计裁决（D22，用户 2026-12-05 指定「设计每日复习 part」）**：设计文档 `docs/design/daily-review-plan.md` + 程序化遗忘曲线图 `docs/design/figures/forgetting-curves.png`（matplotlib 非生图，QA：0 缺字形 / 画布非空）。归因边界：遗忘曲线与间隔重复全归 Ebbinghaus(1885)→SuperMemo(Woźniak，1985+ 发明间隔重复)→FSRS；《科学之路》(LeCun) 仅贡献 cloze=自监督遮词（第九章 §7 原文「隐藏输入的一部分，训练从可见部分预测被隐藏部分」）与「调度参数须从数据学出」（核心原则 1：学习=最小化成本函数）；科普文案按史实纠偏（艾翁本人拟合为对数式 b=100k/((log t)^c+k) 而非纯指数、间隔重复非艾翁发明）。**七项裁决**：①归因方案照此执行 ②固定配额制、默认标准档**新词 15 / 复习 100**（安全阀：到期取满 M 即停顺延且 due 不改、有积压次日新词=0、连续 7 天积压提示「调大 M / r 降至 0.85 / 维持」三选一）③`r` 默认 0.9，设置 0.85/0.9/0.95 ④评分映射 **Again + 当日 relearn(10 min)**——首次答错=Again、补对=Good、提示后对=Hard、一次过=Good、极快(<1.5s)/自评太简单=Easy、跳过不写，作废 DESIGN §5 旧 0-1 折算（Again 强制分钟级重考刚忘的词，旧折算会误判为「几乎没忘」） ⑤**FSRS-6**（19 权重，≥1000 次有效评分后 `optimize()`，此后每 +500 可再拟合） ⑥题型 **cloze 主测 + 条件辅测**（有 ConfusionPair 加辨析 MCQ、lapses≥1 加拼写；三档渐进遮蔽：词根提示→词性→裸句） ⑦首页 part 全量：配额计数卡 + 7 日 forecast 负载柱 + 日结保持率 + **`R(t)` 衰减条动画**。红线自检：FSRS 仍唯一调度器（配额只决定呈现时机，间隔一律由 FSRS 按实际流逝天数计算，顺延卡 `R` 自然走低、评分自动趋严）、Mastered 仍纯派生、`schema.ts` 零改动（`ReviewCard` 类型已存在，新增仅 SQLite 表 `review_cards` 与 settings 键）。实施按设计文档 §4 分期 **3a 调度内核 → 3b 复习会话 → 3c 可视化与调优**，落地后本条补验收证据。**3a 已落地（同批提交）**：`ts-fsrs@^6.0.1`；DDL 迁移抽至 `src/lib/storage-schema.ts`（`review_cards` 12 列 + `idx_review_cards_due`，`CREATE TABLE IF NOT EXISTS` 在线升级；expo-sqlite 不可在 node import，故 DDL 独立成无 native 依赖模块供测试）；`src/lib/fsrs.ts`（`DefaultScheduler<'FSRS-6'>` 惰性单例，`cardId=wordId` 保证确定性；seed/applyRating/retrievability/card↔row 映射；`seedRatingForWordStatus` clean→Good、drilled→Again、hard 不播 + `mapResponseToRating` 错→Again、提示后对→Hard、<1.5s/自评→Easy）；`src/lib/review-plan.ts` 纯函数核（配额 15/100、超期最久优先→root.order→组内 FNV-1a 日期洗牌、积压→新词 0、预计时长与「余 N 词」展示）+ `src/lib/review.ts` 存储胶水；`storage.ts` 在 `saveSessionTx` 完成分支**同事务播种**（seed-if-absent 幂等、时间源=`finishedAt` 无墙钟）与 review_cards CRUD/清库；首页「今日复习」状态卡 + summary footer 方法边界更新。**验收**：typecheck exit 0 · **212/212 测试**（新增 `tests/fsrs.test.ts` 11 / `tests/review-plan.test.ts` 10 / `tests/storage-schema.test.ts` 4）· validate 绿 · **Chrome DevTools Web E2E 实测**（重启 Metro CI 模式保真）——首页卡片 `复习 0/100 · 新词 15/15 · 预计 23 分钟 · 余 820`；直起 L2 完成 orth 根（orthodox 首答错 → 其余 4 词 clean → L3 靶向强化 orthodox 三题全过 → 总结 `4 已掌握 · 1 强化通过`）→ 返回首页 `余 815 · 已学习 1 · orth 已学习 12/5`（completed_roots 与 5 张卡同事务提交成功即播种成功）· 控制台零 error/warn。**+10 min 复验（09:06 UTC 重载首页）**：`复习 1/100`——orthodox 的 Again 播种卡（due = finishedAt+10min）如期到期并进入计划队列，**播种→到期→计划→首页 全链路闭环**。**3c 已落地（本提交）**：①**r 三档设置**（`app/settings.tsx`，首页卡片头「设置」入口）——0.85/0.9/0.95 chips 落 meta `desired_retention`；`fsrs.getScheduler(config)` 配置比对自动重建（只影响此后新算间隔、不改已有 due）；`storage.getSettings/setDesiredRetention/setOptimizedWeights/readFsrsConfigTx`（缺损回落默认）+ 学习流播种携带配置。②**7 日 forecast 负载柱**——`review-plan.buildForecast` 纯函数（超期归首桶 / 7 天外不计 / 非法 due 跳过）并入 `DailyReviewPlan.forecast`，首页柱状渲染。③**R(t) 衰减条动画**——`RetrievabilityBar`（RN Animated，width 不走 native driver）：答题前峰值 100%→当前 R 衰减 + caption；答对反馈当前 R→100% 绿色回升 / 答错停低谷红色；纯教学可视化，不写 FSRS 状态。④**自学习闭环**——`optimize.ts`（门槛 1000、有效评分=非辅测、序列/导出/解析纯函数）+ `scripts/optimize-fsrs.ts` Node CLI（binding 直构滑动前缀 item、全 0-deltaT 在 JS 侧拦死防原生 panic、computeParameters 出 21 权重 + FSRSBinding.evaluate 官方默认 vs 个人对比）；设置页进度 N/1000 + 导出 JSON（web 下载 / 原生展示兜底）+ 导入校验 + 恢复默认。**裁决修正**：`mapResponseToRating` 增 `isCorrect` 维度并重排判定序（`!isCorrect`→Again、`hintUsed`→Hard、`grade<1`→蒙对 Again），修复「提示后对因 capForHint 压 0.5 被误判 Again」（review 无提示故 3b 行为不变）。**顺带修复**：quiz Feedback「该词将进入 L3」→ 点名实际 drill 词 + 限定 `queueIndex===0` 过渡反馈，消除「答对词被告知进 L3」「drill 中仍称将进入」两类误导（Fast Refresh 后 drill 反馈实测该提示消失）。**发现并修复集成 bug**：currentR 效应在离开 main 相时被置 null → 回升条无基准 → `main-fb` 相 early-return 保留答题前 R。**3c 验收**：tsc 0 · **235/235 测试**（+14 over 3a）· validate 绿 · **Chrome DevTools E2E**——首页实测 `设置按钮 · forecast 柱（今日 4 张晚些到期 → 复核归 0）· 近 7 日答对率 89%（46→54→57 次，与各波作答数逐笔自洽）`；**CLI E2E** 合成 1200 事件 → 1000 items → 21 权重 + LogLoss 0.4979→0.4456（优化前后对比可查）；**R(t) 条 E2E**：nov 根 Again 播种（07:11:28Z，due+10min）→ /review `词根提示 nov · 距上次复习 12 分钟 · 回忆概率 99%`（与短 S 功率曲线自洽）→ 答对 `本次回忆成功 → 记忆强度回到峰值` → 辨析辅测 `你曾把它误答为 innovative` → 收口 `复习完成 · 答对 1 · 辅测 1 通过` → 首页 `复习 1/100 → 0/100`（Good 毕业、due 前移）；控制台零错。**设置屏 E2E 补测**：三档 chips 切换（消息确认）→ reload 后 `宽松 chip bg=#EFF6FF` 选中态持久（meta 落库）→ 切回标准 0.9；导入校验（贴 19 条被 `当前 19` 拦截 → 21 条成功 → `权重来源：个性化（21 条）` → 恢复默认回 `官方默认`）；导出 → `已下载复习日志（57 条事件）` + `~/Downloads/rootvocab-review-log-2026-12-06.json` 落盘且契约（version/model/events/stats，54 评分/13 词/41 项）校验通过。**3b 已落地（本提交）**：新增 `app/review.tsx`（/review 复习会话屏——读日计划到期队列（取前 M）+ review_cards + 聚合混淆对 → `buildReviewVisit` 装配：每词 1 cloze 主测（按 reps 三档渐进遮蔽：reps≤1 词根提示+词性 → reps=2 只给词性 → reps≥3 裸句）+ 0–1 辅测（lapses≥1 → 拼写；否则有混淆对 → 辨析 MCQ 并点名误答对象）；主测作答经 `mapResponseToRating` 对该词**恰好一次** `applyRating` + 落 `review_cards`，辅测作答仅写 `response_events`（flags=review-aux，**不参与排期**——防「拼写弱→Again→重测仍拼错」死循环）；`recordReviewResponse`（events.ts，mode='review' 已由 schema 预埋、EventMode 同步扩展，**schema 零改动**；无 sessions 行，进度=到期状态，中途退出再进天然幂等续接）；`getConfusionPairs`（storage.ts，从 response_events 的 confusion_word_id 聚合）；`review-session.ts` 纯函数核（三档遮蔽与辅测触发，**9 条单测**）；`ClozeBlank` 增可选 `showPosHint`（默认 true，学习流不变）；首页卡片接入「开始复习（N 词）」按钮；useHotkeys 数字/回车流 + SpellInput 复用 + latchRef 同步防重。**3b 验收**：tsc 0 · **221/221 测试**（+9）· validate 绿 · **Chrome DevTools Web E2E 实测**——首页 `复习 1/100` + 开始按钮 → /review（配额 1/100、进度 1/1、**一档遮蔽词根提示 orth·直·正** + 词性 + 四选项）→ 键盘流答对主测（1 分·正确·句意，**继续（做辅测）**）→ **辨析辅测**（banner「你曾把它误答为 orthographic、rescind」——混淆对聚合真实生效；答对 1 分）→ 收口（复习完成 · 答对 1 · 辅测 1 次通过）→ 返回首页 **`复习 0/100`**（Good 毕业、due 前移出队列），控制台零 error/warn。
- [x] **学习计划（D23，用户 2026-12-11 指定「选择每天学习的单词数量 + 第二天先复习」）**：设计文档 `docs/design/study-plan.md`（D23 修订对照入 `daily-review-plan.md` §6）。**① 配额可配**——`/plan` 学习计划页 6 档预设（5/10/15/20/25/30，均为 5 的倍数对齐「每根 5 词」），写 `meta.daily_new_cap`（缺省 15，D22 标准档不变）；`AppSettings.dailyNewCap` + `setDailyNewCap` 双闸（`isValidDailyNewCap`）。**② 每日用量**——`meta.daily_new_usage={date,words}`，仅**根首次完成**在 `recordRootCompletedTx` 内与完成登记**同事务**累加（重学已完成根是巩固复习不占配额），日期键滚动读取自动归零。**③ 次日首复习**——`LEARNING_STEPS ['10m']→['10m','1d']`（实测 Good→Review +1d / Hard→725min / Easy→8d；**Again→10min 与 relearningSteps 逐字不变**，D22 裁决 ④ 保留）+ 新增 `isDueForPlan`：Review 态按**本地自然日**呈现（Anki 收集日同构），Learning/Relearning 仍走 `fsrs.isDue` 时间戳 → 头天晚上学的词第二天一早在队列里。**④ 闸门**——`StudyGate`（`buildStudyGate` 单点：queueCount>0→`reviews`，否则 newCap≤0→`quota`）；`useSession` 新建未完成根会话前 `checkStudyGate()`（**在途恢复 D6 与已完成根复练不受锁**），被锁不建会话、不动进度；首页「重新开始」改传 `restart=1` 路由参数，闸门先于 `finishActiveSessions` → 被锁不毁在途进度。**UI**：首页状态卡更名「学习计划」（计划/设置双入口，主按钮随闸门单按钮切换 复习→学新词，根卡 amber「先复习」/ green「今日已满」）、quiz 拦截屏（深链/根详情兜底，所有入口一个闸门）、复习收口页实时 `checkStudyGate()` 给 学新词/继续复习/已完成 后续动作。红线自检：FSRS 仍唯一调度器（学习步是 ts-fsrs 合法配置，间隔只由 `applyRating` 按实际流逝计算，`isDueForPlan`/`StudyGate` 只决定呈现与入口）、`schema.ts` 零改动、无新增 SQLite 表/列（全走 meta）、`now` 注入无墙钟。**验收**：tsc 0 · **262/262 测试**（`fsrs.test.ts` +3 D23 用例、`review-plan.test.ts` +13 配额/自然日/用量/闸门用例）· `validate:data` OK 1300 词不变 · **Chrome DevTools Web E2E 实测**（390×844）——计划页 6 档切换即持久（`每日新词已设为 20 个`，派生值 4 根/30min/65 天联动）；经 Metro 模块表注入 1 张到期卡 → 首页 `复习 1/100 · 新词 20/20 · 余 1299`、`开始复习（1 词）`、全部根卡 amber `先复习（1 词）`；直开 `/quiz/nat` 被拦截屏拦下（文案与首页计数一致）→ 去复习答对收口 → 收口页出现 `学新词（20 词）` → 直达 `/quiz/gen?level=1` 正常开考（**先复习→再学新 全链路闭环**）；测试数据已清理（0 卡 / 用量 0 / 配额回 15）。**遗留待裁决**：复习上限 M 可配须与「每日复习预算」一起做（否则 M 只是单次入队上限会误导）；连续 7 天积压调参三选一 UI 依赖前者。
- [x] **学习计划整页升为首页（D23 修订，用户 2026-12-12 指定「把这个界面设置为登陆的显示界面」）**：上条的 `/plan` 学习计划页**整页升为首页 tab（`/` = 应用入口/落地页第一屏）**；全量根卡库（分区/筛选/层级选择/继续重开）从首页平移到**词库 tab**，并收编原 /roots 简表的搜索框——首页管「今天做什么」、词库管「浏览与挑根训练」，消除「首页根列表 vs 词库简表」的重复陈列；`TodayReviewPanel` 退役，其「近 7 日答对率」迁入计划页「进度」卡；`/plan` 保留为同款全屏视图（带返回链）供设置页跳转与旧链接/收藏直达。组件本体抽至 `src/components/StudyPlanScreen.tsx`，以 `standalone` 区分两处语境（首页不渲染自指的「返回首页」链、footer 改「浏览词库 / 调度设置」；`/plan` 保留原版返回链）。**首屏纪律**：settings（配额）与 plan（流程闸门）到齐前不出内容（`正在准备学习计划…`），否则配额卡会先闪缺省 15 再跳真实档位——原首页状态卡是 plan 到齐才挂载无此问题，登陆页延续该纪律；reload 失败改走「内容 + 错误卡」不卡死。红线自检：`StudyGate`/`isDueForPlan`/meta 键/学习步全部沿用，**闸门逻辑、数据模型、FSRS 红线零改动**，`schema.ts` 未动，无新增 SQLite 表/列。**验收**：tsc 0 · **262/262 测试绿**（逻辑零改动，无新增用例）· `validate:data` OK 1300 词 · **Chrome DevTools Web E2E 实测**（390×844，重写路由后重启 Metro 保真）——打开 `/` 直接是学习计划页（配额 6 档 + 今日流程 + 7 日预测 + 进度 + 规则 + 底部 4 tab，无自指返回链）；选 25 即持久且派生值联动（5 根/38min/52 天/学新词（25 词））、reload 后仍 25；词库 tab = 260 根 · 1300 词 · 4160 题 + 搜索框 + 全部/未学习/已学习分类 + 全量根卡（记忆钩子/词条列表/直起层级/动作），搜 `iungo` 命中 1 根 jung；经 Metro 模块表（storage = 998）注入 1 张到期卡后首页 ① 待完成「开始复习（1 词）」→ ② 待解锁「完成上方复习后解锁 25 个新词」、词库全部未完成根卡 amber「先复习（1 词）」、直开 `/quiz/nat` 拦截屏「今天先复习，再学新词 / 还有 1 词到期待复习（本次可复习 1 词）」——**三处闸门同源**；从首页进 /review 答对收口 → 收口页「学新词（25 词）」→ 直达 `/quiz/gen?level=1` 正常开考（**先复习→再学新 全链路闭环**）；返回首页后 ① 已完成 ✓、② 可开始，进度卡出现「近 7 日答对率 100%（1 次作答）」（答对率迁入验证）；`/plan` 独立视图带「← 返回首页」与 footer「返回首页」、无 tab 栏，内容与首页同源；控制台全程零 error/warn。**测试数据已清理**：0 卡 / 用量 0 / 配额回 15 / r 0.9 / 无在途会话 / 0 已完成根。
- [x] **今日新词总览页 `/new-words`（用户 2026-12-12「把每天要学的词根和单词在点击『开始学新词』之后整体展示，不要直接进入 L1 界面」）**：新增 `app/new-words.tsx`——首页计划页 ②「开始学新词」与复习收口页「学新词」不再直接 push 首根 L1，改先进本页把今天要学的**词根 + 单词整体展示**，再由「开始学习（首根 起）」进 `/quiz/[root]?level=1`（在途会话按 D6 恢复）。批次 = `review-plan.groupNewWordsByRoot(plan.newWords)` 纯函数按根聚合（保持 root.order 根序与组内词序；配额与用量都是 5 的倍数 → 恒为整根、每根 5 词，**+3 条单测**）。页面：批次摘要（N 个新词 · M 个词根 · 约 X 分钟 · 从首根开始；`newUsedToday>0` 追加「今天已学 X 词 · 还剩 Y 词」）+ 逐根卡片（序号 / 词根 / 核心意象 / 词源 / 5 词条 surface+词性,中文释义 / L1→L2→L3 提示）+ 返回首页·浏览词库·调度设置出口；闸门锁（深链/竞态）给「去复习 / 明天继续」状态与出口，口径与 quiz 拦截屏同源，不展示批次；首屏纪律 plan 到齐前显示「正在整理今日新词…」不闪 0 词，reload 失败给错误卡与返回链不卡死。红线：不写 `review_cards`、不触发 `applyRating`，批次是 `plan.newWords` 纯派生，FSRS 仍是唯一调度器，`schema.ts` 零改动。**验收**：tsc 0 · **265/265 测试**（`review-plan.test.ts` +3 批次分组用例）· `validate:data` OK · **Chrome DevTools Web E2E 实测**（390×844）——配额 30 时首页点「开始学新词（30 词）」进 `/new-words`：摘要 `30 个新词 · 6 个词根 · 约 45 分钟 · 从 gen 开始`，gen/nat/orth/cog/noc-know/noc-harm 六张根卡各列 5 词条（surface + 词性 + 中文释义）与 L1→L2→L3 提示，底部「开始学习（gen 起）」+ 三个出口；点开始学习 → `/quiz/gen?level=1` 正常进 L1（在途按 D6 恢复、显示「已恢复上次进度」）——**先看批次 → 再进答题**的节奏成立；控制台零 error/warn；E2E 期间对用户本地库只读（0 卡 / 用量 0 / 0 评分事件）。
- [x] **新词流改道词库学习界面 + 盲测音标读音 + 移动端朗读外放（D29，2026-12-24 用户三连提）**：①「开始学新词 → 总览 → 开始学习」不再直进 L1 盲测——`/new-words` 主按钮改「进入 {首根} 学习界面」push `/root/[首根]`（词库根屏：含义束/记忆钩子/本组词条，词条行点进 `/word/[id]`），是否答题由用户在根屏点「开始训练」决定（该处仍走 `/quiz/[rootId]`，闸门/D6 口径不变）；②L1 盲测题干每个单词后加**音标 + 读音**：meaning-mcq 与 spell 题干下渲染共享组件 `src/components/PhoneticChips.tsx`（「英 /ipa.uk/ 🔊」「美 /ipa.us/ 🔊」两 chip，点按按口音朗读，数据源 `WordCard.ipa`，缺卡不渲染）；③移动端 web（iPhone PWA 形态）朗读从 speechSynthesis 改走**真实音频流外放**——`src/lib/read-aloud.ts`（纯函数：CORS 代理端点 tts-api.netlify.app 优先、Google translate_tts 直连次之、190 字符上限守卫）+ `src/lib/speech.ts`（`playReadAloud`：fetch→blob→媒体元素播放，与 iOS 静音键/音频路由无关；全失败回退系统 TTS；桌面 web/原生维持钉选音色 TTS 零变化；顺带修 voices 列表永不返回导致 await 挂起（800ms 上限）与旧请求盖新请求（序号只认最新）两个 web TTS 老问题）。红线：`schema.ts` 零改动、不写 `review_cards`、不触发 `applyRating`、FSRS 唯一调度器不变。**验收**：tsc 0 · **318/318 测试**（新增 `tests/speech.test.ts` 7 条：端点 URL 组装/UA 判定/长度上限覆盖 136 字符最长例句）· `validate:data` OK 1300 词不变 · **Chrome DevTools Web E2E 实测**（390×844 + iPhone UA）——首页「开始学新词（15 词）」→ `/new-words` → 「进入 gen 学习界面」→ `/root/gen`（含义束/记忆钩子/本组词条渲染完整，**不再直进 L1**）→ 根屏「开始 gen 组训练」→ `/quiz/gen` L1 mcq 题干 `congenital` 下挂「英 /kənˈdʒen.ɪ.təl/」「美 /kənˈdʒen.ə.t̬əl/」双 chip；键盘流驱动 21 题 L1（含三遍拼写）→ 拼写题同样带 chip → L3 靶向强化 → L2 语境；iPhone UA 下点「朗读例句」（L2 反馈区）与发音 chip：`speechSynthesis.speak` 调用 **0 次**、网络出现 `tts-api.netlify.app/?text=Doctors traced...&lang=en` 200 + blob 音频 206 在播（外放通道接管）；桌面 UA 同页点 chip：`speak` 调用 1 次、无任何音频请求（桌面 TTS 零回归）；全流程控制台零 error（仅既有 useNativeDriver web 降级 warn）；E2E 后调试屏清空本浏览器测试数据。
- [x] **复习主测改新句 + 看中文选英文环节（用户 2026-12-12「复习阶段不要做原来 L2 的题目，要出新题进行复习考核 + 加一个给中文选英文的环节」）**：复习主测不再复用 L2 的 bank cloze——`review-session.deriveNewCloze` 由词卡 `examples[0].en` 挖空目标词派生**新句**（与 L2 原 cloze 不同源；36/1300 词例子不含词形，回退 bank cloze；`blankSurfaceInSentence` 词边界 + 大小写不敏感）；主测反馈的「句意/理解」用例句译文 + 词素串讲兜底（派生题无 clozeNote）。**新增「看中文选英文」环节**：`deriveZh2e`（stem=gloss、options=英文表面；干扰项 = bank cloze 选项取 3；目标落位 FNV-1a 稳定偏移，避免「总在第一位」可猜；按 meaning-mcq 形状判分）——每词主测之后**始终出现**，仅练习。排期纪律不变：仅主测驱动 `applyRating`（一次性）；zh2e 与辅测只写事件（`recordReviewResponse` 增 `extraFlags`，zh2e 带 `review-zh2e` 标记：排除在评分统计之外、进入混淆分析）。阶段机新增 `zh2e` / `zh2e-fb`（主测 → 主测反馈 → 看中文选英文 → zh2e 反馈 → 辅测（可选）→ 收口）；收口页新增「看中文选英文 N 次 · 通过 M」统计；数字/Enter 快捷键同步接入。红线：`schema.ts` 零改动（zh2e 沿用意义题形状与既有事件表）。**验收**：tsc 0 · **275/275 测试**（`review-session.test.ts` 重写夹具 + 新增 `blankSurfaceInSentence` / `deriveNewCloze` / `deriveZh2e` 用例）· `validate:data` OK · **Chrome DevTools Web E2E 实测**（390×844）——注入 1 张到期卡（nascent）→ `/review` 主测句显示 `Venture capital flooded the ____ biotech sector last year.`（词卡 examples 派生新句；bank 原句 `Policymakers are still struggling…` 未出现）→ 答对 → 收口显示「句意 去年风投大量涌入新兴的生物技术领域。」→「继续（看中文选英文）」→ 环节显示 `新兴的，刚出现的` + 4 个英文选项（nascent 落在第 2 位，非固定首位）→ 答对 → 完成本词 → 收口页「已复习 1 词 · 答对 2 · 答错 0」+「看中文选英文（练习，不影响排期）1 次 · 通过 1」→ 事件表核验：zh2e 事件 `type=meaning-mcq` + `flags=[review-zh2e, review-aux]`、主测事件 `flags=[review-main]`；卡 reps 1→2（排期推进）。控制台零 error/warn。**测试数据已清理**（1 卡 / 3 事件；在途 gen 会话未动）。
- [x] **内容收官（D15 里程碑 · M4 九波 → M5，2026-12-08/09）**：M4 九波 / 52 组收官——260 有词根 / 1300 词 / 4160 题落盘（meaning-mcq 1300 · spell 1300 · cloze 1300 · morpheme-match 260），证据可用率 86.7%（40 根证据封锁，约 500 次逐根探测）；波内质控基线全过（证据前审 30/30 · 比对器 30/30 · 语义人审 6/6 · assemble 幂等 0/0 · 终验三连 exit 0 · schema.ts 零改动）；`brief-M5.md` 按 1300 实况定稿（旧「1500 词 / 4800 题」口径作废）。**M5（2026-12-09）**：用户拍板 40 根处置 = **A 退役 / 软删**——`ROOTS_SAMPLE` 300→260（在编 100% 可教）、40 条原样档案入 `RETIRED_ROOTS`（批次 + 理由）、root-status 260 条 / `UNVERIFIED_ROOT_IDS` 257、词库去「未编词」分支、10 个保留根 14 处悬挂 homograph 剪除、debug 页 warning 分类计数 + 100 条展示截断；验收 **tsc exit 0 · 250 测试绿 · validate 词根 260 | 词 1300 | 题 4160 | warnings 1829 | errors 0 | no-hit 0.8%**。发布线：PWA `https://rootvocab.expo.app` + Android APK（1.0.0）· 4-tab App 形态 · 首页 FlatList（12386→338 DOM 节点，连招 195ms）。
- [ ] Phase 3：FSRS 调度（**3a 内核已落地，见 D22 条验收证据**；3b 复习会话 / 3c 可视化与调优待续；早期断点恢复 SQLite 兜底不变）。
- [ ] Phase 4：15 分钟专注模式 / 导出（后置）。
- [ ] Phase 5：图谱混淆词对（后置）。

## 工程结构

```
app/            6 屏（index / word/[id] / root/[id] / quiz/[rootId] / summary / debug）
data/           冻结题库（words/questions/roots.sample）+ 第二轮 app 扩展
                （roots.memory.* 含义束/钩子 · discrimination.* 近义辨析 ·
                 cloze.notes.* 语境题中文翻译/理解解析，schema.ts 不动）· words ipa.{us,uk} 完整性闸门
                · root-status.ts 核验账本（D14 唯一事实源，缺省 ai-draft）·
                drafts/ 批次草稿（batch2-spect，D14）· words.batch2-spect / questions.batch2-spect（D14 汇聚产物）
src/lib/        data 闸门（含 ipa 双闸门：运行时 + CLI；ALL_WORDS/ALL_QUESTIONS 汇聚批次；UNVERIFIED_ROOT_IDS 账本派生）· grading 判分 · session 状态机（直起三分支 + occurrenceNo 三遍拼写 + 尾段种子打乱）·
                progress 已学习分区（D16 纯函数）· storage SQLite（含 meta.completed_roots 完成登记，D16）· events 埋点（flags 编码 scaffold/blind/passN）· keyboard 快捷键
src/hooks/      useSession（断点恢复 + startLevel render 定格 + 提交前后上下文捕获 + lastPassNo/lastScaffolded）
src/components/ OptionGrid · SpellInput · ClozeBlank · HintPanel · LevelProgress · DecompositionChips · RootStatusBadge · WarningBanner
scripts/        validate-phase0 CLI 闸门（与运行时同构，D14 汇聚 + 账本镜像）· fetch-etymology（Wiktionary 词源+IPA 抽取，D14）·
                etymology-types（纯类型模块，解耦 node 脚本与 app tsc 图，SSR 安全）· batch-lib（草稿→模板→形状闸门纯函数库，D14）·
                assemble-batch（批次流水线 CLI：fetch→assemble→gate→--sign，D14）
tests/          nextLevel 6 分支 · grading · session 流转（直起 L2/L3 + 三遍拼写）·
                spellPass 三遍结构/L3 两遍 · extension 扩展数据 · data 闸门含 ipa 完整性 ·
                batch-lib 批次流水线（16 例：确定性/干扰项/模板/组装/形状闸门）（119 tests）
```

## 已验证

- `npm run typecheck` / `npm test`（119 例）/ `npm run validate:data`（0 error / 26 条 ai-draft 预期警告：1 root.spect + 4 记忆扩展 + 1 辨析 + 20 语境解析）全绿；数据规模 300 根 / 20 词条 / 64 题（D14 汇聚批次2 spect 5 词 + 16 题）。
- `UNVERIFIED_ROOT_IDS` 派生集 = 297（300 − 祖传 3），`isRootVerified` fail-safe（不在台账即未核验）由单测覆盖；三处写死 3 根已移除或改派生（运行时账本镜像、首页动态根清单、CLI 账本镜像）。
- 批次流水线实测（D14）：`batch:fetch`（Wiktionary 词源+IPA 机械抽取）→ `batch:assemble`（草稿→assembleWordCard→模板出题→validateBatchShape 零错 →落库 words/questions.batch2-spect）→ 运行时 + CLI 闸门 0 error / 26 warning；`--sign` 路径在单测覆盖（signed→verified / 未签→ai-draft，词源/IPA 缺失抛错）。
- 词条详情英/美发音（D13）：Web + iPhone Expo Go 双端点按 chip 有声（en-GB/en-US 可辨），坏 ipa 数据被 `ipa.*` 闸门拦截；批次2 spect 5 词 IPA 均过双闸门。
- `npx expo export --platform web` 打包通过，`wa-sqlite.wasm` 已入包。
- `npx expo start --web` 返回 200，带 COOP/COEP 头，entry bundle 编译通过。
- 断点恢复专项：拼写 pass1 中途序列化/恢复后 occurrenceNo 与 scaffold 判定不变（`tests/spellPass.test.ts` round-trip）；第三轮补直起 L2 JSON round-trip 与 L3 在途 drill round-trip（`tests/session.test.ts`）。
- 第三轮新增：L1 队列 21 槽（16 头 + 5 尾）、直起 L2/L3 全流转与降级、尾段打乱同种子可复现/异种子不同序（`seed-a` vs `seed-b`）、L2 Feedback 原句+选项四段解析。
- 第五轮（D14）新增：根核验账本 fail-safe 与派生集（297）、批次形状闸门边界（证据缺失/IPA 不齐/词题 id 冲突/rootId 不符/cloze 同词性候选破坏唯一解/MCQ 池枯竭均硬拦）、模板出题确定性（同 meta 同输出）、干扰项选择（同根优先/释义去重/异词性/整词边界不泄露）。
