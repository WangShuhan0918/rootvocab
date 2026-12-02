# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M0（2026-12-02）— 闸门对齐 + data/batches 聚合基础设施；8 测试文件 125 测试全绿
- **数据态**: 词根 300 | 词 20 | 题 64 | 记忆 4 | 解析 20 | errors 0 | warnings 26
- **下一步**: 会话 B → 读 `docs/d15/brief-M1.md` → `npx tsx scripts/harvest-word-candidates.ts`
- **偏差**: 无
