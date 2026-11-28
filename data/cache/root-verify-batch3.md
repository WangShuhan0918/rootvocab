# 词根骨干核验表 · 第 3 批 / 共 3 批

| | |
| --- | --- |
| 生成 | `npx tsx scripts/draft-root-definitions.ts`（Pipeline B-2，勿在核验后重跑，会覆盖订正） |
| 切分 | 全量 300 条按教学 order 升序排列，第 201–300 条 |
| 本批 | order 171–257 · 100 条（起始批次 0 + 扩容 100）|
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
- `min`（M#49）：待 B 核验：与 min-jut(mīnēre) 异源
- `min-jut`（M#48）：待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源
- `poli`（P#158）：待 B 核验：polis(城) 与 polios(灰) 异源
- `poli-gray`（P#159）：待 B 核验：与 polis(城) 异源
- `later`（L#16）：待 B 核验：latus 兼有「宽阔/侧面」两义，此处取侧面
- `ser`（S#80）：待 B 核验：与 ser-sow 或为同动词(serere)异义项
- `ser-silk`（S#78）：待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源
- `ser-sow`（S#79）：待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义
- `gnath`（G#33）：待 B 核验：例词多为分类学名
- `dem`（D#16）：待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源
- `dem-build`（D#15）：待 B 核验：与 dem-people(dēmos) 异源
- `cal-beautiful`（C#5）：待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源
- `col`（C#92）：待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源
- `col-strain`（C#91）：待 B 核验：与 col-cultivate(colere) 是否同源
- `carp`（C#29）：待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- `carp-wrist`（C#30）：待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- `osm`（O#80）：待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源
- `osm-push`（O#81）：待 B 核验：与 osm-odor(ὀσμή) 异源
- `my`（M#83）：待 B 核验：与 my-shut(Greek muō) 异源
- `my-shut`（M#84）：待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源

## 条目

### 201. `pati` · order 171 · 变化·状态 · P#38

- **spelling** `pati`　**sourceLang** Latin
- **originForm** `patior / passus`
- **coreImage** 受苦·隐忍　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 202. `ly` · order 172 · 变化·状态 · L#58

- **spelling** `ly`　**sourceLang** Ancient Greek
- **originForm** `λύω / λυτός / λυτικός`
- **coreImage** 溶解·松解　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 203. `trep` · order 173 · 变化·状态 · T#82

- **spelling** `trep`　**sourceLang** Ancient Greek
- **originForm** `τρέπω / τρέψις / τροπικός`
- **coreImage** 转向·扭转　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 204. `min` · order 174 · 变化·状态 · M#49

- **spelling** `min`　**sourceLang** Latin
- **originForm** `minor / minus`
- **coreImage** 减少·缩小　**family** `change-state`
- **homographs** min(mineo 突出·耸立) —— 见 min-jut
- **verificationNote** 待 B 核验：与 min-jut(mīnēre) 异源
- **重点** 待 B 核验：与 min-jut(mīnēre) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 205. `min-jut` · order 174 · 结构·身体 · M#48

- **spelling** `min`　**sourceLang** Latin
- **originForm** `mineo`
- **coreImage** 突出·耸立　**family** `structure-body`
- **homographs** min(minor 减少·缩小) —— 见 min
- **verificationNote** 待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源
- **重点** 待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 206. `dur` · order 175 · 变化·状态 · D#56

- **spelling** `dur`　**sourceLang** Latin
- **originForm** `durus / durare`
- **coreImage** 坚硬·持久　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 207. `misc` · order 176 · 变化·状态 · M#55

- **spelling** `misc`　**sourceLang** Latin
- **originForm** `misceo / mixtus`
- **coreImage** 混合·掺杂　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 208. `lu` · order 177 · 变化·状态 · L#55

- **spelling** `lu`　**sourceLang** Latin
- **originForm** `luere / diluere / fluere`
- **coreImage** 洗涤·冲刷　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 209. `vari` · order 178 · 变化·状态 · V#11

- **spelling** `vari`　**sourceLang** Latin
- **originForm** `vario`
- **coreImage** 变化·多样　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 210. `tum` · order 179 · 变化·状态 · T#102

- **spelling** `tum`　**sourceLang** Latin
- **originForm** `tumeo`
- **coreImage** 肿胀·隆起　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 211. `ter` · order 180 · 变化·状态 · T#29

- **spelling** `ter`　**sourceLang** Latin
- **originForm** `tero / tritus`
- **coreImage** 磨·损耗　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 212. `oxy` · order 181 · 变化·状态 · O#90

- **spelling** `oxy`　**sourceLang** Ancient Greek
- **originForm** `ὀξύς`
- **coreImage** 尖锐·敏锐　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 213. `scler` · order 182 · 变化·状态 · S#42

- **spelling** `scler`　**sourceLang** Ancient Greek
- **originForm** `σκέλλω / σκληρός / σκληρότης`
- **coreImage** 硬化·僵硬　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 214. `turb` · order 183 · 变化·状态 · T#103

- **spelling** `turb`　**sourceLang** Latin
- **originForm** `turba`
- **coreImage** 搅乱·浑浊　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 215. `curv` · order 184 · 变化·状态 · C#141

- **spelling** `curv`　**sourceLang** Latin
- **originForm** `curvus / curvare`
- **coreImage** 弯曲·弧形　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 216. `frag` · order 185 · 变化·状态 · F#52

- **spelling** `frag`　**sourceLang** Latin
- **originForm** `frango / frāctus`
- **coreImage** 断裂·碎片　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 217. `mis` · order 186 · 变化·状态 · M#54

- **spelling** `mis`　**sourceLang** Ancient Greek
- **originForm** `μισέω / μῖσος`
- **coreImage** 憎恨·嫌恶　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 218. `stingu` · order 187 · 变化·状态 · S#188

- **spelling** `stingu`　**sourceLang** Latin
- **originForm** `stinguo`
- **coreImage** 熄灭·区隔　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 219. `iter` · order 188 · 变化·状态 · I#29

- **spelling** `iter`　**sourceLang** Latin
- **originForm** `iterum / itero`
- **coreImage** 重来·反复　**family** `change-state`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 220. `ped` · order 189 · 结构·身体 · P#45

- **spelling** `ped`　**sourceLang** Latin
- **originForm** `pes / pedis`
- **coreImage** 脚掌踏地　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 221. `haem` · order 190 · 结构·身体 · H#4

- **spelling** `haem`　**sourceLang** Ancient Greek
- **originForm** `αἷμα`
- **coreImage** 鲜血　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 222. `ordin` · order 191 · 结构·身体 · O#69

- **spelling** `ordin`　**sourceLang** Latin
- **originForm** `ōrdō / ordinis`
- **coreImage** 排列·序列　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 223. `centr` · order 192 · 结构·身体 · C#49

- **spelling** `centr`　**sourceLang** Ancient Greek
- **originForm** `κεντέω / κέντησις / κέντρον`
- **coreImage** 中心·圆心　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 224. `mer` · order 193 · 结构·身体 · M#33

- **spelling** `mer`　**sourceLang** Ancient Greek
- **originForm** `μείρομαι / μέρος`
- **coreImage** 切分·份额　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 225. `soma` · order 194 · 结构·身体 · S#125

- **spelling** `soma`　**sourceLang** Ancient Greek
- **originForm** `σῶμα`
- **coreImage** 躯体·肉身　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 226. `capit` · order 195 · 结构·身体 · C#19

- **spelling** `capit`　**sourceLang** Latin
- **originForm** `caput / capitis`
- **coreImage** 头颅·首要　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 227. `line` · order 196 · 结构·身体 · L#39

- **spelling** `line`　**sourceLang** Latin
- **originForm** `linea`
- **coreImage** 线条·直线　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 228. `dactyl` · order 197 · 结构·身体 · D#4

- **spelling** `dactyl`　**sourceLang** Ancient Greek
- **originForm** `δάκτυλος`
- **coreImage** 手指·脚趾　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 229. `oec` · order 198 · 结构·身体 · O#19

- **spelling** `oec`　**sourceLang** Ancient Greek
- **originForm** `ϝοῖκος / οἶκος`
- **coreImage** 家宅·居所　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 230. `loc` · order 199 · 结构·身体 · L#48

- **spelling** `loc`　**sourceLang** Latin
- **originForm** `locus / locare`
- **coreImage** 地点·场所　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 231. `cephal` · order 200 · 结构·身体 · C#51

- **spelling** `cephal`　**sourceLang** Ancient Greek
- **originForm** `κεφαλή`
- **coreImage** 头·脑壳　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 232. `oste` · order 201 · 结构·身体 · O#83

- **spelling** `oste`　**sourceLang** Ancient Greek
- **originForm** `ὀστέον / ὀστοῦν`
- **coreImage** 骨骼·骨架　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 233. `jung` · order 202 · 结构·身体 · J#10

- **spelling** `jung`　**sourceLang** Latin
- **originForm** `iungo / junctus`
- **coreImage** 连接·接合　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 234. `dent` · order 203 · 结构·身体 · D#20

- **spelling** `dent`　**sourceLang** Latin
- **originForm** `dens / dentis`
- **coreImage** 牙齿·咬合　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 235. `neur` · order 204 · 结构·身体 · N#23

- **spelling** `neur`　**sourceLang** Ancient Greek
- **originForm** `νεῦρον`
- **coreImage** 神经·筋腱　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 236. `poli` · order 205 · 结构·身体 · P#158

- **spelling** `poli`　**sourceLang** Ancient Greek
- **originForm** `πόλις / πολίτης / πολιτικός`
- **coreImage** 城邦·都市　**family** `structure-body`
- **homographs** poli(πολιός 灰白·斑白) —— 见 poli-gray
- **verificationNote** 待 B 核验：polis(城) 与 polios(灰) 异源
- **重点** 待 B 核验：polis(城) 与 polios(灰) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 237. `poli-gray` · order 205 · 看·出现 · P#159

- **spelling** `poli`　**sourceLang** Ancient Greek
- **originForm** `πολιός / πολιότης`
- **coreImage** 灰白·斑白　**family** `sight-appearance`
- **homographs** poli(πόλις 城邦·都市) —— 见 poli
- **verificationNote** 待 B 核验：与 polis(城) 异源
- **重点** 待 B 核验：与 polis(城) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 238. `cor` · order 206 · 结构·身体 · C#104

- **spelling** `cor`　**sourceLang** Latin
- **originForm** `cor / cordis`
- **coreImage** 心脏·心　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 239. `styl` · order 207 · 结构·身体 · S#204

- **spelling** `styl`　**sourceLang** Ancient Greek
- **originForm** `στῦλος / στυλόω`
- **coreImage** 石柱·支柱　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 240. `cyt` · order 208 · 结构·身体 · C#149

- **spelling** `cyt`　**sourceLang** Ancient Greek
- **originForm** `κύτος`
- **coreImage** 细胞·腔　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 241. `ot` · order 209 · 结构·身体 · O#87

- **spelling** `ot`　**sourceLang** Ancient Greek
- **originForm** `οὖς`
- **coreImage** 耳朵·听　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 242. `teg` · order 210 · 结构·身体 · T#18

- **spelling** `teg`　**sourceLang** Latin
- **originForm** `tego / tectus`
- **coreImage** 遮盖·屋顶　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 243. `later` · order 211 · 结构·身体 · L#16

- **spelling** `later`　**sourceLang** Latin
- **originForm** `latus / lateris`
- **coreImage** 侧身·旁侧　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验：latus 兼有「宽阔/侧面」两义，此处取侧面
- **重点** 待 B 核验：latus 兼有「宽阔/侧面」两义，此处取侧面
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 244. `carn` · order 212 · 结构·身体 · C#28

- **spelling** `carn`　**sourceLang** Latin
- **originForm** `caro / carnis`
- **coreImage** 肉身·血肉　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 245. `soci` · order 213 · 结构·身体 · S#118

- **spelling** `soci`　**sourceLang** Latin
- **originForm** `socius / socio`
- **coreImage** 同伴·结社　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 246. `corn` · order 214 · 结构·身体 · C#107

- **spelling** `corn`　**sourceLang** Latin
- **originForm** `cornū`
- **coreImage** 牛角·号角　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 247. `nephr` · order 215 · 结构·身体 · N#20

- **spelling** `nephr`　**sourceLang** Ancient Greek
- **originForm** `νεφρός`
- **coreImage** 肾脏　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 248. `stich` · order 216 · 结构·身体 · S#182

- **spelling** `stich`　**sourceLang** Ancient Greek
- **originForm** `στείχω / στίχος`
- **coreImage** 行列·诗行　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 249. `ser` · order 217 · 结构·身体 · S#80

- **spelling** `ser`　**sourceLang** Latin
- **originForm** `sero / sertus`
- **coreImage** 连缀·串接　**family** `structure-body`
- **homographs** ser(sero 播种·植栽) —— 见 ser-sow；ser(sērus 迟晚·滞后) —— 见 ser-late；ser(σήρ 蚕丝·绸) —— 见 ser-silk；ser(serum 乳清·浆水) —— 见 ser-whey
- **verificationNote** 待 B 核验：与 ser-sow 或为同动词(serere)异义项
- **重点** 待 B 核验：与 ser-sow 或为同动词(serere)异义项
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 250. `ser-late` · order 217 · 变化·状态 · S#82

- **spelling** `ser`　**sourceLang** Latin
- **originForm** `sērus`
- **coreImage** 迟晚·滞后　**family** `change-state`
- **homographs** ser(sero 连缀·串接) —— 见 ser；ser(sero 播种·植栽) —— 见 ser-sow；ser(σήρ 蚕丝·绸) —— 见 ser-silk；ser(serum 乳清·浆水) —— 见 ser-whey
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 251. `ser-silk` · order 217 · 自然 · S#78

- **spelling** `ser`　**sourceLang** Ancient Greek
- **originForm** `σήρ / σηρικός`
- **coreImage** 蚕丝·绸　**family** `nature`
- **homographs** ser(sero 连缀·串接) —— 见 ser；ser(sero 播种·植栽) —— 见 ser-sow；ser(sērus 迟晚·滞后) —— 见 ser-late；ser(serum 乳清·浆水) —— 见 ser-whey
- **verificationNote** 待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源
- **重点** 待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 252. `ser-sow` · order 217 · 出生·起源 · S#79

- **spelling** `ser`　**sourceLang** Latin
- **originForm** `sero / satus`
- **coreImage** 播种·植栽　**family** `birth-origin`
- **homographs** ser(sero 连缀·串接) —— 见 ser；ser(sērus 迟晚·滞后) —— 见 ser-late；ser(σήρ 蚕丝·绸) —— 见 ser-silk；ser(serum 乳清·浆水) —— 见 ser-whey
- **verificationNote** 待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义
- **重点** 待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 253. `ser-whey` · order 217 · 自然 · S#81

- **spelling** `ser`　**sourceLang** Latin
- **originForm** `serum`
- **coreImage** 乳清·浆水　**family** `nature`
- **homographs** ser(sero 连缀·串接) —— 见 ser；ser(sero 播种·植栽) —— 见 ser-sow；ser(sērus 迟晚·滞后) —— 见 ser-late；ser(σήρ 蚕丝·绸) —— 见 ser-silk
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 254. `zyg` · order 218 · 结构·身体 · Z#10

- **spelling** `zyg`　**sourceLang** Ancient Greek
- **originForm** `ζεύγνυμι / ζεῦγμα / ζυγωτός`
- **coreImage** 轭·配对　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 255. `nod` · order 219 · 结构·身体 · N#30

- **spelling** `nod`　**sourceLang** Latin
- **originForm** `nodus`
- **coreImage** 绳结·纠结　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 256. `odont` · order 220 · 结构·身体 · O#16

- **spelling** `odont`　**sourceLang** Ancient Greek
- **originForm** `ὀδούς`
- **coreImage** 牙齿·齿列　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 257. `gastr` · order 221 · 结构·身体 · G#9

- **spelling** `gastr`　**sourceLang** Ancient Greek
- **originForm** `γαστήρ`
- **coreImage** 胃·腹腔　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 258. `top` · order 222 · 结构·身体 · T#63

- **spelling** `top`　**sourceLang** Ancient Greek
- **originForm** `τόπος`
- **coreImage** 地点·场所　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 259. `cruc` · order 223 · 结构·身体 · C#128

- **spelling** `cruc`　**sourceLang** Latin
- **originForm** `crux / crucis`
- **coreImage** 十字·交叉　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 260. `cardi` · order 224 · 结构·身体 · C#26

- **spelling** `cardi`　**sourceLang** Ancient Greek
- **originForm** `καρδιά`
- **coreImage** 心脏·心　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 261. `stere` · order 225 · 结构·身体 · S#177

- **spelling** `stere`　**sourceLang** Ancient Greek
- **originForm** `στερεός`
- **coreImage** 坚实·立体　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 262. `ur` · order 226 · 结构·身体 · U#18

- **spelling** `ur`　**sourceLang** Ancient Greek
- **originForm** `οὐρέω / οὖρον / οὔρησις`
- **coreImage** 排尿·尿　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 263. `gnath` · order 227 · 结构·身体 · G#33

- **spelling** `gnath`　**sourceLang** Ancient Greek
- **originForm** `γνάθος / γναθμός`
- **coreImage** 颌骨·颚　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验：例词多为分类学名
- **重点** 待 B 核验：例词多为分类学名
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 264. `dem` · order 228 · 结构·身体 · D#16

- **spelling** `dem`　**sourceLang** Ancient Greek
- **originForm** `δῆμος`
- **coreImage** 民众·人口　**family** `structure-body`
- **homographs** dem(δέμω 建造·筑成) —— 见 dem-build
- **verificationNote** 待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源
- **重点** 待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 265. `dem-build` · order 228 · 结构·身体 · D#15

- **spelling** `dem`　**sourceLang** Ancient Greek
- **originForm** `δέμω / δῶμα / δομή`
- **coreImage** 建造·筑成　**family** `structure-body`
- **homographs** dem(δῆμος 民众·人口) —— 见 dem
- **verificationNote** 待 B 核验：与 dem-people(dēmos) 异源
- **重点** 待 B 核验：与 dem-people(dēmos) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 266. `dors` · order 229 · 结构·身体 · D#45

- **spelling** `dors`　**sourceLang** Latin
- **originForm** `dorsum`
- **coreImage** 背脊·背面　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 267. `lamin` · order 230 · 结构·身体 · L#10

- **spelling** `lamin`　**sourceLang** Latin
- **originForm** `lāmina`
- **coreImage** 薄层·层片　**family** `structure-body`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 268. `mont` · order 231 · 自然 · M#68

- **spelling** `mont`　**sourceLang** Latin
- **originForm** `mons / montis`
- **coreImage** 山峦·峰　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 269. `phos` · order 232 · 自然 · P#92

- **spelling** `phos`　**sourceLang** Ancient Greek
- **originForm** `φῶς / φωτός`
- **coreImage** 光·照亮　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 270. `hydr` · order 233 · 自然 · H#63

- **spelling** `hydr`　**sourceLang** Ancient Greek
- **originForm** `ὕδωρ / ὕδρα`
- **coreImage** 水·洪流　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 271. `cal` · order 234 · 自然 · C#7

- **spelling** `cal`　**sourceLang** Latin
- **originForm** `caleo / calor`
- **coreImage** 灼热·暖　**family** `nature`
- **homographs** cal(calo 呼唤·召集) —— 见 cal-call；cal(καλός 美丽·华美) —— 见 cal-beautiful
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 272. `cal-beautiful` · order 234 · 看·出现 · C#5

- **spelling** `cal`　**sourceLang** Ancient Greek
- **originForm** `καλός / κάλλος / κάλλιστος`
- **coreImage** 美丽·华美　**family** `sight-appearance`
- **homographs** cal(caleo 灼热·暖) —— 见 cal；cal(calo 呼唤·召集) —— 见 cal-call
- **verificationNote** 待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源
- **重点** 待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 273. `cal-call` · order 234 · 说·称呼 · C#6

- **spelling** `cal`　**sourceLang** Latin
- **originForm** `calo`
- **coreImage** 呼唤·召集　**family** `speech-naming`
- **homographs** cal(caleo 灼热·暖) —— 见 cal；cal(καλός 美丽·华美) —— 见 cal-beautiful
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 274. `col` · order 235 · 自然 · C#92

- **spelling** `col`　**sourceLang** Latin
- **originForm** `colo / cultus`
- **coreImage** 耕作·栖居　**family** `nature`
- **homographs** col(colare 过滤·滤清) —— 见 col-strain
- **verificationNote** 待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源
- **重点** 待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 275. `col-strain` · order 235 · 变化·状态 · C#91

- **spelling** `col`　**sourceLang** Latin
- **originForm** `colare / cōlum`
- **coreImage** 过滤·滤清　**family** `change-state`
- **homographs** col(colo 耕作·栖居) —— 见 col
- **verificationNote** 待 B 核验：与 col-cultivate(colere) 是否同源
- **重点** 待 B 核验：与 col-cultivate(colere) 是否同源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 276. `lumin` · order 236 · 自然 · L#54

- **spelling** `lumin`　**sourceLang** Latin
- **originForm** `lumen / luminis / luminare`
- **coreImage** 光亮·照明　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 277. `therm` · order 237 · 自然 · T#53

- **spelling** `therm`　**sourceLang** Ancient Greek
- **originForm** `θέρω / θέρμη / θερμός`
- **coreImage** 温热·暖流　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 278. `nuc` · order 238 · 自然 · N#50

- **spelling** `nuc`　**sourceLang** Latin
- **originForm** `nux / nucis`
- **coreImage** 果核·坚果　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 279. `ge` · order 239 · 自然 · G#10

- **spelling** `ge`　**sourceLang** Ancient Greek
- **originForm** `γῆ / γαῖα / γεω-`
- **coreImage** 大地·土地　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 280. `lith` · order 240 · 自然 · L#47

- **spelling** `lith`　**sourceLang** Ancient Greek
- **originForm** `λίθος`
- **coreImage** 石头·岩　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 281. `zo` · order 241 · 自然 · Z#8

- **spelling** `zo`　**sourceLang** Ancient Greek
- **originForm** `ζῶ / ζῷον`
- **coreImage** 动物·生灵　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 282. `carp` · order 242 · 自然 · C#29

- **spelling** `carp`　**sourceLang** Ancient Greek
- **originForm** `καρπός`
- **coreImage** 果实·收成　**family** `nature`
- **homographs** carp(καρπός 手腕·腕) —— 见 carp-wrist
- **verificationNote** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **重点** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 283. `carp-wrist` · order 242 · 结构·身体 · C#30

- **spelling** `carp`　**sourceLang** Ancient Greek
- **originForm** `καρπός`
- **coreImage** 手腕·腕　**family** `structure-body`
- **homographs** carp(καρπός 果实·收成) —— 见 carp
- **verificationNote** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **重点** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 284. `gran` · order 243 · 自然 · G#39

- **spelling** `gran`　**sourceLang** Latin
- **originForm** `grānum`
- **coreImage** 谷粒·颗粒　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 285. `heli` · order 244 · 自然 · H#14

- **spelling** `heli`　**sourceLang** Ancient Greek
- **originForm** `ἥλιος`
- **coreImage** 太阳·日光　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 286. `anth` · order 245 · 自然 · A#60

- **spelling** `anth`　**sourceLang** Ancient Greek
- **originForm** `ἀνθέω / ἄνθος / ἄνθησις`
- **coreImage** 花朵·绽放　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 287. `cry` · order 246 · 自然 · C#130

- **spelling** `cry`　**sourceLang** Ancient Greek
- **originForm** `κρύος`
- **coreImage** 严寒·冰冻　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 288. `greg` · order 247 · 自然 · G#44

- **spelling** `greg`　**sourceLang** Latin
- **originForm** `grex / gregis`
- **coreImage** 畜群·聚集　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 289. `osm` · order 248 · 自然 · O#80

- **spelling** `osm`　**sourceLang** Ancient Greek
- **originForm** `ὀσμή / ὄσμησις`
- **coreImage** 气味·嗅　**family** `nature`
- **homographs** osm(ὠσμός 推压·冲击) —— 见 osm-push
- **verificationNote** 待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源
- **重点** 待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 290. `osm-push` · order 248 · 运动·力量 · O#81

- **spelling** `osm`　**sourceLang** Ancient Greek
- **originForm** `ὠσμός`
- **coreImage** 推压·冲击　**family** `movement-force`
- **homographs** osm(ὀσμή 气味·嗅) —— 见 osm
- **verificationNote** 待 B 核验：与 osm-odor(ὀσμή) 异源
- **重点** 待 B 核验：与 osm-odor(ὀσμή) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 291. `my` · order 249 · 自然 · M#83

- **spelling** `my`　**sourceLang** Ancient Greek
- **originForm** `μῦς, μυός (mûs, muós), μυών`
- **coreImage** 老鼠·鼠　**family** `nature`
- **homographs** my(μύω 闭眼·眯合) —— 见 my-shut
- **verificationNote** 待 B 核验：与 my-shut(Greek muō) 异源
- **重点** 待 B 核验：与 my-shut(Greek muō) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 292. `my-shut` · order 249 · 看·出现 · M#84

- **spelling** `my`　**sourceLang** Ancient Greek
- **originForm** `μύω / μύσις`
- **coreImage** 闭眼·眯合　**family** `sight-appearance`
- **homographs** my(my 老鼠·鼠) —— 见 my
- **verificationNote** 待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源
- **重点** 待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 293. `lun` · order 250 · 自然 · L#56

- **spelling** `lun`　**sourceLang** Latin
- **originForm** `lūna`
- **coreImage** 月亮·月光　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 294. `magnet` · order 251 · 自然 · M#5

- **spelling** `magnet`　**sourceLang** Ancient Greek
- **originForm** `μάγνης`
- **coreImage** 磁石·吸引　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 295. `ophi` · order 252 · 自然 · O#55

- **spelling** `ophi`　**sourceLang** Ancient Greek
- **originForm** `ὄφις`
- **coreImage** 蛇·蜿蜒　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 296. `lapid` · order 253 · 自然 · L#12

- **spelling** `lapid`　**sourceLang** Latin
- **originForm** `lapis / lapidis`
- **coreImage** 石头·宝石　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 297. `pan` · order 254 · 自然 · P#19

- **spelling** `pan`　**sourceLang** Latin
- **originForm** `pānis`
- **coreImage** 面包·食粮　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 298. `copr` · order 255 · 自然 · C#102

- **spelling** `copr`　**sourceLang** Ancient Greek
- **originForm** `κόπρος`
- **coreImage** 粪肥·腐殖　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 299. `hort` · order 256 · 自然 · H#56

- **spelling** `hort`　**sourceLang** Latin
- **originForm** `hortus / horti`
- **coreImage** 园圃·庭园　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

### 300. `metall` · order 257 · 自然 · M#38

- **spelling** `metall`　**sourceLang** Ancient Greek
- **originForm** `μέταλλον / μεταλλικός`
- **coreImage** 矿藏·金属　**family** `nature`
- **homographs** —
- **verificationNote** 待 B 核验
- **核验结论** [ ] 通过　[ ] 订正：________________________________________

