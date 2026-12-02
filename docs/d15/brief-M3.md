# D15 · M3 简报：证据交集审计 + 300 条根账本

## 目标
把 `data/root-status.ts` 从 4 条扩到 300 条（verified 只增不减），
并建立「词源引文 ∩ 词根词素」交集审计，作为语义是否命中词根的机械代理。

## 新建
- `scripts/evidence-audit.ts` — 纯：归一化 `verification.quote` 与
  `{rootId, rootMorpheme.lemma/form}` 求交，输出 hit 列表
- `scripts/audit-root-evidence.ts` — CLI → `data/cache/root-evidence-audit.md`
- `scripts/sync-root-status.ts` — merge 重写 `data/root-status.ts`（`--apply`；verified 永不降级）
- `tests/evidence-audit.test.ts`

## 修改
- `data/root-status.ts` — 300 条；`lane` 增 `'pending-B'`
- `src/lib/data.ts` — 加证据交集**警告**（双闸门同加；先在 70 试点词上测误报率，
  已知良好卡必须命中，归一化修好再启用；**不升 error**，那是日后单独决策）
- `package.json` — `batch:audit`、`batch:sync-root-status`

## 归一化要点
小写、去标点/空白、词干粗归一；同形异义根（noc-know/noc-harm、pend-body、ment-measure…）
是已知 no-hit 来源，记名单不硬修。

## 执行
```
npx tsx scripts/audit-root-evidence.ts          # 产出审计报告
npx tsx scripts/sync-root-status.ts --apply     # 300 条
typecheck && test && validate:data
```

## 验收
- 审计报告存在；账本 300 条，verified = {gen,nat,cog}，ai-draft = 297
- `UNVERIFIED_ROOT_IDS` 仍 297；badge 零改动；warning 总量记录进 MVP.md
- 试点 no-hit 率写入 `MVP.md` 已知缺口

更新 STATUS → commit → 下一步 `docs/d15/brief-M4.md`
