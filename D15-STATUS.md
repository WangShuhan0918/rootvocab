# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M4 wave-2（2026-12-03）— group-09~14（30 根 / 150 词）端到端：证据审计 17 词缺词源/IPA → 12 换词 + heb→cresc 整根顶替 → 6 起草子代理改稿（各 0/0）+ 父线程残余 0 → assemble-all --sign --apply ×6 → 账本同步 → 幂等复跑 0 目标 / 0 陈旧；终态 300 根｜**370 词｜1184 题｜74 记忆｜370 解析｜warnings 531**；typecheck + 167 测试全绿；manifest 16 来源（2 legacy + 14 组，全带 inputsHash）；证据交集 no-hit 15/370=4.1%
- **数据态**: 词根 300 | 词 370 | 题 1184 | 记忆 74 | 解析 370 | manifest 16 来源 | errors 0 | warnings 531（root 71 / 记忆 74 / 解析 370 / 辨析 1 / 证据交集 15）| 台账 350 行证据 350/350 齐 | verified 3（gen/nat/cog 不变）
- **下一步**: wave-3 → 台账代理（**组号从 15 起**，fillable 榜接 cresc@65 → ger@66…，沿用「禁调研立即写入」+ 证据封锁前置审计模式）→ 6 起草代理 → 闸门×6 → 证据 → assemble-all → 幂等 → 验收 → commit；剩 7 波，9 波后 brief-M5
- **偏差**: ① **heb→cresc 整根顶替**（第 3 个证据封锁根；青春·少年义 14 词池 + ephebe/Hebe 全域穷举仅 3 词有 English Pronunciation，与 vern→sco、man-flow→pend 同处置）；② **换词 12 处**：card 2 / nas 1 / pater 2（池枯竭转 fallback）/ speir 1 / gyn 1 / andr 1 / vir-venom 1 / vir-green 2 / blast 1——17 换入词（含 cresc 5）batch:fetch 词源+IPA 全齐，且逐一审计页面**首个 Pronunciation 与首个 Etymology 均属 English**，PASS 17/17；③ pater 新增 FALLBACK_ROOTS 登记，card/speir/vir-green 理由补换词留痕，台账头注新增 wave-2 证据审计留痕段；④ 证据交集 no-hit 15（较 wave-1 +9）：oo/ov 2 字母希腊拉丁根不参与 ASCII 归一 ×6、pericardium 希腊原形 περικάρδιον ×1、ora/phane/nom-law/treph/gam/pending ×7——全属已知 caveat 类，warning 级，无误伤换词决策；⑤ 429 处置：冷却 150s 后重试，429 全部清零，确定性缺 IPA 与瞬时失败已分离
