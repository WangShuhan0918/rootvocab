# 词根骨干核验表 · 第 2 批 / 共 3 批

| | |
| --- | --- |
| 生成 | `npx tsx scripts/draft-root-definitions.ts`（Pipeline B-2，勿在核验后重跑，会覆盖订正） |
| 切分 | 全量 300 条按教学 order 升序排列，第 101–200 条 |
| 本批 | order 84–170 · 100 条（起始批次 0 + 扩容 100）|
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

- 无批次级特别标记。
- `plan`（P#123）：待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源
- `plan-wander`（P#122）：待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符
- `pand`（P#20）：待 B 核验：分词 passus 与 pati 的 passus 同形但异源
- `graph`（G#41）：待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）
- `gramm`（G#38）：待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定
- `can-dog`（C#14）：待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源
- `can-reed`（C#15）：待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源
- `the`（T#47）：待 B 核验：与 the-god(Theos) 异源
- `the-god`（T#46）：待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源
- `lab`（L#2）：待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源
- `ag`（A#24）：待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源
- `ag-lead`（A#25）：待 B 核验：与 ag-do(agere) 是否同源
- `jac`（J#3）：待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源
- `jac-lie`（J#2）：待 B 核验：与 jac-cast(iacere) 异源
- `st`（S#164）：待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源
- `st-stand`（S#165）：待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源
- `hed`（H#11）：待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源
- `hed-sweet`（H#12）：待 B 核验：与 hed-sit 异源
- `sed`（S#57）：待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- `sed-calm`（S#56）：待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- `ten-stretch`（T#24）：待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源

## 条目

### 101. `gno` · order 84 · 知识·思维 · G#34

- **spelling** `gno`　**sourceLang** Ancient Greek
- **originForm** `γιγνώσκω / γνῶναι, γνωτός / γνωστός`
- **coreImage** 认识·知晓　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 102. `hept` · order 85 · 知识·思维 · H#25

- **spelling** `hept`　**sourceLang** Ancient Greek
- **originForm** `ἑπτά`
- **coreImage** 七·七重　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 103. `ali` · order 86 · 知识·思维 · A#35

- **spelling** `ali`　**sourceLang** Latin
- **originForm** `alius / alter`
- **coreImage** 其他·异己　**family** `knowledge-thought`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 104. `morph` · order 87 · 看·出现 · M#73

- **spelling** `morph`　**sourceLang** Ancient Greek
- **originForm** `μορφή`
- **coreImage** 塑形·模样　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 105. `chro` · order 88 · 看·出现 · C#65

- **spelling** `chro`　**sourceLang** Ancient Greek
- **originForm** `χρῶμα`
- **coreImage** 颜色·染　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 106. `cycl` · order 89 · 看·出现 · C#145

- **spelling** `cycl`　**sourceLang** Ancient Greek
- **originForm** `κύκλος / κυκλικός`
- **coreImage** 圆环·循环　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 107. `plan` · order 90 · 看·出现 · P#123

- **spelling** `plan`　**sourceLang** Latin
- **originForm** `plānus`
- **coreImage** 平坦·平面　**family** `sight-appearance`
- **homographs** plan(πλάνος, πλανάομαι 漂泊·迷途) —— 见 plan-wander
- **verificationNote** 待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源
- **重点** 待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 108. `plan-wander` · order 90 · 运动·力量 · P#122

- **spelling** `plan`　**sourceLang** Ancient Greek
- **originForm** `πλάνος, πλανάομαι / πλανάω / πλανητός`
- **coreImage** 漂泊·迷途　**family** `movement-force`
- **homographs** plan(plānus 平坦·平面) —— 见 plan
- **verificationNote** 待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符
- **重点** 待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 109. `umbr` · order 91 · 看·出现 · U#9

- **spelling** `umbr`　**sourceLang** Latin
- **originForm** `umbra`
- **coreImage** 阴影·遮蔽　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 110. `ops` · order 92 · 看·出现 · O#58

- **spelling** `ops`　**sourceLang** Ancient Greek
- **originForm** `ὄψομαι / ὀπτός / ὀπτικός`
- **coreImage** 眼睛·目光　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 111. `xanth` · order 93 · 看·出现 · X#2

- **spelling** `xanth`　**sourceLang** Ancient Greek
- **originForm** `ξανθός / ξανθότης`
- **coreImage** 金黄·黄色　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 112. `monstra` · order 94 · 看·出现 · M#67

- **spelling** `monstra`　**sourceLang** Latin
- **originForm** `monstro`
- **coreImage** 展示·警示　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 113. `scot` · order 95 · 看·出现 · S#47

- **spelling** `scot`　**sourceLang** Ancient Greek
- **originForm** `σκότος / σκοταῖος`
- **coreImage** 黑暗·幽暗　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 114. `melan` · order 96 · 看·出现 · M#22

- **spelling** `melan`　**sourceLang** Ancient Greek
- **originForm** `μέλας / μελανότης`
- **coreImage** 黑色·幽暗　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 115. `actin` · order 97 · 看·出现 · A#14

- **spelling** `actin`　**sourceLang** Ancient Greek
- **originForm** `ἀκτίς`
- **coreImage** 射线·光束　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 116. `crypt` · order 98 · 看·出现 · C#132

- **spelling** `crypt`　**sourceLang** Ancient Greek
- **originForm** `κρύπτω / κρυπτός`
- **coreImage** 隐藏·秘密　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 117. `color` · order 99 · 看·出现 · C#95

- **spelling** `color`　**sourceLang** Latin
- **originForm** `color`
- **coreImage** 色彩·染色　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 118. `gyr` · order 100 · 看·出现 · G#52

- **spelling** `gyr`　**sourceLang** Ancient Greek
- **originForm** `γῦρος / γυρός`
- **coreImage** 圆环·旋环　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 119. `pand` · order 101 · 看·出现 · P#20

- **spelling** `pand`　**sourceLang** Latin
- **originForm** `pando / pansus / passus`
- **coreImage** 摊开·铺展　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验：分词 passus 与 pati 的 passus 同形但异源
- **重点** 待 B 核验：分词 passus 与 pati 的 passus 同形但异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 120. `sema` · order 102 · 看·出现 · S#63

- **spelling** `sema`　**sourceLang** Ancient Greek
- **originForm** `σῆμα`
- **coreImage** 标志·征象　**family** `sight-appearance`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 121. `spond` · order 103 · 真理·词语 · S#158

- **spelling** `spond`　**sourceLang** Latin
- **originForm** `spondeo / sponsus`
- **coreImage** 许诺·担保　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 122. `graph` · order 104 · 真理·词语 · G#41

- **spelling** `graph`　**sourceLang** Ancient Greek
- **originForm** `γράφω / γραφικός / γραφή`
- **coreImage** 书写·描画　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）
- **重点** 待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 123. `judic` · order 105 · 真理·词语 · J#8

- **spelling** `judic`　**sourceLang** Latin
- **originForm** `iudex / iūdicis`
- **coreImage** 审判·裁断　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 124. `gramm` · order 106 · 真理·词语 · G#38

- **spelling** `gramm`　**sourceLang** Ancient Greek
- **originForm** `γράφω / γράμμα / γραμματικός`
- **coreImage** 文字·字迹　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定
- **重点** 待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 125. `liber` · order 107 · 真理·词语 · L#34

- **spelling** `liber`　**sourceLang** Latin
- **originForm** `liber / liberare`
- **coreImage** 自由·解放　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 126. `bibl` · order 108 · 真理·词语 · B#15

- **spelling** `bibl`　**sourceLang** Ancient Greek
- **originForm** `βίβλος / βιβλίον`
- **coreImage** 书卷·典籍　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 127. `cred` · order 109 · 真理·词语 · C#119

- **spelling** `cred`　**sourceLang** Latin
- **originForm** `credo / creditus`
- **coreImage** 相信·信赖　**family** `truth-words`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 128. `can` · order 110 · 说·称呼 · C#16

- **spelling** `can`　**sourceLang** Latin
- **originForm** `cano / cantus`
- **coreImage** 高歌·鸣唱　**family** `speech-naming`
- **homographs** can(canis 犬·忠犬) —— 见 can-dog；can(κάννα 芦苇·管) —— 见 can-reed
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 129. `can-dog` · order 110 · 自然 · C#14

- **spelling** `can`　**sourceLang** Latin
- **originForm** `canis`
- **coreImage** 犬·忠犬　**family** `nature`
- **homographs** can(cano 高歌·鸣唱) —— 见 can；can(κάννα 芦苇·管) —— 见 can-reed
- **verificationNote** 待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源
- **重点** 待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 130. `can-reed` · order 110 · 自然 · C#15

- **spelling** `can`　**sourceLang** Ancient Greek
- **originForm** `κάννα / κανών`
- **coreImage** 芦苇·管　**family** `nature`
- **homographs** can(cano 高歌·鸣唱) —— 见 can；can(canis 犬·忠犬) —— 见 can-dog
- **verificationNote** 待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源
- **重点** 待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 131. `onym` · order 111 · 说·称呼 · O#49

- **spelling** `onym`　**sourceLang** Ancient Greek
- **originForm** `ὄνυμα`
- **coreImage** 名字·称号　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 132. `liter` · order 112 · 说·称呼 · L#46

- **spelling** `liter`　**sourceLang** Latin
- **originForm** `littera`
- **coreImage** 字母·文句　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 133. `son` · order 113 · 说·称呼 · S#128

- **spelling** `son`　**sourceLang** Latin
- **originForm** `sonus`
- **coreImage** 声响·鸣响　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 134. `nunci` · order 114 · 说·称呼 · N#55

- **spelling** `nunci`　**sourceLang** Latin
- **originForm** `nuntius`
- **coreImage** 通报·宣告　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 135. `not` · order 115 · 说·称呼 · N#41

- **spelling** `not`　**sourceLang** Latin
- **originForm** `noto`
- **coreImage** 标记·注记　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 136. `lingu` · order 116 · 说·称呼 · L#41

- **spelling** `lingu`　**sourceLang** Latin
- **originForm** `lingua`
- **coreImage** 舌头·语言　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 137. `gloss` · order 117 · 说·称呼 · G#28

- **spelling** `gloss`　**sourceLang** Ancient Greek
- **originForm** `γλῶσσα / γλωττίς`
- **coreImage** 舌头·方言　**family** `speech-naming`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 138. `hab` · order 118 · 做·产生 · H#2

- **spelling** `hab`　**sourceLang** Latin
- **originForm** `habeo / habitus / habitare`
- **coreImage** 握有·安居　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 139. `par` · order 119 · 做·产生 · P#23

- **spelling** `par`　**sourceLang** Latin
- **originForm** `paro`
- **coreImage** 备办·筹措　**family** `action-making`
- **homographs** par(par 均等·对等) —— 见 par-equal
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 140. `par-equal` · order 119 · 知识·思维 · P#22

- **spelling** `par`　**sourceLang** Latin
- **originForm** `par`
- **coreImage** 均等·对等　**family** `knowledge-thought`
- **homographs** par(paro 备办·筹措) —— 见 par
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 141. `erg` · order 120 · 做·产生 · E#30

- **spelling** `erg`　**sourceLang** Ancient Greek
- **originForm** `ϝέργον / έργον / ἐργάτης`
- **coreImage** 做工·做功　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 142. `caed` · order 121 · 做·产生 · C#4

- **spelling** `caed`　**sourceLang** Latin
- **originForm** `caedo / caesus`
- **coreImage** 砍伐·杀　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 143. `the` · order 122 · 做·产生 · T#47

- **spelling** `the`　**sourceLang** Ancient Greek
- **originForm** `τίθημι / θετός / θετικός`
- **coreImage** 放置·摆定　**family** `action-making`
- **homographs** the(θεός 神明·神性) —— 见 the-god
- **verificationNote** 待 B 核验：与 the-god(Theos) 异源
- **重点** 待 B 核验：与 the-god(Theos) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 144. `the-god` · order 122 · 出生·起源 · T#46

- **spelling** `the`　**sourceLang** Ancient Greek
- **originForm** `θεός`
- **coreImage** 神明·神性　**family** `birth-origin`
- **homographs** the(τίθημι 放置·摆定) —— 见 the
- **verificationNote** 待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源
- **重点** 待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 145. `domin` · order 123 · 做·产生 · D#41

- **spelling** `domin`　**sourceLang** Latin
- **originForm** `dominus / domus`
- **coreImage** 主宰·统治　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 146. `arch` · order 124 · 做·产生 · A#72

- **spelling** `arch`　**sourceLang** Ancient Greek
- **originForm** `ἄρχω / ἄρχων / ἀρχή`
- **coreImage** 统治·起始　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 147. `lab` · order 125 · 做·产生 · L#2

- **spelling** `lab`　**sourceLang** Ancient Greek
- **originForm** `λαμβάνω / λῆψις / λῆμμα`
- **coreImage** 抓取·握住　**family** `action-making`
- **homographs** lab(labor 滑落·失足) —— 见 lab-slip
- **verificationNote** 待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源
- **重点** 待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 148. `lab-slip` · order 125 · 运动·力量 · L#3

- **spelling** `lab`　**sourceLang** Latin
- **originForm** `labor / lapsus`
- **coreImage** 滑落·失足　**family** `movement-force`
- **homographs** lab(λαμβάνω 抓取·握住) —— 见 lab
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 149. `typ` · order 126 · 做·产生 · T#107

- **spelling** `typ`　**sourceLang** Ancient Greek
- **originForm** `τύπτω / τύπος / τυπικός`
- **coreImage** 印记·模型　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 150. `mand` · order 127 · 做·产生 · M#13

- **spelling** `mand`　**sourceLang** Latin
- **originForm** `mando / mandātus`
- **coreImage** 托付·下令　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 151. `tem` · order 128 · 做·产生 · T#21

- **spelling** `tem`　**sourceLang** Ancient Greek
- **originForm** `τέμνω / τομός / τόμος`
- **coreImage** 切割·切分　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 152. `trunc` · order 129 · 做·产生 · T#100

- **spelling** `trunc`　**sourceLang** Latin
- **originForm** `truncare / truncus`
- **coreImage** 截断·砍去　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 153. `phag` · order 130 · 做·产生 · P#76

- **spelling** `phag`　**sourceLang** Ancient Greek
- **originForm** `φαγεῖν / φαγία`
- **coreImage** 吞食·噬　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 154. `cracy` · order 131 · 做·产生 · C#115

- **spelling** `cracy`　**sourceLang** Ancient Greek
- **originForm** `κράτος / κρατία`
- **coreImage** 统治·政体　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 155. `pon` · order 132 · 做·产生 · P#166

- **spelling** `pon`　**sourceLang** Latin
- **originForm** `pono / positus`
- **coreImage** 放置·安置　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 156. `pasc` · order 133 · 做·产生 · P#29

- **spelling** `pasc`　**sourceLang** Latin
- **originForm** `pasco / pāstus`
- **coreImage** 放牧·喂养　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 157. `tag` · order 134 · 做·产生 · T#5

- **spelling** `tag`　**sourceLang** Ancient Greek
- **originForm** `τάσσω / τακτός / τακτικός`
- **coreImage** 编排·整顿　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 158. `glyph` · order 135 · 做·产生 · G#32

- **spelling** `glyph`　**sourceLang** Ancient Greek
- **originForm** `γλύφω / γλυφή / γλυπτός`
- **coreImage** 雕刻·刻符　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 159. `ag` · order 136 · 做·产生 · A#24

- **spelling** `ag`　**sourceLang** Latin
- **originForm** `ago / actus`
- **coreImage** 驱动·作为　**family** `action-making`
- **homographs** ag(ἄγω 引导·带领) —— 见 ag-lead
- **verificationNote** 待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源
- **重点** 待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 160. `ag-lead` · order 136 · 做·产生 · A#25

- **spelling** `ag`　**sourceLang** Ancient Greek
- **originForm** `ἄγω / ἀγωγός`
- **coreImage** 引导·带领　**family** `action-making`
- **homographs** ag(ago 驱动·作为) —— 见 ag
- **verificationNote** 待 B 核验：与 ag-do(agere) 是否同源
- **重点** 待 B 核验：与 ag-do(agere) 是否同源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 161. `heg` · order 137 · 做·产生 · H#13

- **spelling** `heg`　**sourceLang** Ancient Greek
- **originForm** `ἄγω / ἡγέομαι / ἡγούμενος`
- **coreImage** 引领·霸权　**family** `action-making`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 162. `mov` · order 138 · 运动·力量 · M#75

- **spelling** `mov`　**sourceLang** Latin
- **originForm** `moveo / motus`
- **coreImage** 推动·移动　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 163. `tend` · order 139 · 运动·力量 · T#26

- **spelling** `tend`　**sourceLang** Latin
- **originForm** `tendo`
- **coreImage** 绷紧的弦　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 164. `jac` · order 140 · 运动·力量 · J#3

- **spelling** `jac`　**sourceLang** Latin
- **originForm** `jacio / iacio / iectus (jectus)`
- **coreImage** 投掷·抛出　**family** `movement-force`
- **homographs** jac(jaceo 躺卧·横陈) —— 见 jac-lie
- **verificationNote** 待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源
- **重点** 待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 165. `jac-lie` · order 140 · 运动·力量 · J#2

- **spelling** `jac`　**sourceLang** Latin
- **originForm** `jaceo`
- **coreImage** 躺卧·横陈　**family** `movement-force`
- **homographs** jac(jacio 投掷·抛出) —— 见 jac
- **verificationNote** 待 B 核验：与 jac-cast(iacere) 异源
- **重点** 待 B 核验：与 jac-cast(iacere) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 166. `bal` · order 141 · 运动·力量 · B#4

- **spelling** `bal`　**sourceLang** Ancient Greek
- **originForm** `βάλλω / βολή / βλῆμα`
- **coreImage** 投石·抛掷　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 167. `st` · order 142 · 运动·力量 · S#164

- **spelling** `st`　**sourceLang** Ancient Greek
- **originForm** `ἵστημι`
- **coreImage** 扶起·竖立　**family** `movement-force`
- **homographs** st(sto 站立·立定) —— 见 st-stand
- **verificationNote** 待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源
- **重点** 待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 168. `st-stand` · order 142 · 运动·力量 · S#165

- **spelling** `st`　**sourceLang** Latin
- **originForm** `sto / statuere / status`
- **coreImage** 站立·立定　**family** `movement-force`
- **homographs** st(ἵστημι 扶起·竖立) —— 见 st
- **verificationNote** 待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源
- **重点** 待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 169. `cad` · order 143 · 运动·力量 · C#3

- **spelling** `cad`　**sourceLang** Latin
- **originForm** `cado / casus`
- **coreImage** 坠落·跌倒　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 170. `sali` · order 144 · 运动·力量 · S#8

- **spelling** `sali`　**sourceLang** Latin
- **originForm** `salio / saltus`
- **coreImage** 腾跃·跳起　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 171. `rot` · order 145 · 运动·力量 · R#40

- **spelling** `rot`　**sourceLang** Latin
- **originForm** `rota / rotāre`
- **coreImage** 车轮·旋转　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 172. `ba` · order 146 · 运动·力量 · B#2

- **spelling** `ba`　**sourceLang** Ancient Greek
- **originForm** `βαίνω / βατός / βάσις`
- **coreImage** 踏步·行走　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 173. `trud` · order 147 · 运动·力量 · T#99

- **spelling** `trud`　**sourceLang** Latin
- **originForm** `trudo / trusus`
- **coreImage** 推挤·闯入　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 174. `grav` · order 148 · 运动·力量 · G#43

- **spelling** `grav`　**sourceLang** Latin
- **originForm** `gravis`
- **coreImage** 沉重·负重　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 175. `kine` · order 149 · 运动·力量 · K#5

- **spelling** `kine`　**sourceLang** Ancient Greek
- **originForm** `κινέω / κίνησις / κίνημα`
- **coreImage** 运动·启动　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 176. `quati` · order 150 · 运动·力量 · Q#9

- **spelling** `quati`　**sourceLang** Latin
- **originForm** `quatio`
- **coreImage** 摇动·震动　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 177. `here` · order 151 · 运动·力量 · H#27

- **spelling** `here`　**sourceLang** Latin
- **originForm** `haereo / haesus`
- **coreImage** 黏附·胶着　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 178. `merge` · order 152 · 运动·力量 · M#35

- **spelling** `merge`　**sourceLang** Latin
- **originForm** `mergo`
- **coreImage** 浸入·沉没　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 179. `bar` · order 153 · 运动·力量 · B#6

- **spelling** `bar`　**sourceLang** Ancient Greek
- **originForm** `βαρύς / βάρος`
- **coreImage** 重压·秤砣　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 180. `hod` · order 154 · 运动·力量 · H#46

- **spelling** `hod`　**sourceLang** Ancient Greek
- **originForm** `ὁδός`
- **coreImage** 道路·行程　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 181. `pter` · order 155 · 运动·力量 · P#225

- **spelling** `pter`　**sourceLang** Ancient Greek
- **originForm** `πτερόν / πτέρυξ / πτερίσκος`
- **coreImage** 翅膀·羽翼　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 182. `rhe` · order 156 · 运动·力量 · R#26

- **spelling** `rhe`　**sourceLang** Ancient Greek
- **originForm** `ῥέω / ῥυτός / ῥύσις`
- **coreImage** 流动·流淌　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 183. `migr` · order 157 · 运动·力量 · M#43

- **spelling** `migr`　**sourceLang** Latin
- **originForm** `migro`
- **coreImage** 迁徙·漂泊　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 184. `ori` · order 158 · 运动·力量 · O#73

- **spelling** `ori`　**sourceLang** Latin
- **originForm** `orior / ortus`
- **coreImage** 升起·发端　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 185. `und` · order 159 · 运动·力量 · U#13

- **spelling** `und`　**sourceLang** Latin
- **originForm** `unda`
- **coreImage** 波浪·起伏　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 186. `sparg` · order 160 · 运动·力量 · S#136

- **spelling** `sparg`　**sourceLang** Latin
- **originForm** `spargo`
- **coreImage** 撒播·飞溅　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 187. `volv` · order 161 · 运动·力量 · V#65

- **spelling** `volv`　**sourceLang** Latin
- **originForm** `volvo / volutus`
- **coreImage** 滚动·旋绕　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 188. `hed` · order 162 · 运动·力量 · H#11

- **spelling** `hed`　**sourceLang** Ancient Greek
- **originForm** `ἕδος / ἕδρα / ἕζομαι`
- **coreImage** 坐席·安坐　**family** `movement-force`
- **homographs** hed(ἥδομαι 甘甜·惬意) —— 见 hed-sweet
- **verificationNote** 待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源
- **重点** 待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 189. `hed-sweet` · order 162 · 知识·思维 · H#12

- **spelling** `hed`　**sourceLang** Ancient Greek
- **originForm** `ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης, σϝηδύς`
- **coreImage** 甘甜·惬意　**family** `knowledge-thought`
- **homographs** hed(ἕδος 坐席·安坐) —— 见 hed
- **verificationNote** 待 B 核验：与 hed-sit 异源
- **重点** 待 B 核验：与 hed-sit 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 190. `lev` · order 163 · 运动·力量 · L#33

- **spelling** `lev`　**sourceLang** Latin
- **originForm** `levare / levis`
- **coreImage** 举起·减轻　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 191. `sorb` · order 164 · 运动·力量 · S#131

- **spelling** `sorb`　**sourceLang** Latin
- **originForm** `sorbeo`
- **coreImage** 吸入·啜饮　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 192. `scand` · order 165 · 运动·力量 · S#28

- **spelling** `scand`　**sourceLang** Latin
- **originForm** `scando`
- **coreImage** 攀登·登爬　**family** `movement-force`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 193. `sed` · order 166 · 运动·力量 · S#57

- **spelling** `sed`　**sourceLang** Latin
- **originForm** `sedeo / sessus`
- **coreImage** 坐·安坐　**family** `movement-force`
- **homographs** sed(sedo 安定·镇静) —— 见 sed-calm
- **verificationNote** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **重点** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 194. `sed-calm` · order 166 · 变化·状态 · S#56

- **spelling** `sed`　**sourceLang** Latin
- **originForm** `sedo / sedatus`
- **coreImage** 安定·镇静　**family** `change-state`
- **homographs** sed(sedeo 坐·安坐) —— 见 sed
- **verificationNote** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **重点** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 195. `stell` · order 167 · 运动·力量 · S#173

- **spelling** `stell`　**sourceLang** Ancient Greek
- **originForm** `στέλλω / στάλσις / στολή`
- **coreImage** 派遣·整备　**family** `movement-force`
- **homographs** stell(stella 星辰·星光) —— 见 stell-star
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 196. `stell-star` · order 167 · 自然 · S#174

- **spelling** `stell`　**sourceLang** Latin
- **originForm** `stella`
- **coreImage** 星辰·星光　**family** `nature`
- **homographs** stell(στέλλω 派遣·整备) —— 见 stell
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 197. `ten` · order 168 · 变化·状态 · T#25

- **spelling** `ten`　**sourceLang** Latin
- **originForm** `teneo / tentus`
- **coreImage** 握住·守住　**family** `change-state`
- **homographs** ten(τείνω 拉伸·绷长) —— 见 ten-stretch
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 198. `ten-stretch` · order 168 · 运动·力量 · T#24

- **spelling** `ten`　**sourceLang** Ancient Greek
- **originForm** `τείνω / τόνος / τονικός`
- **coreImage** 拉伸·绷长　**family** `movement-force`
- **homographs** ten(teneo 握住·守住) —— 见 ten
- **verificationNote** 待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源
- **重点** 待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 199. `mod` · order 169 · 变化·状态 · M#61

- **spelling** `mod`　**sourceLang** Latin
- **originForm** `modus`
- **coreImage** 尺度·分寸　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 200. `plic` · order 170 · 变化·状态 · P#139

- **spelling** `plic`　**sourceLang** Latin
- **originForm** `plico / plicatus`
- **coreImage** 折叠·层叠　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

