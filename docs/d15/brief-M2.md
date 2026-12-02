# D15 · M2 简报：流水线泛化 + 10 根试点端到端

## 目标
把 spect 专属流水线泛化成「任意 DraftGroup → 证据 → 模板题 → 闸门 → 签署 → 落盘」，
用 2 个组（10 根 / 25 词/组）试点跑通全链。

## 修改
- `scripts/assemble-batch.ts`：`--draft` 支持 `BATCH_GROUP`/`BATCH_DRAFT`，去掉 spect 默认；
  existing pool 从 manifest 已落盘批次聚合（不再写死 batch1）；
  每根走 `validateBatchShape → assembleWordCard → 模板出题`；
  **新增装配期 error**：每词必有 `assembleClozeNote`、每根必有 `assembleRootMemory`（batch-lib 纯函数）、
  `validateClozeNotes`/`validateRootMemory` 全错、CEFR≤B2 必须 `root-teaching-required`；
  `--review-sample=<n>`（缺省 5）在 `--apply` 前打印确定性抽样全字段并把 ids 记入 manifest；
  输出 `data/batches/<groupId>.ts`（用 batch-lib 的 `renderGroupModule`）+ 更新 manifest + 重生成 index；
  `--apply` 仍强制 `--sign`
- `scripts/fetch-etymology.ts` `loadWords`：接受 `BATCH_GROUP`（flatten `drafts[].words`）

## 新建
- `scripts/validate-drafts.ts` — CLI over `validateDraftGroupQuality`
  （error：覆盖缺口/拆解无 root 词素/CEFR 违规/cognate 越池/重复 surface；
  warning：例句搭配缺目标词/重复助记/词性单一/句长/解析过短）
- `data/drafts/group-01.draft.ts`、`group-02.draft.ts` — 2 个子代理并行起草（10 根，M1 选词）

## 子代理用法
一条消息发 2 个 Task（background），每个 prompt 自包含：
读 `scripts/draft-rules.md` + `data/candidates/selected.ts` 本组切片 + 已落盘 cognate 池 +
本组 roots 的 `// rowRef` 词条，写指定 `data/drafts/group-NN.draft.ts`，返回一行状态。
**草稿内容永不回传主会话。**

## 执行序
```
validate-drafts ×2（0 error）
batch:fetch --words=data/drafts/group-01.draft.ts   # 词源25/25 + IPA25/25；缺证据→换 selected 下一候选重取，严禁编造
batch:fetch --words=data/drafts/group-02.draft.ts
batch:assemble --draft=...group-01... --review-sample=5 --sign --apply
batch:assemble --draft=...group-02... --review-sample=5 --sign --apply
typecheck && test && validate:data && expo export --platform web
```

## 预期终态
300 根 | **70 词 | 224 题** | 记忆 14 | 解析 70；warnings ≈ 26 + 10根 + 10记忆 + 50解析 = **96**
新词/题 verified，新根 ai-draft；dry-run 与已落盘文件 `git diff` 为空

## 测试补充
`data.test.ts` 计数改 manifest 派生；每根 5 词 + 1 mm + 5 cloze；
`batch-lib.test.ts` 加 group 校验/CEFR/解析·记忆装配/`renderGroupModule` 两次同串/重复助记 warning

## 验收
试点 0 error；`npm run batch:index && npm run typecheck && npm test && npm run validate:data` 全绿
更新 STATUS → commit → 下一步 `docs/d15/brief-M3.md`
