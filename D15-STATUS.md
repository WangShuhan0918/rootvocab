# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M2（2026-12-02）— 流水线泛化 + 2 组试点端到端：validate-drafts ×2（0 error / 0 warning）、证据 25/25 ×2、assemble --review-sample=5 --sign --apply ×2、双向幂等（重跑 0 diff）、typecheck + 152 测试、expo export web 全绿
- **数据态**: 词根 300 | 词 70 | 题 224 | 记忆 14 | 解析 70 | manifest 4 来源（legacy-1 / legacy-2-spect / group-01 / group-02，组 reviewSample 各 5）| errors 0 | warnings 96
- **下一步**: 会话 D → 读 `docs/d15/brief-M3.md`
- **偏差**: ① 台账 M2 修订（brief「缺证据换下一候选」，全部在 selected.ts 头注留痕）：vern→**sco**（spring 义词 Wiktionary 英语词条均缺 Pronunciation 段）、orthosis→orthotic、nociception→innocence、incommensurate→mensuration——每个换入词均审计过「页面首个 Pronunciation ∈ English」；② `extractSection` 无英语作用域（取全页首个匹配）——本次以换词前审计规避，**建议 M4+ 修复并重核缓存**；③ 落盘顺序 g2 先于 g1（brief 图示 g1 先）——幂等等价，manifest 顺序为 cosmetic；④ assemble-batch 阶段化重构（阶段 A 全组词卡先入 wordById）修掉「已落盘组的 cloze 干扰项引用本组未处理根」导致的闸门误报；⑤ child-01 修订期间对 untracked 草稿做过失败的字节手术，已由 edit 工具整块修复并复核；⑥ **沿待维护者确认**：noc-know / ment-measure 机械池语义错位后以 claude-fallback 选词（M1 裁决，两组试点沿用）
