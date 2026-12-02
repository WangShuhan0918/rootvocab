# D15 · M5 简报：终验、性能、UI 规模、文档

## 终态断言（字面量，测试里直接写死）
- 300 根 | 1500 词 | 4800 题（mcq 1500 · spell 1500 · cloze 1500 · mm 300）
- 记忆 300 · 解析 1500 · 辨析 1
- `ROOT_STATUSES` 300 条，verified = {gen,nat,cog}；`UNVERIFIED_ROOT_IDS` = 297
- warnings ≈ 2118（297 root + 300 记忆 + 1520 解析含 20 祖传 + 1 辨析 + 证据审计）

## 修改
- `app/debug.tsx:64` — 最多渲染 100 条 warning + 分类计数（仅展示层，报告数组不变）
- `app/index.tsx:94-226` — 改 `FlatList`（300 卡首屏，视觉不变，先测后改）
- `tests/data.test.ts` / `extension.test.ts` — 计数改上述字面量；
  300 根健壮性加「每根 5 词 + 1 mm」；cognate 0 悬空保持
- `tests/session.test.ts` — 加一个规模根 `buildGroup` 21 槽
- `MVP.md` — 加 D15 行；更新已知缺口与诚实声明：
  语义无权威源 / IPA 启发式 / `verified(word)` = pipeline-verified（机械闸门+引文+抽样复核，
  ≠ 逐词人工核验）/ B 车道未执行 / 本轮交付覆盖率与可训练性，不交付语义准确性

## 终验
```
npm run batch:index && npm run typecheck && npm test && npm run validate:data
npx tsx scripts/audit-root-evidence.ts
npx expo export --platform web          # 记录 dist 体积
# 末组 assemble dry-run → git diff 为空（确定性）
```
手测：首页 300 卡；随机 5 根 L1=21 槽 / L2 含翻译+解析 / L3 强化 /
`/root` 记忆 / `/word` IPA+引文 / 297 amber

验收后更新 STATUS（标记 D15 全部完成）→ 最终 commit
