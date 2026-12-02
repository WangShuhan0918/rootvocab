# D15 · M1 简报：候选词采集与选词契约（10 根试点）

读完本文件即可开工；不确定处查 `PLAN.md` 同名里程碑节，不要读全篇。

## 目标
从 `data/cache/root-candidates.json`（1690 行 Wikipedia 词族）为 **10 个无词根** 各选出 5 个候选词，
落盘冻结选词台账 `data/candidates/selected.ts`，并把选词规则固化成可执行闸门。

## 新建文件
- `scripts/candidate-harvest.ts` — 纯核心：roots + 候选 JSON → 每根词池 + `fallbackRoots`
- `scripts/harvest-word-candidates.ts` — CLI → `data/cache/word-candidates.json`
- `scripts/validate-candidates.ts` — 闸门（见下）
- `data/candidates/selected.ts` — Claude 人工选词结果（台账）
- `scripts/draft-rules.md` — 起草契约（M2/M4 子代理必读）
- `tests/candidates.test.ts`

## 闸门（validate-candidates 必须全绿）
- 全局 surface 唯一
- 每根恰好 5 词
- 每词在该根 harvest 池内；池枯竭根必须登记进 `FALLBACK_ROOTS` 并附理由
  （已知：12 根零池、约 15 根 <5，`origin:'claude-fallback'`）
- 无 `ALL_WORDS` id 冲突；`pos` 合法（noun/verb/adj/adv）
- 每条记录含 `{rootId, surface, pos, cefr, origin}`

## 步骤
1. 写三个脚本 + 测试，typecheck/test 绿
2. `npx tsx scripts/harvest-word-candidates.ts` → 核对零池根数 ≈ 12
3. 为 order 靠前的 10 个无词根各选 5 词写入 `selected.ts`（弱池根标 fallback + 理由）
4. `npx tsx scripts/validate-candidates.ts` → 0 error
5. harvest 二次运行与首次输出一致（确定性）

## 验收
`npm run typecheck && npm test && npx tsx scripts/validate-candidates.ts` → 全绿，0 error
更新 `D15-STATUS.md`，commit，下一步 `docs/d15/brief-M2.md`

## 红线
schema.ts 零改动；候选来自机械 harvest 池，不编造；脚本无顶层 await；
生成物无 `new Date()`（时间取 `scripts/pipeline-config.ts`）
