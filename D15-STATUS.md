# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M4 wave-4（2026-12-04）— group-21~26（30 根 / 150 词）端到端：台账证据前置审计（fd44733：650 行 / 证据 650/650，换词 25 处 + scot/actin/bibl→par/par-equal/erg 三根顶替）→ 6 起草 worker 分 2 批×2 错峰（**勿 6 并发——provider 并发限流 429**；group-23 首发零落盘→重发；闸门 0/0 ×6）→ assemble-all 签名装配（dry-run 陈旧 0 → apply 6 组）→ 账本同步 → 幂等复跑 0 目标 / 0 陈旧；终态 300 根｜**670 词｜2144 题｜134 记忆｜670 解析｜warnings 964**；typecheck + **187 测试全绿**；证据交集 642/670 命中（no-hit 28 = **4.2% < 5%** 闸门）。同期交付 7f06664（fetch 单请求 30s 超时）与 be2698a（D19 同根词条导航）
- **数据态**: 词根 300 | 词 670 | 题 2144 | 记忆 134 | 解析 670 | manifest 28 来源（2 legacy + 26 组，inputsHash 全覆盖）| errors 0 | warnings 964（root 131 / rootMemory 134 / clozeNote 670 / 辨析 1 / 证据交集 28）| 台账 650 行（130 根 × 5，fallback 44）| evidence 650/650 齐 | verified 3（gen/nat/cog 不变）| root-status 297 ai-draft + 3 verified
- **下一步**: wave-5 → 台账（**组号从 27 起**，fillable 榜自 order 121+，沿用「禁调研立即写入」+ 证据封锁前置审计模式）→ 起草代理（**2 个一批错峰，禁止 6 并发**）→ 闸门×6 → 证据 → assemble-all → 幂等 → 验收 → commit；剩 5 波，8 波后 brief-M5
- **偏差**: ① **起草扇出并发限流（新基线）**：6 worker 同发触发 provider `concurrent requests` 429，group-21/22/26 即刻失败——brief「一条消息 6 Task」在本 provider 不成立，改 **2 批×2 错峰**一次跑通，后续波次照此；② **group-23 首发零落盘**：代理读完全部输入后未调用 write 即结束回合，重发加「必须实际落盘 + 闸门通过才准结束」硬约束后一次通过；③ 台账证据前置审计换词 25 处（15 根）+ 证据封锁整根顶替 3 个（scot→par、actin→par-equal、bibl→erg），证据封锁根累计 7 个（+vern→sco、man-flow→pend、heb→cresc、ger→plan-wander）；④ fallback 累计 44（wave-4 新增登记 8 根 / 本波共 12 根）；⑤ 证据交集 no-hit 25/520=4.8% → **28/670=4.2%**，持续 <5% 闸门
