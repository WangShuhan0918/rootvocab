# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M3（2026-12-02）— 证据交集审计 + 300 条根账本：`intersectQuote` 试点 **70/70 命中（no-hit 0.0%）**；审计报告 `data/cache/root-evidence-audit.md`；`sync-root-status --apply` 300 条（verified={gen,nat,cog}、ai-draft=297、pending-B×296，verified 只增不减）；交集 warning 入双闸门（validateBundleData 同源）；typecheck + 162 测试 + validate:data 全绿；`UNVERIFIED_ROOT_IDS` 仍 297、badge/UI 零改动
- **数据态**: 词根 300 | 词 70 | 题 224 | 记忆 14 | 解析 70 | 根账本 300 条（verified 3 / ai-draft 297）| errors 0 | warnings 96（M2 口径 26+10+10+50，M3 无新增）
- **下一步**: 会话 E → 读 `docs/d15/brief-M4.md`
- **偏差**: ① 试点 no-hit 率 0.0% 优于预期，交集代理与全部已知良好卡一致——但同形异义义项判别力仍为 0（方法边界已写进审计报告 + MVP.md）；② spect 条目 lane 保留旧值 'B-outsourced'（未改动既有数据）；③ MVP.md 顺手修正过期数字（119 测试→162、4 根卡→14）
