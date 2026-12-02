# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M1（2026-12-02）— 候选词采集 + 选词契约：10 无词根 × 5 词台账冻结；`validate-candidates` 0 error；typecheck + 140 测试全绿；harvest 二次运行逐字节一致
- **数据态**: 词根 300 | 词 20 | 题 64 | 记忆 4 | 解析 20 | 选词台账 50（10 根 / harvest 32 / claude-fallback 18 / fallback 登记 4）| errors 0 | warnings 26 | harvest：零池 13 原始（可执行 12）· 浅池 22
- **下一步**: 会话 C → 读 `docs/d15/brief-M2.md` → M2 起草（执行契约：`scripts/draft-rules.md`，开工前必读）
- **偏差**: ① 上一会话 M0 未 commit，本会话已补留痕（9a9d871）；② brief 预估零池 ≈12 → 实测 13 原始 / 12 可执行（剔除已有词的 cog）✓，浅池 22 vs 约 15（口径：示例须含根拼写，机械可证）；③ `noc-know` / `ment-measure` 机械池语义错位（同形异义行占池），经 FALLBACK_ROOTS 证据级理由登记后以 claude-fallback 选词 —— **待维护者确认此 M1 裁决**
