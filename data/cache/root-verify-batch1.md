# 词根骨干核验表 · 第 1 批 / 共 3 批

| | |
| --- | --- |
| 生成 | `npx tsx scripts/draft-root-definitions.ts`（Pipeline B-2，勿在核验后重跑，会覆盖订正） |
| 切分 | 全量 300 条按教学 order 升序排列，第 1–100 条 |
| 本批 | order 1–83 · 100 条（起始批次 54 + 扩容 46）|
| 核验人 / 日期 | __________________ / ____________ |

## 核验任务（每条 5 项）

- [ ] **sourceLang** 是否正确（仅允许 Latin / Ancient Greek）
- [ ] **originForm** 是否为该词根的正确原形（可直接在下方「订正」栏改写）
- [ ] **coreImage** 是否 ≤12 字、可想象、与词义相符
- [ ] **family** 归入 10 个 family 是否合理
- [ ] **homographs** 同形异义拆分与互指是否完整、双向

> 回溯：扩容条目的 `rowRef`（如 `T#25`）可逐级查 `data/cache/root-candidates.json` → `root-pages/{字母}.json` 原始 wikitext；
> 起始批次无 rowRef，以 `data/roots.sample.ts` 现值为准。

## 本批重点

- Wikipedia 例词列错位：P#122 plan-wander 的例词疑似 planus（平坦）词族；G#33 gnath 的例词多为分类学名。
- 同词根/同动词待判（扩容引入）：graph/gramm（G#41/G#38，lemma 均 γράφω）、ser-join/ser-sow（S#80/S#79，serere）、carp-fruit/carp-wrist（C#29/C#30，καρπός 两义）、sed-sit/sed-calm（S#57/S#56，sedēre/sedāre 使动）、pand/pati 的分词 passus（P#20/P#38，异源同形）。
- 起始批次遗留：vern/ver/vers 互指不对称（vern 指向 ver/vers，ver/vers 未回指 vern；vers 无 homographs 字段），本次扩容未改动，一并核验。
- 筛选阶段剔除的已知问题行（不在表内，供对照）：L#40 line-smear、D#13 del 的例词列错位；A#16 ad / A#58 ant / A#102 aut / D#8 de 判定为纯前缀。
- `scind`（S#41）：待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）
- `nom-law`（N#31）：待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）
- `man-crazy`（M#9）：待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）
- `man-flow`（M#10）：待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）
- `man-stay`（M#11）：待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）
- `mit-thread`（M#58）：待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）
- `vir`（V#50）：待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源
- `vir-green`（V#51）：待 B 核验：与 vir(男人) 异源
- `vir-venom`（V#52）：待 B 核验：与 vir(男人) 异源
- `ger`（G#16）：待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源
- `ger-bear`（G#17）：待 B 核验：与 gerōn(老) 异源
- `leg-law`（L#24）：待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源
- `leg-say`（L#22）：待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源
- `leg-send`（L#25）：待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源
- `vol`（V#64）：待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源
- `vol-fly`（V#63）：待 B 核验：与 vol-will(voluntas) 异源

## 条目

### 1. `gen` · order 1 · 出生·起源 · 起始批次

- **spelling** `gen`　**sourceLang** Latin
- **originForm** `gignere / genus / genus, generis`
- **coreImage** 出生·产生　**family** `birth-origin`
- **homographs** —
- **verificationNote** 核验：gignere(出生) 与 genus(种类) 是否同源分支
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 2. `nat` · order 2 · 出生·起源 · 起始批次

- **spelling** `nat`　**sourceLang** Latin
- **originForm** `nasci, natus`
- **coreImage** 出生·天生　**family** `birth-origin`
- **homographs** nat(nation 缩写，非词根)
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 3. `orth` · order 3 · 出生·起源 · 起始批次

- **spelling** `orth`　**sourceLang** Ancient Greek
- **originForm** `orthos（直的、正确的）`
- **coreImage** 直·正　**family** `birth-origin`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 4. `vern` · order 4 · 出生·起源 · 起始批次

- **spelling** `vern`　**sourceLang** Latin
- **originForm** `ver, verna, vernus（春天）`
- **coreImage** 春天·新生　**family** `birth-origin`
- **homographs** ver(vērus 真实) —— 见 ver；ver/vers(vertere 转) —— 见 vers
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 5. `cog` · order 5 · 知识·思维 · 起始批次

- **spelling** `cog`　**sourceLang** Latin
- **originForm** `cognoscere（co- + gnoscere）`
- **coreImage** 共同认识　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 6. `noc-harm` · order 6 · 知识·思维 · 起始批次

- **spelling** `noc`　**sourceLang** Latin
- **originForm** `nocēre（伤害）`
- **coreImage** 伤害　**family** `knowledge-thought`
- **homographs** noc(noscere 知道) —— 见 noc-know
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 7. `noc-know` · order 6 · 知识·思维 · 起始批次

- **spelling** `noc`　**sourceLang** Latin
- **originForm** `noscere（知道）`
- **coreImage** 知道　**family** `knowledge-thought`
- **homographs** noc(nocēre 伤害) —— 见 noc-harm
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 8. `nov` · order 7 · 知识·思维 · 起始批次

- **spelling** `nov`　**sourceLang** Latin
- **originForm** `novus（新的）`
- **coreImage** 新　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 9. `sci` · order 8 · 知识·思维 · 起始批次

- **spelling** `sci`　**sourceLang** Latin
- **originForm** `scire（知道）`
- **coreImage** 知道　**family** `knowledge-thought`
- **homographs** sci(scindo 劈开·切分) —— 见 scind
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 10. `scind` · order 8 · 做·产生 · S#41

- **spelling** `scind`　**sourceLang** Latin
- **originForm** `scindo`
- **coreImage** 劈开·切分　**family** `action-making`
- **homographs** sci(scire 知道) —— 见 sci
- **verificationNote** 待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）
- **重点** 待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 11. `ment` · order 9 · 知识·思维 · 起始批次

- **spelling** `ment`　**sourceLang** Latin
- **originForm** `mens, mentis（心智）`
- **coreImage** 心智　**family** `knowledge-thought`
- **homographs** ment(mēnsus 测量) —— 见 ment-measure
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 12. `ment-measure` · order 9 · 知识·思维 · 起始批次

- **spelling** `ment`　**sourceLang** Latin
- **originForm** `metīri, mēnsus（测量）`
- **coreImage** 测量　**family** `knowledge-thought`
- **homographs** ment(mens 心智) —— 见 ment
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 13. `vid` · order 10 · 看·出现 · 起始批次

- **spelling** `vid`　**sourceLang** Latin
- **originForm** `vidēre（看见）；分词 visus`
- **coreImage** 看见　**family** `sight-appearance`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 14. `spect` · order 11 · 看·出现 · 起始批次

- **spelling** `spect`　**sourceLang** Latin
- **originForm** `specere / spectāre（看）`
- **coreImage** 看　**family** `sight-appearance`
- **homographs** —
- **verificationNote** spec(外貌 species) 与 spect(看) 的关系需核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 15. `sco` · order 12 · 看·出现 · 起始批次

- **spelling** `sco`　**sourceLang** Ancient Greek
- **originForm** `skopein（看、观察）`
- **coreImage** 观察　**family** `sight-appearance`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 16. `phane` · order 13 · 看·出现 · 起始批次

- **spelling** `phane`　**sourceLang** Ancient Greek
- **originForm** `phainein（使显现）`
- **coreImage** 显现　**family** `sight-appearance`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 17. `ver` · order 14 · 真理·词语 · 起始批次

- **spelling** `ver`　**sourceLang** Latin
- **originForm** `vērus（真实的）`
- **coreImage** 真实　**family** `truth-words`
- **homographs** ver(ver春天)；ver(vertere 转)
- **verificationNote** ver 有三个同形异义来源，必须分列
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 18. `dict` · order 15 · 真理·词语 · 起始批次

- **spelling** `dict`　**sourceLang** Latin
- **originForm** `dicere（说）；分词 dictus`
- **coreImage** 说·断言　**family** `truth-words`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 19. `verb` · order 16 · 真理·词语 · 起始批次

- **spelling** `verb`　**sourceLang** Latin
- **originForm** `verbum（词、话语）`
- **coreImage** 词语　**family** `truth-words`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 20. `log` · order 17 · 说·称呼 · 起始批次

- **spelling** `log`　**sourceLang** Ancient Greek
- **originForm** `logos（词、理性、学说）`
- **coreImage** 言说·理性　**family** `speech-naming`
- **homographs** log(logios 言说) 与 log(logaria 算) 部分重叠
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 21. `voc` · order 18 · 说·称呼 · 起始批次

- **spelling** `voc`　**sourceLang** Latin
- **originForm** `vocāre（召唤）/ vox, vocis（声音）`
- **coreImage** 召唤·发声　**family** `speech-naming`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 22. `nom` · order 19 · 说·称呼 · 起始批次

- **spelling** `nom`　**sourceLang** Latin
- **originForm** `nōmen（名字）`
- **coreImage** 命名　**family** `speech-naming`
- **homographs** nom(νόμος 法则·秩序) —— 见 nom-law
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 23. `nom-law` · order 19 · 真理·词语 · N#31

- **spelling** `nom`　**sourceLang** Ancient Greek
- **originForm** `νόμος / νομή`
- **coreImage** 法则·秩序　**family** `truth-words`
- **homographs** nom(nōmen 命名) —— 见 nom
- **verificationNote** 待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）
- **重点** 待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 24. `ora` · order 20 · 说·称呼 · 起始批次

- **spelling** `ora`　**sourceLang** Latin
- **originForm** `ōs, ōris（嘴、口）/ ōrāre（恳求）`
- **coreImage** 嘴·恳求　**family** `speech-naming`
- **homographs** —
- **verificationNote** ōs(嘴) 与 ōrāre(恳求) 的派生关系需核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 25. `loq` · order 21 · 说·称呼 · 起始批次

- **spelling** `loq`　**sourceLang** Latin
- **originForm** `loquī（说话）`
- **coreImage** 健谈　**family** `speech-naming`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 26. `fac` · order 22 · 做·产生 · 起始批次

- **spelling** `fac`　**sourceLang** Latin
- **originForm** `facere（做、制造）；分词 factus`
- **coreImage** 做·制造　**family** `action-making`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 27. `fic` · order 23 · 做·产生 · 起始批次

- **spelling** `fic`　**sourceLang** Latin
- **originForm** `facere 的弱化词干（fic/fec/fect）`
- **coreImage** 做·制造　**family** `action-making`
- **homographs** —
- **verificationNote** fic 与 fac 为同族词干变体，schema 中 lemma 均指 facere
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 28. `struct` · order 24 · 做·产生 · 起始批次

- **spelling** `struct`　**sourceLang** Latin
- **originForm** `struere（建造）；分词 structus`
- **coreImage** 建造·堆叠　**family** `action-making`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 29. `man` · order 25 · 做·产生 · 起始批次

- **spelling** `man`　**sourceLang** Latin
- **originForm** `manus（手）`
- **coreImage** 手　**family** `action-making`
- **homographs** man(maneo 停留·恒在) —— 见 man-stay；man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy；man(mano 流淌·漫溢) —— 见 man-flow
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 30. `man-crazy` · order 25 · 变化·状态 · M#9

- **spelling** `man`　**sourceLang** Ancient Greek
- **originForm** `μαίνομαι / μανία / μανικός`
- **coreImage** 疯狂·狂乱　**family** `change-state`
- **homographs** man(maneo 停留·恒在) —— 见 man-stay；man(mano 流淌·漫溢) —— 见 man-flow；man(manus 手) —— 见 man
- **verificationNote** 待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）
- **重点** 待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 31. `man-flow` · order 25 · 变化·状态 · M#10

- **spelling** `man`　**sourceLang** Latin
- **originForm** `mano / mānātus`
- **coreImage** 流淌·漫溢　**family** `change-state`
- **homographs** man(maneo 停留·恒在) —— 见 man-stay；man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy；man(manus 手) —— 见 man
- **verificationNote** 待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）
- **重点** 待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 32. `man-stay` · order 25 · 变化·状态 · M#11

- **spelling** `man`　**sourceLang** Latin
- **originForm** `maneo / mansus`
- **coreImage** 停留·恒在　**family** `change-state`
- **homographs** man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy；man(mano 流淌·漫溢) —— 见 man-flow；man(manus 手) —— 见 man
- **verificationNote** 待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）
- **重点** 待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 33. `op` · order 26 · 做·产生 · 起始批次

- **spelling** `op`　**sourceLang** Latin
- **originForm** `opus, operis（工作）`
- **coreImage** 劳动　**family** `action-making`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 34. `port` · order 27 · 运动·力量 · 起始批次

- **spelling** `port`　**sourceLang** Latin
- **originForm** `portāre（搬运）`
- **coreImage** 搬运　**family** `movement-force`
- **homographs** port(porta 门) —— 见 porta
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 35. `porta` · order 27 · 结构·身体 · 起始批次

- **spelling** `port`　**sourceLang** Latin
- **originForm** `porta（门）`
- **coreImage** 门　**family** `structure-body`
- **homographs** port(portāre 搬运) —— 见 port
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 36. `duct` · order 28 · 运动·力量 · 起始批次

- **spelling** `duct`　**sourceLang** Latin
- **originForm** `dūcere（引导）；分词 ductus`
- **coreImage** 引导　**family** `movement-force`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 37. `gress` · order 29 · 运动·力量 · 起始批次

- **spelling** `gress`　**sourceLang** Latin
- **originForm** `gradī（行走）；分词 gressus`
- **coreImage** 行走　**family** `movement-force`
- **homographs** —
- **verificationNote** grad(gredi 现在词干) 与 gress(完成词干) 同族
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 38. `tract` · order 30 · 运动·力量 · 起始批次

- **spelling** `tract`　**sourceLang** Latin
- **originForm** `trahere（拉、拖）；分词 tractus`
- **coreImage** 拉·拖　**family** `movement-force`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 39. `pel` · order 31 · 运动·力量 · 起始批次

- **spelling** `pel`　**sourceLang** Latin
- **originForm** `pellere（推动）；分词 pulsus`
- **coreImage** 推动　**family** `movement-force`
- **homographs** —
- **verificationNote** pel(现在词干) 与 puls(完成词干) 同族，词素 lemma 均为 pellere
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 40. `mit` · order 32 · 运动·力量 · 起始批次

- **spelling** `mit`　**sourceLang** Latin
- **originForm** `mittere（发送）；分词 missus`
- **coreImage** 发送　**family** `movement-force`
- **homographs** mit(μίτος 丝线·经纬) —— 见 mit-thread
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 41. `mit-thread` · order 32 · 结构·身体 · M#58

- **spelling** `mit`　**sourceLang** Ancient Greek
- **originForm** `μίτος`
- **coreImage** 丝线·经纬　**family** `structure-body`
- **homographs** mit(mittere 发送) —— 见 mit
- **verificationNote** 待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）
- **重点** 待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 42. `vers` · order 33 · 变化·状态 · 起始批次

- **spelling** `vers`　**sourceLang** Latin
- **originForm** `vertere（转动）；分词 versus`
- **coreImage** 转动　**family** `change-state`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 43. `rupt` · order 34 · 变化·状态 · 起始批次

- **spelling** `rupt`　**sourceLang** Latin
- **originForm** `rumpere（打破）；分词 ruptus`
- **coreImage** 破裂　**family** `change-state`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 44. `form` · order 35 · 变化·状态 · 起始批次

- **spelling** `form`　**sourceLang** Latin
- **originForm** `fōrma（形状）`
- **coreImage** 形状　**family** `change-state`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 45. `press` · order 36 · 变化·状态 · 起始批次

- **spelling** `press`　**sourceLang** Latin
- **originForm** `premere（压）；分词 pressus`
- **coreImage** 按压　**family** `change-state`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 46. `pend` · order 37 · 变化·状态 · 起始批次

- **spelling** `pend`　**sourceLang** Latin
- **originForm** `pendēre（悬挂）`
- **coreImage** 悬挂　**family** `change-state`
- **homographs** pend(pendere 称量·支付) —— 见 pend-body
- **verificationNote** 已按同形异义与 pend-body 分列；待 B 核验两 pend 是否同源同动词，若证实同源再合并
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 47. `cess` · order 38 · 变化·状态 · 起始批次

- **spelling** `cess`　**sourceLang** Latin
- **originForm** `cēdere（行走、让步）；分词 cessus`
- **coreImage** 行走·退让　**family** `change-state`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 48. `scrib` · order 39 · 结构·身体 · 起始批次

- **spelling** `scrib`　**sourceLang** Latin
- **originForm** `scrībere（书写）；分词 scriptus`
- **coreImage** 书写　**family** `structure-body`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 49. `spir` · order 40 · 结构·身体 · 起始批次

- **spelling** `spir`　**sourceLang** Latin
- **originForm** `spirāre（呼吸）`
- **coreImage** 呼吸　**family** `structure-body`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 50. `pend-body` · order 41 · 结构·身体 · 起始批次

- **spelling** `pend`　**sourceLang** Latin
- **originForm** `pendere（称量、支付）`
- **coreImage** 称量·支出　**family** `structure-body`
- **homographs** pend(pendēre 悬挂) —— 见 pend
- **verificationNote** 已决策与 #37 pend 分列（同形异义）；待 B 核验是否同源同动词
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 51. `card` · order 42 · 结构·身体 · 起始批次

- **spelling** `card`　**sourceLang** Ancient Greek
- **originForm** `kardia（心脏）`
- **coreImage** 心脏　**family** `structure-body`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 52. `corp` · order 43 · 结构·身体 · 起始批次

- **spelling** `corp`　**sourceLang** Latin
- **originForm** `corpus, corporis（身体）`
- **coreImage** 躯体　**family** `structure-body`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 53. `nas` · order 44 · 结构·身体 · 起始批次

- **spelling** `nas`　**sourceLang** Latin
- **originForm** `nāsus（鼻子）`
- **coreImage** 鼻子　**family** `structure-body`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 54. `aqu` · order 45 · 自然 · 起始批次

- **spelling** `aqu`　**sourceLang** Latin
- **originForm** `aqua（水）`
- **coreImage** 水　**family** `nature`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 55. `terr` · order 46 · 自然 · 起始批次

- **spelling** `terr`　**sourceLang** Latin
- **originForm** `terra（土地）`
- **coreImage** 土地　**family** `nature`
- **homographs** terr(terrēre 恐吓) —— 见 terre
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 56. `terre` · order 46 · 变化·状态 · 起始批次

- **spelling** `terr`　**sourceLang** Latin
- **originForm** `terrēre（恐吓）`
- **coreImage** 恐吓　**family** `change-state`
- **homographs** terr(terra 土地) —— 见 terr
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 57. `phon` · order 47 · 自然 · 起始批次

- **spelling** `phon`　**sourceLang** Ancient Greek
- **originForm** `phōnē（声音、语音）`
- **coreImage** 声音　**family** `nature`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 58. `chron` · order 48 · 自然 · 起始批次

- **spelling** `chron`　**sourceLang** Ancient Greek
- **originForm** `khronos（时间）`
- **coreImage** 时间　**family** `nature`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 59. `path` · order 49 · 自然 · 起始批次

- **spelling** `path`　**sourceLang** Ancient Greek
- **originForm** `pathos（感受、痛苦）`
- **coreImage** 感受·受苦　**family** `nature`
- **homographs** path(pathein 感受) 与 path(pathos 疾病) 语域不同
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 60. `luc` · order 50 · 自然 · 起始批次

- **spelling** `luc`　**sourceLang** Latin
- **originForm** `lūx, lūcis（光）`
- **coreImage** 光　**family** `nature`
- **homographs** —
- **verificationNote** （起始批次，未附核验记录）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 61. `bio` · order 51 · 出生·起源 · B#16

- **spelling** `bio`　**sourceLang** Ancient Greek
- **originForm** `βιόω / βίος / βιωτός`
- **coreImage** 生命·活物　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 62. `pater` · order 52 · 出生·起源 · P#37

- **spelling** `pater`　**sourceLang** Latin
- **originForm** `pater / patris`
- **coreImage** 父亲·祖先　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 63. `gam` · order 53 · 出生·起源 · G#3

- **spelling** `gam`　**sourceLang** Ancient Greek
- **originForm** `γάμος / γαμέω / γαμέτης`
- **coreImage** 婚配·结合　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 64. `speir` · order 54 · 出生·起源 · S#141

- **spelling** `speir`　**sourceLang** Ancient Greek
- **originForm** `σπείρω / σπαρτός, σπορά / σποράς`
- **coreImage** 播种·撒种　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 65. `treph` · order 55 · 出生·起源 · T#83

- **spelling** `treph`　**sourceLang** Ancient Greek
- **originForm** `τρέφω / τροφός`
- **coreImage** 哺育·生长　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 66. `gyn` · order 56 · 出生·起源 · G#51

- **spelling** `gyn`　**sourceLang** Ancient Greek
- **originForm** `γυνή`
- **coreImage** 女性·母体　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 67. `andr` · order 57 · 出生·起源 · A#54

- **spelling** `andr`　**sourceLang** Ancient Greek
- **originForm** `ἀνήρ / ἀνδρότης`
- **coreImage** 雄性·男子　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 68. `vir` · order 58 · 出生·起源 · V#50

- **spelling** `vir`　**sourceLang** Latin
- **originForm** `vir`
- **coreImage** 丈夫·勇士　**family** `birth-origin`
- **homographs** vir(vīrus 毒液·毒害) —— 见 vir-venom；vir(vireo 青绿·草色) —— 见 vir-green
- **verificationNote** 待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源
- **重点** 待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 69. `vir-green` · order 58 · 自然 · V#51

- **spelling** `vir`　**sourceLang** Latin
- **originForm** `vireo`
- **coreImage** 青绿·草色　**family** `nature`
- **homographs** vir(vir 丈夫·勇士) —— 见 vir；vir(vīrus 毒液·毒害) —— 见 vir-venom
- **verificationNote** 待 B 核验：与 vir(男人) 异源
- **重点** 待 B 核验：与 vir(男人) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 70. `vir-venom` · order 58 · 变化·状态 · V#52

- **spelling** `vir`　**sourceLang** Latin
- **originForm** `vīrus`
- **coreImage** 毒液·毒害　**family** `change-state`
- **homographs** vir(vir 丈夫·勇士) —— 见 vir；vir(vireo 青绿·草色) —— 见 vir-green
- **verificationNote** 待 B 核验：与 vir(男人) 异源
- **重点** 待 B 核验：与 vir(男人) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 71. `blast` · order 59 · 出生·起源 · B#17

- **spelling** `blast`　**sourceLang** Ancient Greek
- **originForm** `βλασταίνω / βλαστός / βλάστημα`
- **coreImage** 胚芽·萌发　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 72. `homin` · order 60 · 出生·起源 · H#50

- **spelling** `homin`　**sourceLang** Latin
- **originForm** `homo / hominis`
- **coreImage** 人类·众人　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 73. `oo` · order 61 · 出生·起源 · O#50

- **spelling** `oo`　**sourceLang** Ancient Greek
- **originForm** `ᾠόν`
- **coreImage** 卵·蛋　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 74. `heb` · order 62 · 出生·起源 · H#10

- **spelling** `heb`　**sourceLang** Ancient Greek
- **originForm** `ἥβη / ἡβητικός / ἔφηβος`
- **coreImage** 青春·少年　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 75. `nutri` · order 63 · 出生·起源 · N#56

- **spelling** `nutri`　**sourceLang** Latin
- **originForm** `nutrio`
- **coreImage** 养育·滋养　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 76. `ov` · order 64 · 出生·起源 · O#88

- **spelling** `ov`　**sourceLang** Latin
- **originForm** `ovum`
- **coreImage** 鸟卵·蛋　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 77. `cresc` · order 65 · 出生·起源 · C#121

- **spelling** `cresc`　**sourceLang** Latin
- **originForm** `cresco`
- **coreImage** 生长·壮大　**family** `birth-origin`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 78. `ger` · order 66 · 出生·起源 · G#16

- **spelling** `ger`　**sourceLang** Ancient Greek
- **originForm** `γέρων / γηράσκω`
- **coreImage** 老迈·长老　**family** `birth-origin`
- **homographs** ger(gero 承担·携带) —— 见 ger-bear
- **verificationNote** 待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源
- **重点** 待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 79. `ger-bear` · order 66 · 运动·力量 · G#17

- **spelling** `ger`　**sourceLang** Latin
- **originForm** `gero / gestus`
- **coreImage** 承担·携带　**family** `movement-force`
- **homographs** ger(γέρων 老迈·长老) —— 见 ger
- **verificationNote** 待 B 核验：与 gerōn(老) 异源
- **重点** 待 B 核验：与 gerōn(老) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 80. `leg` · order 67 · 知识·思维 · L#23

- **spelling** `leg`　**sourceLang** Latin
- **originForm** `legere`
- **coreImage** 拣选·阅读　**family** `knowledge-thought`
- **homographs** leg(λέγω 言说·陈述) —— 见 leg-say；leg(lex 法律·规则) —— 见 leg-law；leg(lego 遣使·委派) —— 见 leg-send
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 81. `leg-law` · order 67 · 真理·词语 · L#24

- **spelling** `leg`　**sourceLang** Latin
- **originForm** `lex / legis`
- **coreImage** 法律·规则　**family** `truth-words`
- **homographs** leg(legere 拣选·阅读) —— 见 leg；leg(λέγω 言说·陈述) —— 见 leg-say；leg(lego 遣使·委派) —— 见 leg-send
- **verificationNote** 待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源
- **重点** 待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 82. `leg-say` · order 67 · 说·称呼 · L#22

- **spelling** `leg`　**sourceLang** Ancient Greek
- **originForm** `λέγω / λέγεσθαι / λεκτός`
- **coreImage** 言说·陈述　**family** `speech-naming`
- **homographs** leg(legere 拣选·阅读) —— 见 leg；leg(lex 法律·规则) —— 见 leg-law；leg(lego 遣使·委派) —— 见 leg-send
- **verificationNote** 待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源
- **重点** 待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 83. `leg-send` · order 67 · 做·产生 · L#25

- **spelling** `leg`　**sourceLang** Latin
- **originForm** `lego / legis`
- **coreImage** 遣使·委派　**family** `action-making`
- **homographs** leg(legere 拣选·阅读) —— 见 leg；leg(λέγω 言说·陈述) —— 见 leg-say；leg(lex 法律·规则) —— 见 leg-law
- **verificationNote** 待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源
- **重点** 待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 84. `cur` · order 68 · 知识·思维 · C#139

- **spelling** `cur`　**sourceLang** Latin
- **originForm** `cūra / curare`
- **coreImage** 挂念·照料　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 85. `quer` · order 69 · 知识·思维 · Q#10

- **spelling** `quer`　**sourceLang** Latin
- **originForm** `quaero / quaesītus`
- **coreImage** 追问·搜寻　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 86. `meter` · order 70 · 知识·思维 · M#39

- **spelling** `meter`　**sourceLang** Ancient Greek
- **originForm** `μέτρον`
- **coreImage** 度量·标尺　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 87. `numer` · order 71 · 知识·思维 · N#54

- **spelling** `numer`　**sourceLang** Latin
- **originForm** `numerus`
- **coreImage** 数目·计数　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 88. `quadr` · order 72 · 知识·思维 · Q#2

- **spelling** `quadr`　**sourceLang** Latin
- **originForm** `quattuor`
- **coreImage** 四·四角　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 89. `crit` · order 73 · 知识·思维 · C#126

- **spelling** `crit`　**sourceLang** Ancient Greek
- **originForm** `κρίνω / κρίσις / κρίμα`
- **coreImage** 甄别·分辨　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 90. `un` · order 74 · 知识·思维 · U#10

- **spelling** `un`　**sourceLang** Latin
- **originForm** `ūnus / unius`
- **coreImage** 单一·合一　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 91. `norm` · order 75 · 知识·思维 · N#38

- **spelling** `norm`　**sourceLang** Latin
- **originForm** `norma`
- **coreImage** 曲尺·规范　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 92. `prim` · order 76 · 知识·思维 · P#194

- **spelling** `prim`　**sourceLang** Latin
- **originForm** `primus`
- **coreImage** 首先·初始　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 93. `simil` · order 77 · 知识·思维 · S#104

- **spelling** `simil`　**sourceLang** Latin
- **originForm** `simulo / similis`
- **coreImage** 相似·相像　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 94. `oneir` · order 78 · 知识·思维 · O#43

- **spelling** `oneir`　**sourceLang** Ancient Greek
- **originForm** `ὄνειρος / ὀνειρώσσω / ὀνείρωξις`
- **coreImage** 梦境·幻象　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 95. `psych` · order 79 · 知识·思维 · P#223

- **spelling** `psych`　**sourceLang** Ancient Greek
- **originForm** `ψύχω / ψυχή / ψυχικός`
- **coreImage** 心魂·精神　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 96. `vol` · order 80 · 知识·思维 · V#64

- **spelling** `vol`　**sourceLang** Latin
- **originForm** `voluntas / volo`
- **coreImage** 意志·心愿　**family** `knowledge-thought`
- **homographs** vol(volo 飞翔·滑翔) —— 见 vol-fly
- **verificationNote** 待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源
- **重点** 待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 97. `vol-fly` · order 80 · 运动·力量 · V#63

- **spelling** `vol`　**sourceLang** Latin
- **originForm** `volo`
- **coreImage** 飞翔·滑翔　**family** `movement-force`
- **homographs** vol(voluntas 意志·心愿) —— 见 vol
- **verificationNote** 待 B 核验：与 vol-will(voluntas) 异源
- **重点** 待 B 核验：与 vol-will(voluntas) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 98. `dipl` · order 81 · 知识·思维 · D#34

- **spelling** `dipl`　**sourceLang** Ancient Greek
- **originForm** `διπλόος / δίπλωμα`
- **coreImage** 双倍·对折　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 99. `phren` · order 82 · 知识·思维 · P#94

- **spelling** `phren`　**sourceLang** Ancient Greek
- **originForm** `φρήν`
- **coreImage** 心·心智　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 100. `soph` · order 83 · 知识·思维 · S#129

- **spelling** `soph`　**sourceLang** Ancient Greek
- **originForm** `σοφός / σοφία / σόφισμα`
- **coreImage** 智慧·巧智　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

