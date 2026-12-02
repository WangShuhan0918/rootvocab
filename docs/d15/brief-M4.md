# D15 · M4 简报：规模化分波（波 1–9，296 根 / 58 组）

一个会话跑 1–3 波；每波 6 组 / 30 根。上下文只回汇总行，超了就减到 1 波/会话。

## 每波固定流程
1. **扇出起草**：一条消息发 6 个 Task（background），每代理读
   `scripts/draft-rules.md` + `data/candidates/selected.ts` 本组切片 +
   已落盘 cognate 池 + 本组 roots 词条 → 写 `data/drafts/group-NN.draft.ts`；
   返回一行 `group-NN ok 25词`。草稿永不回传。
2. **草稿闸门**：`npx tsx scripts/validate-drafts.ts --group=...` 每组 0 error，审 warning
3. **证据**：`npm run batch:fetch -- --words=data/drafts/group-NN.draft.ts`；
   词源/IPA 不全 → 该根换 `selected.ts` 下一候选重取；严禁编造
4. **装配签署**：优先用 `scripts/assemble-all.ts`（按序处理 manifest 外全部 group 草稿，
   逐组写 + 每组后重生成 manifest/index；末尾跑 validate；`--rebuild-from` 级联重建）；
   或逐组 `npm run batch:assemble -- --draft=... --review-sample=5 --sign --apply`
5. **账本**：`npx tsx scripts/sync-root-status.ts --apply`
6. **验证**：`npm run typecheck && npm test && npm run validate:data`
   每波预期增量：+30 词 / +96 题 / +30 解析 / +6 记忆；warning 同步 +30根+6记忆+30解析
7. **提交该波**：草稿 + 批次模块 + manifest/index + 证据缓存增量 + 账本

## assemble-all 一次性驱动（本里程碑先建）
`scripts/assemble-all.ts`：按文件序处理 manifest 外的 `group-*.draft.ts；
`--dry-run` 累积不写；`--sign --apply` 逐组写并每组后重生成 manifest/index；
末尾 validate；支持 `--rebuild-from=group-NN`。
可选 `scripts/gen-evidence-input.ts`：flatten 全部草稿 → 单次 fetch。

## 每波红线（违反即停）
- `src/types/schema.ts` diff 为空
- 无根被翻 verified（verified 只增不减）
- 无 `--apply` 无 `--sign`；无无证据装配
- 生成物无墙钟（时间取 pipeline-config）
- 不删/不降任何闸门条件；不为变绿放宽
- 已落盘组默认冻结：改早期组必须 `--rebuild-from` 级联，
  manifest `inputsHash` 用于陈旧检查

## 终态（9 波后）
manifest = 2 legacy + 60 组（62 sources）；`etymology.json` ≈ 1500 键且词源+IPA 齐全；
300 根 | 1500 词 | 4800 题 | 记忆 300 | 解析 1500

更新 STATUS（记完成波次）→ commit → 全部完成后 `docs/d15/brief-M5.md`
