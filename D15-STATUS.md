# D15 状态（每会话结束时更新；会话开场先读本文件）

会话协议：
1. 开场：`git log --oneline -15` + `npm run validate:data 2>&1 | grep -E '词根 |WARNINGS|ERRORS'`
2. 只读本状态 + `docs/d15/brief-<本里程碑>.md`，不读完整 plan
3. 结束：跑本里程碑验收 → 只回汇总行 → commit → 更新下面四行

- **已完成**: M4 wave-1（2026-12-02）— group-03~08（30 根 / 150 词）端到端：台账 40 根/200 词 0 error → validate-drafts ×6（0/0）→ 证据 150/150 → assemble-all --sign --apply ×6 → 幂等复跑 0 目标 / 0 陈旧；终态 300 根｜**220 词｜704 题｜44 记忆｜220 解析｜warnings 312**；typecheck + 167 测试全绿；账本 300 条（pending-B 不变）；evidence 交集代理首现 6 条真实告警（6/220=2.7%，0 误伤试点 70 卡）
- **数据态**: 词根 300 | 词 220 | 题 704 | 记忆 44 | 解析 220 | manifest 10 来源（2 legacy + 8 组，组全带 inputsHash + reviewSample 5）| errors 0 | warnings 312（root 41 / 记忆 44 / 解析 220 / 辨析 1 / 证据交集 6）
- **下一步**: wave-2 → 重算 fillable 榜取下 30 根（**先发 ledger 代理，沿用「禁止调研立即写入」模式**）→ 6 起草代理（**组号从 09 起**）→ …；9 波后 brief-M5
- **偏差**: ① **组编号碰撞事故（已修复）**：wave-1 首轮误用 group-01~06 覆盖 M2 草稿——已从 git（ca5c2a0）恢复、波 1 重编号 group-03~08、为 M2 组补录 inputsHash；批次产物与 manifest 全程未受损；② **证据换词 6 处 + 整根替换 1 个**：man-flow→pend（manāre 族英语词条几乎全部无 Pronunciation，继 vern 后第 2 个证据封锁根）、impermanent→immanent、impermanence→permanence、mitospore→mitosome——均执行 brief「缺证据换下一候选」条款，8 换入词 8/8 证据齐，台账头注留痕；③ **子代理教训**：台账代理两次超时死于「调研过度不落笔」，第三次以硬指令 resume（禁读、单 edit 一次写完、≤2 轮修错）5 分钟成功——后续波次默认该模式；④ 组内同形异义分流由子代理逐行取证（其 man-flow fallback 理由已预判缺证据须换词，事后验证预判正确）
