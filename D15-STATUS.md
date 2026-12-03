# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M4 wave-3（2026-12-03）— group-15~20（30 根 / 150 词）端到端：6 起草子代理改稿（各 0/0）→ 抽取器 English 作用域根治 + 证据封锁修复（pending→depend、mitotic→samite）→ 级联重建 06→20（15 组）→ 账本同步 → 幂等复跑 0 目标 / 0 陈旧；终态 300 根｜**520 词｜1664 题｜104 记忆｜520 解析｜warnings 751**；typecheck + **187 测试全绿**；证据交集 495/520 命中（no-hit 25 = **4.8% < 5%** 闸门）。同期交付 **D16**（首页已学习/未学习分区 + 顶部全部/未学习/已学习三键筛选）与 **D18**（盲测未过词 L3 强化后补一轮 L2 语境，exactly-once 单轮）
- **数据态**: 词根 300 | 词 520 | 题 1664 | 记忆 104 | 解析 520 | manifest 22 来源（2 legacy + 20 组，inputsHash 全覆盖）| errors 0 | warnings 751（root 101 / rootMemory 104 / clozeNote 520 / 辨析 1 / 证据交集 25）| 台账 500 行（100 根 × 5，fallback 31）| evidence 500/500 齐 | verified 3（gen/nat/cog 不变）
- **下一步**: wave-4 → 台账（**组号从 21 起**，fillable 榜自 order 91+，沿用「禁调研立即写入」+ 证据封锁前置审计模式）→ 6 起草代理 → 闸门×6 → 证据 → assemble-all → 幂等 → 验收 → commit；剩 6 波，9 波后 brief-M5
- **偏差**: ① **证据封锁修复 2 处**：pending、mitotic 英语块无 Etymology 段（旧引文实为印尼语 / 罗马尼亚语块污染，抽取器修复后暴露）→ 换 depend、samite；② **抽取器根治（M2 已知缺陷）**：Etymology/Pronunciation 抽取拆至 `scripts/section-extract.ts` 纯模块并强制 `==English==` 作用域，外语块不再可能装进英语卡（tests/section-extract.test.ts 6 用例）；③ **级联重建支持删词**：新增 `--skip-landed-cloze-roots`，重建期间仅跳过「将被重生成根」的旧语境题干扰项中间态检查（新生成题仍全量校验），终态由 validate:data 全量兜底——不放宽闸门，只修校验时序；④ samite 词素 form `mito`→`mit`：该词经 ἑξάμιτον→examitum 传入，词面呈现 -mit-（`mito-` 带连接元音只属 mitosis/mitochondrion 族），此修同时使 evidence 交集过 <5% 闸门（26→25，25/520=4.8%）；⑤ 台账累计：wave-1 6 处换词 + wave-2 12 处 + wave-3 21 处（19 换词 + pending/mitotic 卡级替换），证据封锁根累计 4 个（vern→sco、man-flow→pend、heb→cresc、ger→plan-wander）
