# 起草契约（D15 M1 产出 · M2/M4 子代理必读）

> 本文件是把 `data/candidates/selected.ts` 选词台账转成 `DraftWord` / `DraftCloze`
> 的**唯一执行契约**。M2 起草子代理开工前必须完整读完；与 DESIGN.md 冲突时，
> 以本文件 + `scripts/draft-types.ts` 类型红线为准，冲突处停下问维护者。

## 0. 输入（缺一不开工）

| 输入 | 事实源 | 说明 |
| --- | --- | --- |
| 选词台账 | `data/candidates/selected.ts` | 50 词 / 10 根；surface、pos、cefr、origin 的唯一事实源 |
| 冻结词根 | `data/roots.sample.ts` | `RootDefinition`：originForm / coreImage / homographs / assimilationNotes |
| 机械词池 | `data/cache/word-candidates.json` | 词池证据与 rowRef（fallback 根的池可能语义错位，见 §4） |
| 词源证据 | `data/cache/etymology.json` + `scripts/fetch-etymology.ts` | Wiktionary 引文抽取，只抽取不解读 |
| 类型契约 | `scripts/draft-types.ts` | DraftWord / DraftCloze；语义层禁止携带机器字段 |

## 1. 执行序（不可跳步）

```
Claude 语义草稿（ai-draft）
  → scripts/fetch-etymology.ts 机械抽证据（IPA / 词源引文 / 源 URL）
  → scripts/assemble-batch.ts 确定性模板出题 + 机械字段补齐
  → 形状闸门（ipa.*、id 唯一、cloze 唯一解…）
  → --sign 显式签署（未 sign 一律 ai-draft）
```

任何语义字段都**不得绕过证据层进 verified**（D14 红线）。

## 2. 逐字段硬规则

1. **surface**：逐字等于台账，不改写、不增删、不换大小写口径。
2. **pos / cefr**：台账值为 Claude 估计（ai-draft）。起草时须为每个估计找到
   grounding（词源结构、NGSL / Oxford 5000、词频源）；ground 不了 → 保留估计并在
   `provenance.sources` 缺省 + 标 `needs-review`，**不得静默改成看起来合理的值**。
3. **decomposition**：恰好 **1 个 `type: 'root'` 词素**；其 `form` / `lemma`
   必须能回指冻结 `RootDefinition.originForm` 或其已声明词干变体
   （如 scind → sciss，见 `assimilationNotes`）。回指不上 → 不是措辞问题，
   是该词不属于该根：换词或报 needs-review，不得硬凑拆解。
4. **gloss**：1–2 个最常用中文义项，具体优于宽泛（MCQ 三个干扰项需要
   不同释义；同义近义项不算干扰）。
5. **mnemonic**：具体场景钩子，不是释义复述（对照 spect 批次口径）。
6. **examples**：`en` 必含目标词，`zh` 为整句翻译；例句**原创改写**，
   不整句搬运词典 / Wiktionary 例句。
7. **cloze（DraftCloze）**：每词 1 句，含 `____` 一个空位；句中**不得出现
   目标词或干扰词整词**；正确解唯一靠**词性隔离**（词性不同的候选不构成
   歧义），不靠 LLM 自检（DESIGN §0）。
8. **cognates**：仅限「已落盘词表 + 本组」内 surface，避免悬空 warning。
9. **frequencyRank**：估填必须诚实声明为估计（无权威源时不假装精确）。
10. **机器字段隔离**：`DraftWord` 不得出现 `verification` / `ipa` /
    `reviewStatus` / `provenance` —— 它们只能由证据层与签署步骤产生
    （`scripts/draft-types.ts` 头注释红线）。

## 3. 生成物纪律

- 生成物**不得含 `new Date()`**；一切时间取 `scripts/pipeline-config.ts`
  （`GENERATED_AT` / `SIGNER` / `EVIDENCE_CHECKED_*`）。
- 脚本**无顶层 await**（`void main().catch(...)` 模式）。
- 重跑确定性：同输入 → 逐字节一致（参考 harvest 二次运行校验）。
- `schema.ts` 零改动；改协议先停下问维护者。

## 4. 同形异义与 fallback 专项（本批 10 根）

台账中有 4 根登记了 `FALLBACK_ROOTS`，起草时**严格按 coreImage 分流**：

| 根 | coreImage | 机械池真相 | 起草纪律 |
| --- | --- | --- | --- |
| `sco` | 观察 | 池 0/5（无候选行命中）；M2 顶替 vern | 5 词全部 Claude 依 originForm 补（scope/microscope/telescope/periscope/stethoscope），换入前已审计英语读音齐备 |
| `noc-know` | 知道 | 池全是 noc-harm 行「伤害」词 | **只收 know 义词**（notice/notify/notion/noble/notorious），严禁回填池内 harm 词 |
| `scind` | 劈开 | 池仅 rescind；scissors 被包含闸门滤出 | scissors 等 sciss 变体须按 `assimilationNotes` 回指 |
| `ment-measure` | 测量 | 池全是 mens mind 行「心智」词 | **只收 metiri/mensus 义词**（dimension/immense/commensurate…），严禁回填池内 mind 词 |

机械池 ≠ 语义正确池：池归属闸门（`validate-candidates`）只证明「词从哪来」，
不证明「词属于这个义项」。语义对错由证据层 + 人工审核兜底。

## 5. 验证（起草完成后）

```bash
npm run typecheck && npm test
npm run validate:data        # 运行时闸门同源同构
npx tsx scripts/validate-candidates.ts   # 台账闸门（本里程碑）
# 批次证据/组装闸门：npm run batch:fetch / batch:assemble 对应验收
```

全绿 + 0 error 才可 commit；error 永远阻断，不放行、不降级为 warning。

## 6. M2 组模式（DraftGroup）补充契约

组草稿落盘为 `data/drafts/group-NN.draft.ts`，**必须导出 `BATCH_GROUP: DraftGroup`**
（groupId / drafts[] / draftedBy / draftedAt），每个 `BatchDraft` 必须齐备：

1. `words[5]`：surface 逐字等于台账切片；`pos` / `cefr` 沿用台账估计。
2. **`irregularities`**：CEFR ≤ B2 的词必须含首位
   `root-teaching-required：<为什么这个词是该根的教学锚点>`——否则组闸门、
   批次形状闸门、schema 进阶门槛三处全报 error。
3. `cloze[5]`：每词恰好 1 条（wordId = surface）；`clozeNotes[5]`：每词恰好 1 条
   （wordId 与 cloze 配对）。缺任一条 = 覆盖缺口 error。
4. `rootMemory`：`senses` 至少 1 条（sense/gloss/hook/words），`memoryHook`、
   `analogies` 齐备。缺 = 覆盖缺口 error。
5. `cognates`：仅限「已落盘 20 词 surface + 本组 25 词 surface」，越池 = error。
6. `semanticProvenance`：`draftedBy: 'claude-draft@M2'`，`draftedAt: '2026-12-02'`
   （字面常量，不写 `new Date()`）。

自检命令（起草完成前必须 0 error）：

```bash
npx tsx scripts/validate-drafts.ts --group=data/drafts/group-NN.draft.ts --roots=<本组5根>
```

assembly 阶段（`assemble-batch --draft=...group... --sign --apply`）会再跑
`validateBatchShape` / `validateClozeNotes` / `validateRootMemory` / `validateQuestion`
——组闸门通过 ≠ 批次闸门通过，两道都要绿。

## 7. M4 波次协议

- **台账按波追加**：每波开工先由 ledger 代理把本波 30 根 × 5 词追加进
  `data/candidates/selected.ts`（单写者、顺序执行），之后 6 个起草代理只读切片。
  起草代理**逐字采用**台账 surface/pos/cefr。
- **证据封锁名单（不得建词）**：`vern`——spring 义词（vernal/vernation/vernate/
  vernalize/vernant/vernalization/prevernal）的 Wiktionary 英语词条全部无
  English Pronunciation 段（7 词逐一审计 + 3 轮 API 穷举），英语读音证据不可得。
  该根永久挂起，不占组槽位；终态 = 299 根 / 1495 词 / 59 组。任何代理不得为其选词。
- **波内闸门序**：validate-candidates（--expect-roots 运行总数）→ validate-drafts ×N
  → fetch（证据 25/25）→ assemble-all → sync-root-status → typecheck/test/validate → commit。
- 缺证据换词时：改台账行 + resume 对应起草代理同步，两者必须一致后才可重抓。
