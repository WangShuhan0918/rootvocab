# 词根骨干核验 · 证据表（B-3）

| | |
| --- | --- |
| 生成 | `npx tsx scripts/render-root-evidence.ts`（输入：`roots.sample.ts` + `root-etymology.json`）|
| 证据 | en.wiktionary.org 词源引文，抓取于 2026-11-29（页面缓存 635 页）|
| 覆盖 | 全量 300 条，按教学 order 升序 |
| 签字 | 核验人 ____________ / 日期 ____________ |

## 怎么用这张表

1. **§1**：机器没取到主语言词源的条目，逐条联网搜索补证据（这是你唯一需要主动搜索的部分）。
2. **§2**：同形/同族对照组，读两边引文判断同源还是异源，勾选结论。
3. **§3**：逐条把引文与草稿断言比对（originForm / sourceLang / coreImage / family），勾「通过」或写「订正」。
4. 订正结果回写 `data/roots.sample.ts`；**核验后勿重跑 `draft-root-definitions.ts`**（会覆盖订正）。

> **机器初筛只做三件事**：页面是否存在、匹配 `sourceLang` 的词源章节是否存在、屈折形页是否指向词根原形。
> 引文本身才是证据；初筛通过 ≠ 核验通过。Wikipedia/Wiktionary 为众包来源，与 A 车道同级——
> 核验标准是「有引文、可追溯、内部一致」，查不到的可勾「存疑保留」，不必假装确定。

## 统计

- 抓取状态：已取到主语言词源 300（共 300）
- 对照组：同形异义互指自动派生 35 组 + 同族待判人工列出 3 组
- 需定向搜索：0 条（见 §1）

## §1 需人工定向搜索（机器未取到主语言词源）

（无——全部取到主语言词源）

## §2 同形异义 / 同族对照（读引文后裁决）

每组给出各成员的草稿断言与词源引文。
裁决：**维持拆分**（确为异源/异词）／**合并**（确为同源同词）／**存疑保留**（证据不足，维持现状待后续）。

### 2.1 同形异义拆分复核：`vern` ↔ `ver` ↔ `vers`

> 组类型：同形异义（homographs 互指派生）

#### `vern` · order 4 · 出生·起源

- **断言** `Latin` · originForm `ver, verna, vernus（春天）` · coreImage 春天·新生
- **状态** 已取到主语言词源 · 来源 [ver](https://en.wiktionary.org/wiki/ver) · [verna](https://en.wiktionary.org/wiki/verna) · [vernus](https://en.wiktionary.org/wiki/vernus)
- **Latin · Etymology** · 来自 [ver](https://en.wiktionary.org/wiki/ver)
> From Proto-Italic *wezor (stem *wezn-), from Proto-Indo-European *wósr̥ (“spring”). The original Italic form gave *veror, genitive *vēnis, with *-s- lost before -n- with lengthening of the preceding vowel, as is usual in Latin. The -n- of the genitive stem was then replaced by the -r- of the nominative, and the genitive stem was then extended back to the nominative.[1]
>
> Cognate with Ancient Greek ἔᾰρ (éăr), Old Norse vár, Lithuanian vasara, Sanskrit वसर् (vasar, combining form of उ॒षस् (uṣás, “morning”)) and व॒स॒न्त (vasantá, “spring”), Persian بهار (bahâr, “spring”), Old Armenian գարուն (garun), and Old Church Slavonic весна (vesna).
- **Latin · Etymology 1** · 来自 [verna](https://en.wiktionary.org/wiki/verna)
> Possibly an Etruscan borrowing,[1] though a Proto-Indo-European origin would suggest connections with Sanskrit वास्तु॑ (vā́stu, “house”), Ancient Greek ᾰ̓́στῠ (ắstŭ), Latin vās, Old Norse vist, all referring to "abode" or "utensils".

#### `ver` · order 14 · 真理·词语

- **断言** `Latin` · originForm `vērus（真实的）` · coreImage 真实
- **状态** 已取到主语言词源 · 来源 [verus](https://en.wiktionary.org/wiki/verus)
- **既有疑问** ver 有三个同形异义来源，必须分列
- **Latin · Etymology 1** · 来自 [verus](https://en.wiktionary.org/wiki/verus)
> Etymology tree
>
> Proto-Indo-European *weh₁ros
> Proto-Italic *wēros
> Latin verus
>
> Inherited from Proto-Italic *wēros, from Proto-Indo-European *weh₁ros.[1] See also Old English wǣr (“true, correct”), Dutch waar (“true”), German wahr (“true”), Icelandic alvöru (“earnest”), Proto-Slavic *vě̀ra (“faith/belief”).
- **Latin · Etymology 2** · 来自 [verus](https://en.wiktionary.org/wiki/verus)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|verūs}}
  
  ====Noun====
  {{head|la|noun form|head=verūs}}
  
  # {{inflection of|la|verū̆||gen|s}}
  
  ====References====
  * {{R:FEW|14|331|vērus}}
  ```

#### `vers` · order 33 · 变化·状态

- **断言** `Latin` · originForm `vertere（转动）；分词 versus` · coreImage 转动
- **状态** 已取到主语言词源 · 来源 [verto](https://en.wiktionary.org/wiki/verto) · [versus](https://en.wiktionary.org/wiki/versus) · [vertere](https://en.wiktionary.org/wiki/vertere)
- **机器说明** Latin 部分为屈折形，词源指向 vertō
- **Latin · Etymology** · 来自 [verto](https://en.wiktionary.org/wiki/verto)
> From Proto-Italic *wertō, from Proto-Indo-European *wert-.[1]
>
> Cognates include Sanskrit वर्तते (vártate, “to turn”), Avestan 𐬬𐬀𐬭𐬆𐬙 (varət), Russian вертеть (vertetʹ, “to rotate”)), Proto-Baltic *wert- (Lithuanian ver̃sti), Persian گرد (gard, “grow; turn”), Proto-Germanic *werþaną (“to become”) (Old English weorþan (“to happen”), English worth), Old Irish dofortad (“to pour out”).
- **Latin · Etymology 1** · 来自 [versus](https://en.wiktionary.org/wiki/versus)
> Etymology tree
>
> Proto-Indo-European *wert-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *wr̥ttós
> Proto-Italic *worssosder.
> Latin vorsus
> Latin versus
>
> From earlier vorsus, from Proto-Italic *worssos, from Proto-Indo-European *wr̥ttós, from *wert- + *-tós.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.2 同形异义拆分复核：`noc-harm` ↔ `noc-know`

> 组类型：同形异义（homographs 互指派生）

#### `noc-harm` · order 6 · 知识·思维

- **断言** `Latin` · originForm `nocēre（伤害）` · coreImage 伤害
- **状态** 已取到主语言词源 · 来源 [noceo](https://en.wiktionary.org/wiki/noceo) · [nocere](https://en.wiktionary.org/wiki/nocere)
- **机器说明** Latin 部分为屈折形，词源指向 noceō
- **Latin · Etymology** · 来自 [noceo](https://en.wiktionary.org/wiki/noceo)
> Etymology tree
>
> Proto-Indo-European *neḱ-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *noḱéyeti
> Proto-Italic *nokeō
> Latin noceo
>
> From Proto-Italic *nokeō, from earlier *nokejō, from Proto-Indo-European *noḱ-éye-ti, causative of the root *neḱ- (“perish, disappear”). Cognate with Sanskrit नश्यति (naśyati, “disappear, perish”).[1]

#### `noc-know` · order 6 · 知识·思维

- **断言** `Latin` · originForm `noscere（知道）` · coreImage 知道
- **状态** 已取到主语言词源 · 来源 [nosco](https://en.wiktionary.org/wiki/nosco) · [noscere](https://en.wiktionary.org/wiki/noscere)
- **机器说明** Latin 部分为屈折形，词源指向 nōscō
- **Latin · Etymology** · 来自 [nosco](https://en.wiktionary.org/wiki/nosco)
> Etymology tree
>
> Proto-Indo-European *ǵneh₃-
>
> Proto-Indo-European *-sḱéti
>
> Proto-Indo-European *ǵn̥h₃sḱéti
> Proto-Italic *gnōskō
> Latin gnōscō
> Latin nōscō
>
> From earlier gnōscō, from Proto-Italic *gnōskō, from Proto-Indo-European *ǵn̥h₃sḱéti.[1] The perfect form nōvī might serve as a replacement for an earlier root aorist from Proto-Indo-European *ǵnéh₃t.[2] The PIE adjective *ǵn̥h₃tós (“known”) should have yielded *nātus, which would have been identical with nātus. It is possible that the full-grade vocalism was introduced to avoid homophony.[1] Cognate with Ancient Greek γιγνώσκω (gignṓskō).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.3 同形异义拆分复核：`sci` ↔ `scind`

> 组类型：同形异义（homographs 互指派生）

#### `sci` · order 8 · 知识·思维

- **断言** `Latin` · originForm `scire（知道）` · coreImage 知道
- **状态** 已取到主语言词源 · 来源 [scio](https://en.wiktionary.org/wiki/scio) · [scire](https://en.wiktionary.org/wiki/scire)
- **机器说明** Latin 部分为屈折形，词源指向 sciō
- **Latin · Etymology 1** · 来自 [scio](https://en.wiktionary.org/wiki/scio)
> Etymology tree
>
> Proto-Indo-European *sek-
>
> Proto-Indo-European *-éyti
>
> ?Proto-Indo-European *skey-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *skiyéti
> Proto-Italic *skiō
> Latin sciō
>
> De Vaan follows the LIV in tentatively reconstructing Proto-Italic *skiō, from Proto-Indo-European *skey- (“to distinguish, dissect”), in which case related to secō (“to cut off”), signum (“sign”), Ancient Greek σχίζω (skhízō, “to split”) and English shit.[1] He additionally notes the bare verb may be a backformation from negative nesciō, which proposed semantic development is not unusual.
- **Latin · Etymology 2** · 来自 [scio](https://en.wiktionary.org/wiki/scio)
> See the etymology of the corresponding lemma form.

#### `scind` · order 8 · 做·产生

- **断言** `Latin` · originForm `scindo` · coreImage 劈开·切分
- **状态** 已取到主语言词源 · 来源 [scindo](https://en.wiktionary.org/wiki/scindo)
- **既有疑问** 待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）
- **Latin · Etymology** · 来自 [scindo](https://en.wiktionary.org/wiki/scindo)
> From Proto-Italic *skindō, from Proto-Indo-European *skinédti ~ *skindénti (“to split, to dissect”). Cognate with Ancient Greek σχίζω (skhízō).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.4 同形异义拆分复核：`ment` ↔ `ment-measure`

> 组类型：同形异义（homographs 互指派生）

#### `ment` · order 9 · 知识·思维

- **断言** `Latin` · originForm `mens, mentis（心智）` · coreImage 心智
- **状态** 已取到主语言词源 · 来源 [mens](https://en.wiktionary.org/wiki/mens) · [mentum](https://en.wiktionary.org/wiki/mentum) · [mentis](https://en.wiktionary.org/wiki/mentis)
- **机器说明** Latin 部分为屈折形，词源指向 mēns / mentum
- **Latin · Etymology** · 来自 [mens](https://en.wiktionary.org/wiki/mens)
> Etymology tree
>
> Proto-Indo-European *men-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *-is
>
> Proto-Indo-European *-tis
>
> Proto-Indo-European *méntis
> Proto-Italic *mentis
> Latin mens
>
> Inherited from Proto-Italic *mentis, from Proto-Indo-European *méntis (“thought”). Cognate with Sanskrit मति (matí), Ancient Greek αὐτόματος (autómatos), Ancient Greek μάντις (mántis), Russian мнить (mnitʹ, “to think”), Old English ġemynd (whence English mind), Lithuanian mintis (“thought”).[1]
- **Latin · Etymology** · 来自 [mentum](https://en.wiktionary.org/wiki/mentum)
> From Proto-Italic *məntom, from Proto-Indo-European *mn̥tós (“protruding”), from *men- (“to project”). Cognate with Proto-Germanic *munþaz.

#### `ment-measure` · order 9 · 知识·思维

- **断言** `Latin` · originForm `metīri, mēnsus（测量）` · coreImage 测量
- **状态** 已取到主语言词源 · 来源 [metior](https://en.wiktionary.org/wiki/metior) · [mensus](https://en.wiktionary.org/wiki/mensus) · [metiri](https://en.wiktionary.org/wiki/metiri)
- **机器说明** Latin 部分为屈折形，词源指向 mētior
- **Latin · Etymology** · 来自 [metior](https://en.wiktionary.org/wiki/metior)
> From Proto-Italic *mētis, from Proto-Indo-European *meh₁- (“to measure”). Cognates include Ancient Greek μῆτις (mêtis), μέτρον (métron), μέτριος (métrios), Old Church Slavonic мѣра (měra), compare Hungarian mér, Russian ме́ра (méra), Serbo-Croatian mera, ме̏ра, and mjera, mjȅra, and English meal.
>
> The formation of its supine-stem derivatives with interfixed -n- is irregular, probably due to analogy with pēnsus (“weighed”).[1]
- **Latin · Etymology 1** · 来自 [mensus](https://en.wiktionary.org/wiki/mensus)
> Perfect active participle of mētior (“to measure”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.5 同形异义拆分复核：`nom` ↔ `nom-law`

> 组类型：同形异义（homographs 互指派生）

#### `nom` · order 19 · 说·称呼

- **断言** `Latin` · originForm `nōmen（名字）` · coreImage 命名
- **状态** 已取到主语言词源 · 来源 [nomen](https://en.wiktionary.org/wiki/nomen)
- **Latin · Etymology** · 来自 [nomen](https://en.wiktionary.org/wiki/nomen)
> From Proto-Italic *nōmn̥, from Proto-Indo-European *h₁nómn̥ (“name”).[1] The long ō (and spurious g in compounds) is from false association with gnōscō (“know, recognize”). In the grammatical sense of “noun”, it is a semantic loan from Ancient Greek ὄνομα (ónoma).
>
> Cognate with Hittite 𒆷𒀀𒈠𒀭 (lāman), Ancient Greek ὄνομα (ónoma), Sanskrit नामन् (nā́man), Tocharian A ñom, Old Irish ainmm, Old Church Slavonic имѧ (imę), Old English nama (English name). Doublet of onoma.

#### `nom-law` · order 19 · 真理·词语

- **断言** `Ancient Greek` · originForm `νόμος / νομή` · coreImage 法则·秩序
- **状态** 已取到主语言词源 · 来源 [νόμος](https://en.wiktionary.org/wiki/%CE%BD%CF%8C%CE%BC%CE%BF%CF%82) · [νομή](https://en.wiktionary.org/wiki/%CE%BD%CE%BF%CE%BC%CE%AE)
- **既有疑问** 待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）
- **Ancient Greek · Etymology** · 来自 [νόμος](https://en.wiktionary.org/wiki/%CE%BD%CF%8C%CE%BC%CE%BF%CF%82)
> From νέμω (némō, “to distribute”) +‎ -ος (-os).[1]
- **Ancient Greek · Etymology** · 来自 [νομή](https://en.wiktionary.org/wiki/%CE%BD%CE%BF%CE%BC%CE%AE)
> From νέμω (némō) +‎ -η (-ē).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.6 同形异义拆分复核：`man` ↔ `man-crazy` ↔ `man-flow` ↔ `man-stay`

> 组类型：同形异义（homographs 互指派生）

#### `man` · order 25 · 做·产生

- **断言** `Latin` · originForm `manus（手）` · coreImage 手
- **状态** 已取到主语言词源 · 来源 [manus](https://en.wiktionary.org/wiki/manus)
- **Latin · Etymology 1** · 来自 [manus](https://en.wiktionary.org/wiki/manus)
> From Proto-Italic *manus, further etymology is disputed. Possible cognates include Proto-Germanic *mundō (> Old English mund (“hand, hand of protection, protector”), whence modern English mound), Ancient Greek μάρη (márē, “hand”) (a hapax legomenon of dubious authenticity) and Hittite [script needed] (manii̯aḫḫ-i, “to distribute, entrust”).
>
> Proposals for further etymology include:
>
> a Proto-Indo-European *méh₂-r̥ ~ *mh₂-én-, from *(s)meh₂- (“to beckon, signal”), favoured by Mallory and D. Q. Adams[1]
>
> a Proto-Indo-European *mon-u-, with a later change from mo- to ma- in an open syllable, possibly connected to Old Irish muin (“protection”) too, favoured by Schrijver[2] and De Vaan[3] (althoug
> …（截断；完整引文见来源页）
- **Latin · Etymology 2** · 来自 [manus](https://en.wiktionary.org/wiki/manus)
> From Proto-Indo-European *meh₂-no- (“good”), from *meh₂- (“timely, opportune”). Compare Old Irish maith (“good”), Welsh mad (“good”), Breton mat (“good”), as well as English matins and mature.[1]

#### `man-crazy` · order 25 · 变化·状态

- **断言** `Ancient Greek` · originForm `μαίνομαι / μανία / μανικός` · coreImage 疯狂·狂乱
- **状态** 已取到主语言词源 · 来源 [μαίνομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%AF%CE%BD%CE%BF%CE%BC%CE%B1%CE%B9) · [μανία](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%AF%CE%B1) · [μανικός](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）
- **Ancient Greek · Etymology** · 来自 [μαίνομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%AF%CE%BD%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *məňňómai, from Proto-Indo-European *mn̥yétor (“to think”), from *men-.[1][2][3] Cognates include Sanskrit मन्य॑ते (mányate), Old Church Slavonic мьнѣти (mĭněti), Old Irish ·muinethar, and Lithuanian miniu.
- **Ancient Greek · Etymology** · 来自 [μανία](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%AF%CE%B1)
> From μαίνομαι (maínomai, “to be mad”) +‎ -ῐ́ᾱ f (-ĭ́ā).

#### `man-flow` · order 25 · 变化·状态

- **断言** `Latin` · originForm `mano / mānātus` · coreImage 流淌·漫溢
- **状态** 已取到主语言词源 · 来源 [mano](https://en.wiktionary.org/wiki/mano) · [manatus](https://en.wiktionary.org/wiki/manatus)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）
- **Latin · Etymology** · 来自 [mano](https://en.wiktionary.org/wiki/mano)
> Etymology tree
>
> Proto-Indo-European *meh₂-
> Proto-Indo-European *meh₂no-
> Proto-Italic *māno-der.
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin mānō
>
> According to De Vaan, perhaps from a Proto-Indo-European *meh₂-no-, from *meh₂- (“wet, damp”), though he shows some hesitation in ascertaining this root.[1]
- **Latin · Etymology** · 来自 [manatus](https://en.wiktionary.org/wiki/manatus)
> From Spanish manatí, of Cariban origin.

#### `man-stay` · order 25 · 变化·状态

- **断言** `Latin` · originForm `maneo / mansus` · coreImage 停留·恒在
- **状态** 已取到主语言词源 · 来源 [maneo](https://en.wiktionary.org/wiki/maneo) · [mansus](https://en.wiktionary.org/wiki/mansus)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）
- **Latin · Etymology** · 来自 [maneo](https://en.wiktionary.org/wiki/maneo)
> Disputed.
>
> De Vaan argues that the term probably continues a stative term due to the meaning "remain." Thus, he reconstructs Proto-Indo-European *m̥néh₁yeti (“to remain”), a stative verb from *men- (“to stay, stand still”) +‎ *-éh₁yeti. However, Schrijver argues that the expected outcome of a zero-grade form *m̥néh₁yeti would be Proto-Italic *menē-.[1]
>
> Schrijver suggests that that the term may have borrowed the /-o-/ from the perfect form *memon-. Though, De Vaan notes that there is no other conclusive evidence in any Indo-European language for this perfect form. Regardless, Schrijver posits that the term would have then undergone the unrounding of *mo- to *ma-. De Vaan argues that it is un
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [mansus](https://en.wiktionary.org/wiki/mansus)
> Perfect passive participle of maneō (“to stay, remain”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.7 同形异义拆分复核：`port` ↔ `porta`

> 组类型：同形异义（homographs 互指派生）

#### `port` · order 27 · 运动·力量

- **断言** `Latin` · originForm `portāre（搬运）` · coreImage 搬运
- **状态** 已取到主语言词源 · 来源 [porto](https://en.wiktionary.org/wiki/porto) · [portare](https://en.wiktionary.org/wiki/portare)
- **机器说明** Latin 部分为屈折形，词源指向 portō
- **Latin · Etymology** · 来自 [porto](https://en.wiktionary.org/wiki/porto)
> Perhaps from Proto-Italic *portāō.[1] Alternatively, it may derive from *poritō, frequentative of Proto-Indo-European *poréyeti (“to make go through”). However, De Vaan rejects the latter explanations and supports the former. Either way, ultimately from *per- (“to go through”). Cognate with porta, portus.

#### `porta` · order 27 · 结构·身体

- **断言** `Latin` · originForm `porta（门）` · coreImage 门
- **状态** 已取到主语言词源 · 来源 [porta](https://en.wiktionary.org/wiki/porta)
- **Latin · Etymology 1** · 来自 [porta](https://en.wiktionary.org/wiki/porta)
> Etymology tree
>
> Proto-Indo-European *per-
>
> Proto-Indo-European *-téh₂
>
> Proto-Indo-European *pr̥téh₂
> Proto-Italic *portā
> Latin porta
>
> From Proto-Italic *portā, from Proto-Indo-European *pr̥téh₂, the feminine form of a perfect passive participle from *per- (“to pass through/over”).[1] Doublet of portus and cognate with Ancient Greek πόρος (póros, “means of passage”).
- **Latin · Etymology 2** · 来自 [porta](https://en.wiktionary.org/wiki/porta)
> Inflected form of portō (“carry, bear”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.8 同形异义拆分复核：`mit` ↔ `mit-thread`

> 组类型：同形异义（homographs 互指派生）

#### `mit` · order 32 · 运动·力量

- **断言** `Latin` · originForm `mittere（发送）；分词 missus` · coreImage 发送
- **状态** 已取到主语言词源 · 来源 [mitto](https://en.wiktionary.org/wiki/mitto) · [missus](https://en.wiktionary.org/wiki/missus) · [mittere](https://en.wiktionary.org/wiki/mittere)
- **机器说明** Latin 部分为屈折形，词源指向 mittō
- **Latin · Etymology** · 来自 [mitto](https://en.wiktionary.org/wiki/mitto)
> Likely from mītō via the so-called littera rule, from Proto-Italic *meitō, from Proto-Indo-European *meyth₂- (“exchange, remove”), an extension of the root *mey- (“change”). From the original meaning “to exchange” a semantic shift occurred to “to give, bestow” and then “to let go, send”.
>
> Cognate with South Picene meitims, meitimúm (“monument”, nom. and acc. sg. respectively). External cognates include Sanskrit मेथति (méthati, “to become hostile, quarrel”), and Gothic 𐌹𐌽𐌼𐌰𐌹𐌳𐌾𐌰𐌽 (inmaidjan, “to change”).[1][2] Sihler explains the perfect form mīsī as a derivative of *mīss-, itself from *mīt-s-.[3]
>
> Based on the attested hapax legomenon cōsmittō for committō, some[4] reconstruct the r
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [missus](https://en.wiktionary.org/wiki/missus)
> Etymology tree
>
> Proto-Indo-European *mey-?
> Proto-Indo-European *meyth₂-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *méyth₂eti
> Proto-Italic *meitō
> Old Latin mītō
> Latin mittō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin missus
>
> From mittō (“to send, to shoot, to let”) + -tus.

#### `mit-thread` · order 32 · 结构·身体

- **断言** `Ancient Greek` · originForm `μίτος` · coreImage 丝线·经纬
- **状态** 已取到主语言词源 · 来源 [μίτος](https://en.wiktionary.org/wiki/%CE%BC%CE%AF%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）
- **Ancient Greek · Etymology** · 来自 [μίτος](https://en.wiktionary.org/wiki/%CE%BC%CE%AF%CF%84%CE%BF%CF%82)
> Maybe from Proto-Indo-European *mey- (“to bind”), like μίτρα (mítra).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.9 同形异义拆分复核：`pend` ↔ `pend-body`

> 组类型：同形异义（homographs 互指派生）

#### `pend` · order 37 · 变化·状态

- **断言** `Latin` · originForm `pendēre（悬挂）` · coreImage 悬挂
- **状态** 已取到主语言词源 · 来源 [pendere](https://en.wiktionary.org/wiki/pendere)
- **既有疑问** 已按同形异义与 pend-body 分列；待 B 核验两 pend 是否同源同动词，若证实同源再合并
- **Latin · Etymology 1** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 2** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.

#### `pend-body` · order 41 · 结构·身体

- **断言** `Latin` · originForm `pendere（称量、支付）` · coreImage 称量·支出
- **状态** 已取到主语言词源 · 来源 [pendere](https://en.wiktionary.org/wiki/pendere)
- **既有疑问** 已决策与 #37 pend 分列（同形异义）；待 B 核验是否同源同动词
- **Latin · Etymology 1** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 2** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.10 同形异义拆分复核：`terr` ↔ `terre`

> 组类型：同形异义（homographs 互指派生）

#### `terr` · order 46 · 自然

- **断言** `Latin` · originForm `terra（土地）` · coreImage 土地
- **状态** 已取到主语言词源 · 来源 [terra](https://en.wiktionary.org/wiki/terra)
- **Latin · Etymology** · 来自 [terra](https://en.wiktionary.org/wiki/terra)
> Etymology tree
>
> Proto-Indo-European *ters-
> Proto-Indo-European *ters-eh₂
> Proto-Italic *tersā
> Latin terra
>
> Inherited from Proto-Italic *tersā, from Proto-Indo-European *ters-eh₂ (“dry land”), from *ters- (“dry”). Doublet of torreō.[1] Cognate with Ancient Greek τέρσομαι (térsomai), Old Irish tír, Sanskrit तृषा (tṛ́ṣā), Old English þurst (whence English thirst). Compare the semantics of Ancient Greek χέρσος (khérsos).

#### `terre` · order 46 · 变化·状态

- **断言** `Latin` · originForm `terrēre（恐吓）` · coreImage 恐吓
- **状态** 已取到主语言词源 · 来源 [terreo](https://en.wiktionary.org/wiki/terreo) · [terrere](https://en.wiktionary.org/wiki/terrere)
- **机器说明** Latin 部分为屈折形，词源指向 terreō
- **Latin · Etymology** · 来自 [terreo](https://en.wiktionary.org/wiki/terreo)
> From *tr̥zeō, from Proto-Italic *troseō, from Proto-Indo-European *troséyeti, causative from *tres- (“to tremble”), extended form of Proto-Indo-European *ter-.
>
> Cognate with Avestan 𐬙𐬭𐬆𐬭𐬆𐬯𐬀𐬌𐬙𐬌 (trərəsaiti), Ancient Greek τρέω (tréō), Old Irish tarrach, Lithuanian trišu, Latvian trisēt, Old Church Slavonic трѧсти (tręsti), Sanskrit त्रसति (trasati). See also tremō, trepidus.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.11 同形异义拆分复核：`vir` ↔ `vir-green` ↔ `vir-venom`

> 组类型：同形异义（homographs 互指派生）

#### `vir` · order 58 · 出生·起源

- **断言** `Latin` · originForm `vir` · coreImage 丈夫·勇士
- **状态** 已取到主语言词源 · 来源 [vir](https://en.wiktionary.org/wiki/vir)
- **既有疑问** 待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源
- **Latin · Etymology** · 来自 [vir](https://en.wiktionary.org/wiki/vir)
> From Proto-Italic *wiros, from Proto-Indo-European *wiHrós. Displaced Proto-Italic *nēr.[1] Cognates include Sanskrit वीर (vīrá), Old Prussian wijrs, Lithuanian vyras, Latvian vīrs, Old Irish fer, Old Norse verr, Ossetian ир (ir, “Ossetians”) and Old English wer (English were-; also see world).

#### `vir-green` · order 58 · 自然

- **断言** `Latin` · originForm `vireo` · coreImage 青绿·草色
- **状态** 已取到主语言词源 · 来源 [vireo](https://en.wiktionary.org/wiki/vireo)
- **既有疑问** 待 B 核验：与 vir(男人) 异源
- **Latin · Etymology 1** · 来自 [vireo](https://en.wiktionary.org/wiki/vireo)
> Unknown. The LIV suggests that it derives from a PIE verb *wis-éh₁-ye-ti,[n 1] from a root *weys-, perhaps whence also Lithuanian veisti (“to breed, rear”).[1] Moreover, the term has been connected with Old Norse vísir (“sprout”), and Old English wīse (“sprout, stem”). If this comparison is accepted, the terms could all be attributed to a PIE root of the shape *weys-. However, De Vaan expresses skepticism of all of the proposed cognates on semantic grounds.[2]
- **Latin · Etymology 2** · 来自 [vireo](https://en.wiktionary.org/wiki/vireo)
> (This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.)

#### `vir-venom` · order 58 · 变化·状态

- **断言** `Latin` · originForm `vīrus` · coreImage 毒液·毒害
- **状态** 已取到主语言词源 · 来源 [virus](https://en.wiktionary.org/wiki/virus)
- **既有疑问** 待 B 核验：与 vir(男人) 异源
- **Latin · Etymology** · 来自 [virus](https://en.wiktionary.org/wiki/virus)
> Via rhotacism from Proto-Italic *weizos, from Proto-Indo-European *wisós (“fluidity, slime, poison”). Cognates include Sanskrit विष (viṣá), Ancient Greek ἰός (iós, “poison”), Tocharian B wase, and Middle Irish fí. The noun's indeclinability and its neuter gender in -us may indicate its origin as a neuter s-stem.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.12 同形异义拆分复核：`ger` ↔ `ger-bear`

> 组类型：同形异义（homographs 互指派生）

#### `ger` · order 66 · 出生·起源

- **断言** `Ancient Greek` · originForm `γέρων / γηράσκω` · coreImage 老迈·长老
- **状态** 已取到主语言词源 · 来源 [γέρων](https://en.wiktionary.org/wiki/%CE%B3%CE%AD%CF%81%CF%89%CE%BD) · [γηράσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B7%CF%81%CE%AC%CF%83%CE%BA%CF%89)
- **既有疑问** 待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源
- **Ancient Greek · Etymology** · 来自 [γέρων](https://en.wiktionary.org/wiki/%CE%B3%CE%AD%CF%81%CF%89%CE%BD)
> From Proto-Hellenic *géronts, from Proto-Indo-European *ǵérh₂onts (“old”). Cognates include Sanskrit जर॑त् (járat, “old man”), Old Armenian ծերուն (cerun), and Middle Irish gérat (“champion”).[1]
- **Ancient Greek · Etymology** · 来自 [γηράσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B7%CF%81%CE%AC%CF%83%CE%BA%CF%89)
> From γῆρας (gêras, “old age”) +‎ -σκω (-skō).

#### `ger-bear` · order 66 · 运动·力量

- **断言** `Latin` · originForm `gero / gestus` · coreImage 承担·携带
- **状态** 已取到主语言词源 · 来源 [gero](https://en.wiktionary.org/wiki/gero) · [gestus](https://en.wiktionary.org/wiki/gestus)
- **既有疑问** 待 B 核验：与 gerōn(老) 异源
- **Latin · Etymology** · 来自 [gero](https://en.wiktionary.org/wiki/gero)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-ésti
>
> Proto-Indo-European *h₂ǵésti
> Proto-Italic *gesō
> Latin gerō
>
> From Proto-Italic *gesō, and cognate with Faliscan 𐌊𐌄𐌔𐌄𐌕 (keset).[1]
- **Latin · Etymology 1** · 来自 [gestus](https://en.wiktionary.org/wiki/gestus)
> Perfect passive participle of gerō (“carry, bear; wear”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.13 同形异义拆分复核：`leg` ↔ `leg-law` ↔ `leg-say` ↔ `leg-send`

> 组类型：同形异义（homographs 互指派生）

#### `leg` · order 67 · 知识·思维

- **断言** `Latin` · originForm `legere` · coreImage 拣选·阅读
- **状态** 已取到主语言词源 · 来源 [lego](https://en.wiktionary.org/wiki/lego) · [legere](https://en.wiktionary.org/wiki/legere)
- **机器说明** Latin 部分为屈折形，词源指向 legō / lēgō
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).
- **Latin · Etymology 2** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin lēgō
>
> From lēx (“a formal motion for a law”) + -ō.[1]

#### `leg-law` · order 67 · 真理·词语

- **断言** `Latin` · originForm `lex / legis` · coreImage 法律·规则
- **状态** 已取到主语言词源 · 来源 [lex](https://en.wiktionary.org/wiki/lex) · [lego](https://en.wiktionary.org/wiki/lego) · [legis](https://en.wiktionary.org/wiki/legis)
- **机器说明** Latin 部分为屈折形，词源指向 lēx / legō
- **既有疑问** 待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源
- **Latin · Etymology** · 来自 [lex](https://en.wiktionary.org/wiki/lex)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> From Proto-Italic *lēks. The usual etymology derives the term from Proto-Indo-European *lēǵ-s, a root nomen actionis from *leǵ- (“to gather”), whence also legō.[1][2][3]
>
> Palmer (1906) proposes an alternative origin in Proto-Indo-European *legʰ-s, root nomen actionis from *legʰ- (“to lie, to be in resting position”). Compare typologically English law, Russian уложе́ние (uložénije) from this PIE root.[4] This alternative etymology is endorsed by Fortson.[5]
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).

#### `leg-say` · order 67 · 说·称呼

- **断言** `Ancient Greek` · originForm `λέγω / λέγεσθαι / λεκτός` · coreImage 言说·陈述
- **状态** 已取到主语言词源 · 来源 [λέγω](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CF%89) · [λέγεσθαι](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CE%B5%CF%83%CE%B8%CE%B1%CE%B9)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 λέγω
- **既有疑问** 待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源
- **Ancient Greek · Etymology** · 来自 [λέγω](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CF%89)
> Inherited from Proto-Hellenic *légō, from Proto-Indo-European *leǵ- (“to collect, gather”). Cognates include Latin legō and Albanian mbledh.[1]

#### `leg-send` · order 67 · 做·产生

- **断言** `Latin` · originForm `lego / legis` · coreImage 遣使·委派
- **状态** 已取到主语言词源 · 来源 [lego](https://en.wiktionary.org/wiki/lego) · [lex](https://en.wiktionary.org/wiki/lex) · [legis](https://en.wiktionary.org/wiki/legis)
- **机器说明** Latin 部分为屈折形，词源指向 lēx / legō
- **既有疑问** 待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).
- **Latin · Etymology 2** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin lēgō
>
> From lēx (“a formal motion for a law”) + -ō.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.14 同形异义拆分复核：`vol` ↔ `vol-fly`

> 组类型：同形异义（homographs 互指派生）

#### `vol` · order 80 · 知识·思维

- **断言** `Latin` · originForm `voluntas / volo` · coreImage 意志·心愿
- **状态** 已取到主语言词源 · 来源 [voluntas](https://en.wiktionary.org/wiki/voluntas) · [volo](https://en.wiktionary.org/wiki/volo)
- **既有疑问** 待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源
- **Latin · Etymology** · 来自 [voluntas](https://en.wiktionary.org/wiki/voluntas)
> Derived from the old present participle stem *welont- +‎ -(t)ās. Compare with volēns (“willing”) and post-classical volentia (“will”).[1]
- **Latin · Etymology 1** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> From Proto-Italic *welō, from Proto-Indo-European *welh₁- (“to choose, to want”).[1] Cognate with Sanskrit वृणीते (vṛṇīté, “to choose, prefer”), Old English willan (“to will, wish, desire”). More at will.

#### `vol-fly` · order 80 · 运动·力量

- **断言** `Latin` · originForm `volo` · coreImage 飞翔·滑翔
- **状态** 已取到主语言词源 · 来源 [volo](https://en.wiktionary.org/wiki/volo)
- **既有疑问** 待 B 核验：与 vol-will(voluntas) 异源
- **Latin · Etymology 1** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> From Proto-Italic *welō, from Proto-Indo-European *welh₁- (“to choose, to want”).[1] Cognate with Sanskrit वृणीते (vṛṇīté, “to choose, prefer”), Old English willan (“to will, wish, desire”). More at will.
- **Latin · Etymology 2** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> Ultimately from the root *gʷelH- (“to throw”). De Vaan suggests that the term may derive from Proto-Italic *gʷelāō, itself perhaps from Proto-Indo-European *gʷél-ye-ti (“to throw, raise the arm”). Alternatively, De Vaan suggests a possible reduplicated intensive pre-form *gʷe(l)-gʷol-ye/o. According to De Vaan, the sense of “to lift the arm” may have shifted to “to fly” on the basis of the flight mechanisms of birds.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.15 同形异义拆分复核：`plan` ↔ `plan-wander`

> 组类型：同形异义（homographs 互指派生）

#### `plan` · order 90 · 看·出现

- **断言** `Latin` · originForm `plānus` · coreImage 平坦·平面
- **状态** 已取到主语言词源 · 来源 [planus](https://en.wiktionary.org/wiki/planus)
- **既有疑问** 待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源
- **Latin · Etymology 1** · 来自 [planus](https://en.wiktionary.org/wiki/planus)
> Etymology tree
>
> Proto-Indo-European *pleth₂-?
>
> Proto-Indo-European *pel-?
>
> Proto-Indo-European *pleh₂-
>
> Proto-Indo-European *-nós
>
> Proto-Indo-European *pl̥h₂nós
> Proto-Italic *plānos
> Latin plānus
>
> From Proto-Italic *plānos, from Proto-Indo-European *pl̥h₂-nó-s (“flattened”) or *pleh₂-no-s, from *pleh₂- (“flat”).[1] Between *pl̥h₂-nó-s or *pleh₂-no-s, the former option is preferable as it contains the expected ablaut grade and is fully phonologically regular. However, there are comparable Baltic forms—such as Lithuanian plónas (“thin, slender”)—that seemingly show a different ablaut-grade, though these have inner-Baltic explanations.[2]
>
> Further related to Latin palma, planta, plautus, palam,
> …（截断；完整引文见来源页）
- **Latin · Etymology 2** · 来自 [planus](https://en.wiktionary.org/wiki/planus)
> From Ancient Greek πλάνος (plános), itself from πλᾰνάω (plănáō, “to wander”).

#### `plan-wander` · order 90 · 运动·力量

- **断言** `Ancient Greek` · originForm `πλάνος, πλανάομαι / πλανάω / πλανητός` · coreImage 漂泊·迷途
- **状态** 已取到主语言词源 · 来源 [πλάνος](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%AC%CE%BD%CE%BF%CF%82) · [πλανάω](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%B1%CE%BD%CE%AC%CF%89)
- **既有疑问** 待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符
- **Ancient Greek · Etymology** · 来自 [πλάνος](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%AC%CE%BD%CE%BF%CF%82)
> From πλανάω (planáō, “to wander”).
- **Ancient Greek · Etymology** · 来自 [πλανάω](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%B1%CE%BD%CE%AC%CF%89)
> Uncertain. Mechanically reconstructable as a thematization of a nasal present *pl-néh₂-ti, corresponding to Proto-Indo-European *pleh₂- (“flat, broad”), but the semantics are highly problematic. There is also a strong semantic and decent phonetic resemblance to πλάζω (plázō, “to wander, rove”), but the different morphologies are difficult to resolve.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.16 同形异义拆分复核：`can` ↔ `can-dog` ↔ `can-reed`

> 组类型：同形异义（homographs 互指派生）

#### `can` · order 110 · 说·称呼

- **断言** `Latin` · originForm `cano / cantus` · coreImage 高歌·鸣唱
- **状态** 已取到主语言词源 · 来源 [cano](https://en.wiktionary.org/wiki/cano) · [cantus](https://en.wiktionary.org/wiki/cantus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [cano](https://en.wiktionary.org/wiki/cano)
> From Proto-Italic *kanō, from Proto-Indo-European *kh₂n-é-ti, from Proto-Indo-European *keh₂n- (“to sing”). Compare carmen (“song”) (< *kanmen).[1]
>
> Cognates include Old Irish canaid, Welsh canu, Gothic 𐌷𐌰𐌽𐌰 (hana, “cock”), Ancient Greek καναχέω (kanakhéō, “ring, clash, clang”), Russian каню́к (kanjúk, “buzzard”), каню́чить (kanjúčitʹ), English hen.
- **Latin · Etymology 2** · 来自 [cano](https://en.wiktionary.org/wiki/cano)
> See the etymology of the corresponding lemma form.

#### `can-dog` · order 110 · 自然

- **断言** `Latin` · originForm `canis` · coreImage 犬·忠犬
- **状态** 已取到主语言词源 · 来源 [canis](https://en.wiktionary.org/wiki/canis)
- **既有疑问** 待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源
- **Latin · Etymology 1** · 来自 [canis](https://en.wiktionary.org/wiki/canis)
> From earlier canēs. Ultimately from Proto-Indo-European *ḱwṓ, *ḱun- (“dog”),[1][2][3][4][5] from earlier *ḱwón-s, whence also Ancient Greek κύων (kúōn), Sanskrit श्वन् (śván), though the expected outcome was formally much altered.
>
> The -a- gained a number of ad hoc explanations, such as a shift of *-wo- to *-wa- in open syllables,[n 1][5] or of *-n̥- to -an- before vowels.[n 2][1] The initial unrounded c- must have been levelled early into the rest of the inflection from the expected nominative outcome *cō, as *ḱw- would have regularly delabialised before a rounded vowel.[1][2]
- **Latin · Etymology 2** · 来自 [canis](https://en.wiktionary.org/wiki/canis)
> See the etymology of the corresponding lemma form.

#### `can-reed` · order 110 · 自然

- **断言** `Ancient Greek` · originForm `κάννα / κανών` · coreImage 芦苇·管
- **状态** 已取到主语言词源 · 来源 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1) · [κανών](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BD%CF%8E%CE%BD)
- **既有疑问** 待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源
- **Ancient Greek · Etymology 1** · 来自 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1)
> Borrowed from Akkadian 𒂵𒉡𒌑𒌝 (qanûm, “reed”), whence also Mycenaean Greek 𐀒𐀜𐀛𐀠 (ko-no-ni-pi /⁠konōni-pʰi⁠/). There are indications, according to Beekes, it may have come through a Pre-Greek source, perhaps Anatolian.[1]
- **Ancient Greek · Etymology 2** · 来自 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1)
  ```wikitext
  ====Pronunciation====
  {{grc-IPA|κᾰ́ννᾱ}}
  
  ====Noun====
  {{grc-noun form|κᾰ́ννᾱ}}
  
  # {{infl of|grc|κᾰ́ννᾰ,κᾰ́ννη||nom//acc//voc|d}}
  ```

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.17 同形异义拆分复核：`par` ↔ `par-equal`

> 组类型：同形异义（homographs 互指派生）

#### `par` · order 119 · 做·产生

- **断言** `Latin` · originForm `paro` · coreImage 备办·筹措
- **状态** 已取到主语言词源 · 来源 [paro](https://en.wiktionary.org/wiki/paro)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [paro](https://en.wiktionary.org/wiki/paro)
> Etymology tree
>
> Proto-Indo-European *perh₃-
> Proto-Indo-European *pr̥h₃o-
> Proto-Italic *paro-
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin parō
>
> Denominative to Proto-Indo-European *pr̥h₃-o- (“providing”), from *perh₃- (“to grant”). Cognate with pariō (“to produce”), properus (“ready”), Ancient Greek ἔπορον (époron, “to give, furnish”), Old Irish ernaid (“to grant, bestow”) Sanskrit पृणाति (pṛṇā́ti, “to grant, bestow”).[1]
>
> For sense 5 compare typologically Latin ōrnō, Russian наряжа́ть (narjažátʹ) (akin to поря́док (porjádok)).
- **Latin · Etymology 2** · 来自 [paro](https://en.wiktionary.org/wiki/paro)
> Etymology tree
>
> Latin pār
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin parō
>
> From pār (“equal”) + -ō.

#### `par-equal` · order 119 · 知识·思维

- **断言** `Latin` · originForm `par` · coreImage 均等·对等
- **状态** 已取到主语言词源 · 来源 [par](https://en.wiktionary.org/wiki/par)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [par](https://en.wiktionary.org/wiki/par)
> Unclear. A traditional reconstruction is Proto-Indo-European *perh₂- (“to exchange, sell”), comparing Ancient Greek πέρνημι (pérnēmi) etc. and Lithuanian pirkti; but this accounts badly for the /a(ː)/. De Vaan suggests *peh₂s- (“to watch (over), see?”), linking Latin pāreō.[1] All possibilities nonetheless suffer semantic problems. Others refrain from assigning an Indo-European root.
>
> If Umbrian pars (“prescribed”) is related, one can reconstruct an adjectival stem in Proto-Italic *par-.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.18 同形异义拆分复核：`the` ↔ `the-god`

> 组类型：同形异义（homographs 互指派生）

#### `the` · order 122 · 做·产生

- **断言** `Ancient Greek` · originForm `τίθημι / θετός / θετικός` · coreImage 放置·摆定
- **状态** 已取到主语言词源 · 来源 [τίθημι](https://en.wiktionary.org/wiki/%CF%84%CE%AF%CE%B8%CE%B7%CE%BC%CE%B9) · [θετός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CF%8C%CF%82) · [θετικός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 the-god(Theos) 异源
- **Ancient Greek · Etymology** · 来自 [τίθημι](https://en.wiktionary.org/wiki/%CF%84%CE%AF%CE%B8%CE%B7%CE%BC%CE%B9)
> From Proto-Hellenic *títʰēmi, *tétʰēmi, from Proto-Indo-European *dʰé-dʰeh₁-ti, reduplicated present from *dʰeh₁- (“to put, place”). The pay/offer senses are from conflation with δίδωμι (dídōmi) in PIE, see Latin -dō.[1]
>
> Cognates include Mycenaean Greek 𐀳𐀐 (te-ke /⁠tʰēke⁠/), Latin faciō, Sanskrit दधाति (dadhāti), Old Armenian դնեմ (dnem), Old English dōn (English do), and Albanian dhatë.
- **Ancient Greek · Etymology** · 来自 [θετός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CF%8C%CF%82)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *dʰh₁tós
> Proto-Hellenic *tʰetós
> Ancient Greek θετός
>
> Inherited from Proto-Hellenic *tʰetós, from Proto-Indo-European *dʰh₁tós. By surface analysis, θε- (the-) +‎ -τός (-tós).

#### `the-god` · order 122 · 出生·起源

- **断言** `Ancient Greek` · originForm `θεός` · coreImage 神明·神性
- **状态** 已取到主语言词源 · 来源 [θεός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%8C%CF%82)
- **既有疑问** 待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源
- **Ancient Greek · Etymology** · 来自 [θεός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%8C%CF%82)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *dʰéh₁s
> Proto-Indo-European *dʰh₁sós
> Proto-Hellenic *tʰehós
> Ancient Greek θεός
>
> From Proto-Hellenic *tʰehós (whence also Mycenaean Greek 𐀳𐀃 (te-o)), a thematicization of amphikinetic Proto-Indo-European *dʰéh₁-s-(s) ~ *dʰh₁-s-és, from *dʰeh₁- (“to do, to put, to place”) + *-s (s-stem forming suffix).[1] Exact cognate with Phrygian devos, which could be closely related under the Graeco-Phrygian hypothesis.
> Related to Old Armenian դիք (dikʻ, “gods”) and Latin fēria (“festival day”), fānum (“temple”) and fēstus (“festive”).
>
> Despite its similarity in form and meaning, the word is not related to Latin deu
> …（截断；完整引文见来源页）

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.19 同形异义拆分复核：`lab` ↔ `lab-slip`

> 组类型：同形异义（homographs 互指派生）

#### `lab` · order 125 · 做·产生

- **断言** `Ancient Greek` · originForm `λαμβάνω / λῆψις / λῆμμα` · coreImage 抓取·握住
- **状态** 已取到主语言词源 · 来源 [λαμβάνω](https://en.wiktionary.org/wiki/%CE%BB%CE%B1%CE%BC%CE%B2%CE%AC%CE%BD%CF%89) · [λῆψις](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CF%88%CE%B9%CF%82) · [λῆμμα](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CE%BC%CE%BC%CE%B1)
- **既有疑问** 待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源
- **Ancient Greek · Etymology** · 来自 [λαμβάνω](https://en.wiktionary.org/wiki/%CE%BB%CE%B1%CE%BC%CE%B2%CE%AC%CE%BD%CF%89)
> From Proto-Hellenic *hlagʷ-, probably from a Proto-Indo-European *(s)leh₂gʷ- (“to take, to grasp”), with cognates including Old English læċċan (English latch) and possibly Sanskrit लग् (lag, “to be attached”). This etymology is supported by the form λͱαβων (lhabōn, aorist participle) found in an inscription in Corfu indicating initial voiceless /l̥/, which would have developed from a Proto-Indo-European *sl- cluster. Also see λᾰ́ζομαι (lắzomai) and λᾰ́φῡρον (lắphūron).[1]
>
> The present stem λαμβάνω (lambánō) has zero-grade of the PIE root with nasal infix and suffix, like λανθάνω (lanthánō, “do secretly”) and τυγχάνω (tunkhánō, “happen”). The second aorist ἔλᾰβον (élăbon) has zero-grade and n
> …（截断；完整引文见来源页）
- **Ancient Greek · Etymology** · 来自 [λῆψις](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CF%88%CE%B9%CF%82)
> From λαμβάνω (lambánō, “to take, grasp, seize”) +‎ -σῐς (-sĭs).

#### `lab-slip` · order 125 · 运动·力量

- **断言** `Latin` · originForm `labor / lapsus` · coreImage 滑落·失足
- **状态** 已取到主语言词源 · 来源 [labor](https://en.wiktionary.org/wiki/labor) · [lapsus](https://en.wiktionary.org/wiki/lapsus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [labor](https://en.wiktionary.org/wiki/labor)
> From Old Latin labōs, of uncertain origin:
>
> Perhaps from a Proto-Indo-European root *leb- (“to seize, take”), whence Sanskrit लभते (labhate, “take, gain”) and Lithuanian lõbis (“wealth”).(Can this(+) etymology be sourced?)
>
> More commonly connected with labō (“to totter”)[1] (see Etymology 2 below), via semantic development "teetering under a heavy load" → "burden" → "work", but this is rejected by De Vaan, who however provides no alternative.[2]
>
> The semantic connection is weak in either case.
>
> Prósper suggests a possible root *dh̥₂bʰ-ōs, cognate with Lithuanian dobti (“to strike, beat, kill, (dial.) torment, exhaust”). See source for more.[3]
- **Latin · Etymology 2** · 来自 [labor](https://en.wiktionary.org/wiki/labor)
> Perhaps from Proto-Indo-European *(s)leh₂b- (“to hang loosely, be weak”), and cognate with labō, English sleep, Proto-Slavic *slàbъ (“weak”).[4]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.20 同形异义拆分复核：`ag` ↔ `ag-lead`

> 组类型：同形异义（homographs 互指派生）

#### `ag` · order 136 · 做·产生

- **断言** `Latin` · originForm `ago / actus` · coreImage 驱动·作为
- **状态** 已取到主语言词源 · 来源 [ago](https://en.wiktionary.org/wiki/ago) · [actus](https://en.wiktionary.org/wiki/actus)
- **既有疑问** 待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源
- **Latin · Etymology** · 来自 [ago](https://en.wiktionary.org/wiki/ago)
> From Proto-Italic *agō, from Proto-Indo-European *h₂éǵeti, from the root *h₂eǵ- (“to drive”).[1]
>
> Cognate with Old Irish aigid, Ancient Greek ἄγω (ágō, “to lead”), Old Norse aka (“move, drive”), Avestan 𐬀𐬰𐬀𐬌𐬙𐬌 (azaiti), Sanskrit अजति (ájati, “to drive, propel, cast”).
- **Latin · Etymology 1** · 来自 [actus](https://en.wiktionary.org/wiki/actus)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *h₂éǵeti
> Proto-Italic *agō
> Latin agō
>
> Proto-Indo-European *-tós
> Proto-Italic *-tos
> Latin -tus
>
> Latin actus
>
> Perfect passive participle of agō (“make, do”). Compare Sanskrit अक्त (akta, “driven”).

#### `ag-lead` · order 136 · 做·产生

- **断言** `Ancient Greek` · originForm `ἄγω / ἀγωγός` · coreImage 引导·带领
- **状态** 已取到主语言词源 · 来源 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89) · [ἀγωγός](https://en.wiktionary.org/wiki/%E1%BC%80%CE%B3%CF%89%CE%B3%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 ag-do(agere) 是否同源
- **Ancient Greek · Etymology** · 来自 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89)
> From Proto-Hellenic *ágō, from Proto-Indo-European *h₂éǵeti (“to be driving”), from the root *h₂eǵ- (“to drive”).[1] Cognate with Latin agō (“to act; to do; to drive”), Sanskrit अजति (ájati, “he drives”).
- **Ancient Greek · Etymology** · 来自 [ἀγωγός](https://en.wiktionary.org/wiki/%E1%BC%80%CE%B3%CF%89%CE%B3%CF%8C%CF%82)
> From ᾰ̓́γω (ắgō, “to lead”) with Attic reduplication.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.21 同形异义拆分复核：`jac` ↔ `jac-lie`

> 组类型：同形异义（homographs 互指派生）

#### `jac` · order 140 · 运动·力量

- **断言** `Latin` · originForm `jacio / iacio / iectus (jectus)` · coreImage 投掷·抛出
- **状态** 已取到主语言词源 · 来源 [iacio](https://en.wiktionary.org/wiki/iacio) · [jacio](https://en.wiktionary.org/wiki/jacio)
- **机器说明** Latin 部分为屈折形，词源指向 iaciō
- **既有疑问** 待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源
- **Latin · Etymology** · 来自 [iacio](https://en.wiktionary.org/wiki/iacio)
> From *(H)yeh₁- (“to throw”). According to Leppänen, the aorist form *(H)yéh₁kt ~ *(H)ih₁ként may have yielded an early Proto-Italic aorist of the shape *jēked ~ *jakond, to which iaciō was created as an innovative ye-present.[1] Schrijver and De Vaan, however, derive the term from Proto-Italic *jak-i-,[2] which De Vaan further traces back to Proto-Indo-European *(H)ih₁-k-(i-).[3] Phonologically, a development of *Hih₁- > ī- may be expected, though Schrijver notes—citing the etymologies of vacuus and vannus—a regular development of *Hih₁- > ia- is also possible.[4] De Vaan suggests that, even if the phonological outcome is not regular, the term might have been remodeled from earlier *īcio acc
> …（截断；完整引文见来源页）

#### `jac-lie` · order 140 · 运动·力量

- **断言** `Latin` · originForm `jaceo` · coreImage 躺卧·横陈
- **状态** 已取到主语言词源 · 来源 [iaceo](https://en.wiktionary.org/wiki/iaceo) · [jaceo](https://en.wiktionary.org/wiki/jaceo)
- **机器说明** Latin 部分为屈折形，词源指向 iaceō
- **既有疑问** 待 B 核验：与 jac-cast(iacere) 异源
- **Latin · Etymology** · 来自 [iaceo](https://en.wiktionary.org/wiki/iaceo)
> Etymology tree
>
> Proto-Indo-European *(H)yeh₁-
>
> Proto-Indo-European *-kt
>
> Proto-Indo-European *(H)yéh₁kt ~ *(H)ih₁kéntder.
> Latin iaciō
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
> Proto-Italic *-ējō
>
> Proto-Indo-European *-éh₁tiinflu.
>
> Proto-Italic *-ēō
> Latin -eō
>
> Latin iaceō
>
> From iaciō (“to throw”) + -eō (stative suffix). Formed as the stative counterpart to iaciō, following a semantic development of "to be thrown" > "to lie."[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.22 同形异义拆分复核：`st` ↔ `st-stand`

> 组类型：同形异义（homographs 互指派生）

#### `st` · order 142 · 运动·力量

- **断言** `Ancient Greek` · originForm `ἵστημι` · coreImage 扶起·竖立
- **状态** 已取到主语言词源 · 来源 [ἵστημι](https://en.wiktionary.org/wiki/%E1%BC%B5%CF%83%CF%84%CE%B7%CE%BC%CE%B9)
- **既有疑问** 待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源
- **Ancient Greek · Etymology** · 来自 [ἵστημι](https://en.wiktionary.org/wiki/%E1%BC%B5%CF%83%CF%84%CE%B7%CE%BC%CE%B9)
> From Proto-Hellenic *hístāmi, from Proto-Indo-European *stísteh₂ti, the reduplicated present of *steh₂-.[1]
>
> Cognate with Old English standan (English stand), Sanskrit तिष्ठ॑ति (tíṣṭhati) (root स्था (sthā)), Latin sistō, Old Armenian ստանամ (stanam), Persian ایستادن (istâdan).

#### `st-stand` · order 142 · 运动·力量

- **断言** `Latin` · originForm `sto / statuere / status` · coreImage 站立·立定
- **状态** 已取到主语言词源 · 来源 [sto](https://en.wiktionary.org/wiki/sto) · [statuo](https://en.wiktionary.org/wiki/statuo) · [status](https://en.wiktionary.org/wiki/status) · [statuere](https://en.wiktionary.org/wiki/statuere)
- **机器说明** Latin 部分为屈折形，词源指向 statuō
- **既有疑问** 待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源
- **Latin · Etymology 1** · 来自 [sto](https://en.wiktionary.org/wiki/sto)
> Etymology tree
>
> Proto-Indo-European *steh₂-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
>
> Proto-Indo-European *sth₂éh₁yeti
> Proto-Italic *staējō
> Proto-Italic *staēō
> Latin stō
>
> From Proto-Italic *staēō, from earlier *staējō, from Proto-Indo-European *sth₂-éh₁-ye-ti, stative verb from *steh₂-.[1]
>
> Cognate with Sanskrit तिष्ठति (tíṣṭhati) (root स्था (sthā)), Persian ایستا (istâ, “standing; stopping”), Old Norse standa, Ancient Greek ἵστημι (hístēmi), στάσις (stásis), Bulgarian стоя (stoja), Old English standan (whence English stand).
>
> By its appearance through Latin sound laws, this stative verb, against all others of this class in the 2nd conjugation,
> …（截断；完整引文见来源页）
- **Latin · Etymology 2** · 来自 [sto](https://en.wiktionary.org/wiki/sto)
> From Proto-Italic *(s)tāō (“must steal”), from Proto-Indo-European *(s)teh₂y-, see also Hittite [script needed] (tāyezzi), [script needed] (tāyazzi, “to steal”), Old Irish táid (“thief”), Sanskrit तायु (tāyú, “thief”), Avestan 𐬙𐬁𐬫𐬎 (tāyu, “thief”), Ancient Greek τητάω (tētáō, “to deprive”), τηΰσιος (tēǘsios, “deceptive, (in) vain”) (Doric τᾱΰσιος (tāǘsios)).[1]
>
> Failed to survive for its homonymy with the ordinary verb for “stand" (see Etymology 1 above).[2]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.23 同形异义拆分复核：`hed` ↔ `hed-sweet`

> 组类型：同形异义（homographs 互指派生）

#### `hed` · order 162 · 运动·力量

- **断言** `Ancient Greek` · originForm `ἕδος / ἕδρα / ἕζομαι` · coreImage 坐席·安坐
- **状态** 已取到主语言词源 · 来源 [ἕδος](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CE%BF%CF%82) · [ἕδρα](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CF%81%CE%B1) · [ἕζομαι](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B6%CE%BF%CE%BC%CE%B1%CE%B9)
- **既有疑问** 待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源
- **Ancient Greek · Etymology** · 来自 [ἕδος](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CE%BF%CF%82)
> From Proto-Hellenic *hédos, from Proto-Indo-European *sédos, from *sed- (“to sit”). Cognate with Sanskrit सदस् (sadas).[1]
- **Ancient Greek · Etymology** · 来自 [ἕδρα](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CF%81%CE%B1)
> From Proto-Hellenic *hédrā, from Proto-Indo-European *sedreh₂, from *sed- (“to sit”) (whence ἕζομαι (hézomai, “I sit”) and many others).[1]

#### `hed-sweet` · order 162 · 知识·思维

- **断言** `Ancient Greek` · originForm `ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης, σϝηδύς` · coreImage 甘甜·惬意
- **状态** 已取到主语言词源 · 来源 [ἥδομαι](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B4%CE%BF%CE%BC%CE%B1%CE%B9) · [ἡδύς](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8D%CF%82) · [ἡδόμενον](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8C%CE%BC%CE%B5%CE%BD%CE%BF%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ἡδόμενος；Ancient Greek 部分为屈折形，词源指向 ἥδομαι
- **既有疑问** 待 B 核验：与 hed-sit 异源
- **Ancient Greek · Etymology** · 来自 [ἥδομαι](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B4%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *hwā́domai, from Proto-Indo-European *sweh₂d- (“sweet”).
- **Ancient Greek · Etymology** · 来自 [ἡδύς](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8D%CF%82)
> Masculine from Proto-Hellenic *hwādús, from Proto-Indo-European *swéh₂dus.
>
> Feminine from Proto-Hellenic *hwādéyya, from Proto-Indo-European *sweh₂déwih₂: see -ια (-ia).
>
> Both forms are regardless from *sweh₂d- (“to be sweet”). Cognates include Sanskrit स्वा॒दु (svādú), Latin suāvis, Old English swēte (English sweet), and Albanian shije.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.24 同形异义拆分复核：`sed` ↔ `sed-calm`

> 组类型：同形异义（homographs 互指派生）

#### `sed` · order 166 · 运动·力量

- **断言** `Latin` · originForm `sedeo / sessus` · coreImage 坐·安坐
- **状态** 已取到主语言词源 · 来源 [sedeo](https://en.wiktionary.org/wiki/sedeo) · [sessus](https://en.wiktionary.org/wiki/sessus)
- **既有疑问** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **Latin · Etymology** · 来自 [sedeo](https://en.wiktionary.org/wiki/sedeo)
> From Proto-Italic *sedēō, from earlier *sedējō, from Proto-Indo-European *sed-éh₁-ye-ti (*eh₁-stative), from *sed-, the same root as sīdō (“to settle, sink down”).[1]
>
> Cognates include Sanskrit सीद॑ति (sī́dati), Old Church Slavonic сѣдѣти (sěděti), Old English sittan (English sit).
>
> The perfect sēdī was originally the perfect of the related third-conjugation verb sīdō; this can be seen in how prefixed derivatives of sīdō use sēdī to form their perfects. The same fact is also demonstrated by Umbrian cognates, which feature 𐌔𐌉𐌔𐌕𐌖 (sistu, 3sg. imp.) (from present stem *sizd-) alongside future perfect sesust (from perfect stem *sezd-).
- **Latin · Etymology** · 来自 [sessus](https://en.wiktionary.org/wiki/sessus)
> From sedeō (“to sit”) +‎ -tus (“action noun suffix”). Only once attested in Apuleius, but continued by most Romance varieties.

#### `sed-calm` · order 166 · 变化·状态

- **断言** `Latin` · originForm `sedo / sedatus` · coreImage 安定·镇静
- **状态** 已取到主语言词源 · 来源 [sedo](https://en.wiktionary.org/wiki/sedo) · [sedatus](https://en.wiktionary.org/wiki/sedatus)
- **既有疑问** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **Latin · Etymology 1** · 来自 [sedo](https://en.wiktionary.org/wiki/sedo)
> Derived from sedeō, from Proto-Italic *sedēō, from Proto-Indo-European *sed-.
- **Latin · Etymology 2** · 来自 [sedo](https://en.wiktionary.org/wiki/sedo)
> See the etymology of the corresponding lemma form.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.25 同形异义拆分复核：`stell` ↔ `stell-star`

> 组类型：同形异义（homographs 互指派生）

#### `stell` · order 167 · 运动·力量

- **断言** `Ancient Greek` · originForm `στέλλω / στάλσις / στολή` · coreImage 派遣·整备
- **状态** 已取到主语言词源 · 来源 [στέλλω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AD%CE%BB%CE%BB%CF%89) · [στολή](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%BF%CE%BB%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [στέλλω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AD%CE%BB%CE%BB%CF%89)
> From Proto-Hellenic *stél͏̌l͏̌ō, from Proto-Indo-European *stel- (“to set”). Others have argued for a derivation from a supposed Proto-Indo-European *skʷel- (“to equip”), based on Aeolic forms like σπόλα (spóla) and εὔσπολος (eúspolos), but this is suspect. Beekes instead connects the Aeolic forms to Proto-Indo-European *spel- (“to split”), for which see σπολάς (spolás, “leather garment, jerkin”) for more.[1]
- **Ancient Greek · Etymology** · 来自 [στολή](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%BF%CE%BB%CE%AE)
> From στέλλω (stéllō, “to clothe”) +‎ -η (-ē). Compare deverbal English dress.[1]

#### `stell-star` · order 167 · 自然

- **断言** `Latin` · originForm `stella` · coreImage 星辰·星光
- **状态** 已取到主语言词源 · 来源 [stella](https://en.wiktionary.org/wiki/stella)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [stella](https://en.wiktionary.org/wiki/stella)
> From Proto-Italic *stērlā, diminutive of Proto-Indo-European *h₂stḗr.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.26 同形异义拆分复核：`ten` ↔ `ten-stretch`

> 组类型：同形异义（homographs 互指派生）

#### `ten` · order 168 · 变化·状态

- **断言** `Latin` · originForm `teneo / tentus` · coreImage 握住·守住
- **状态** 已取到主语言词源 · 来源 [teneo](https://en.wiktionary.org/wiki/teneo) · [tentus](https://en.wiktionary.org/wiki/tentus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [teneo](https://en.wiktionary.org/wiki/teneo)
> From Proto-Italic *tenēō, stative from Proto-Indo-European *ten- (“to stretch, draw”).[1] See also Ancient Greek τείνω (teínō), Persian تنیدن (tanidan, “to weave”), Sanskrit तनोति (tanóti) and Old English þennan.
- **Latin · Etymology 1** · 来自 [tentus](https://en.wiktionary.org/wiki/tentus)
> Perfect passive participle of tendō.

#### `ten-stretch` · order 168 · 运动·力量

- **断言** `Ancient Greek` · originForm `τείνω / τόνος / τονικός` · coreImage 拉伸·绷长
- **状态** 已取到主语言词源 · 来源 [τείνω](https://en.wiktionary.org/wiki/%CF%84%CE%B5%CE%AF%CE%BD%CF%89) · [τόνος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BD%CE%BF%CF%82) · [τονικός](https://en.wiktionary.org/wiki/%CF%84%CE%BF%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源
- **Ancient Greek · Etymology** · 来自 [τείνω](https://en.wiktionary.org/wiki/%CF%84%CE%B5%CE%AF%CE%BD%CF%89)
> From Proto-Hellenic *téňňō, from Proto-Indo-European *tén-ye-ti, the innovative ye-present of *ten- (“stretch”) (The present tense system includes a *y progressive aspect marker).[1] Cognates include Sanskrit तनोति (tanóti, “to extend, spread”), Latin tendō, and Old English þennan.
- **Ancient Greek · Etymology** · 来自 [τόνος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BD%CE%BF%CF%82)
> From Proto-Hellenic *tónos, from Proto-Indo-European *tón-os, from *ten- (“stretch”).[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.27 同形异义拆分复核：`min` ↔ `min-jut`

> 组类型：同形异义（homographs 互指派生）

#### `min` · order 174 · 变化·状态

- **断言** `Latin` · originForm `minor / minus` · coreImage 减少·缩小
- **状态** 已取到主语言词源 · 来源 [minor](https://en.wiktionary.org/wiki/minor) · [minus](https://en.wiktionary.org/wiki/minus)
- **既有疑问** 待 B 核验：与 min-jut(mīnēre) 异源
- **Latin · Etymology 1** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *mey-
>
> Proto-Indo-European *-néwti
>
> Proto-Indo-European *minéwti
> Proto-Italic *minuō?
>
> Proto-Indo-European *-yōs
> Proto-Italic *-(j)ōs?
>
> Proto-Italic *minōs
> Latin minor
>
> Inherited from Proto-Italic *minōs (“less”), from Proto-Indo-European *mey- (“small, little”). Related to minuō (“to make smaller, to lessen; to grow less”), nimis (“too much”).[1]
- **Latin · Etymology 2** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *men-
> Proto-Italic *menā
> Proto-Italic *(eks)menāder.
> Latin minae
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin minor
>
> From minae (“threats; menaces”) + -ō (verbal suffix). Doublet of minō.[1]

#### `min-jut` · order 174 · 结构·身体

- **断言** `Latin` · originForm `mineo` · coreImage 突出·耸立
- **状态** 已取到主语言词源 · 来源 [mino](https://en.wiktionary.org/wiki/mino) · [minor](https://en.wiktionary.org/wiki/minor) · [minere](https://en.wiktionary.org/wiki/minere)
- **机器说明** Latin 部分为屈折形，词源指向 minō / minor
- **既有疑问** 待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源
- **Latin · Etymology 1** · 来自 [mino](https://en.wiktionary.org/wiki/mino)
> Etymology tree
>
> Proto-Indo-European *men-
> Proto-Italic *menā
> Proto-Italic *(eks)menāder.
> Latin minae
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin minor
> Latin minō
>
> Collateral form of minor (“to threaten; to goad”). Attested in verb sense 1 in the works of 2nd-century Numidian Latin-language writer, rhetorician and philosopher Apuleius; verb sense 2 is found in numerous later works.[1]
- **Latin · Etymology 2** · 来自 [mino](https://en.wiktionary.org/wiki/mino)
> Etymology tree
>
> Proto-Indo-European *(s)mēy(H)-
> Proto-Indo-European *mēy(H)nis
> Proto-Celtic *meinis
> Gaulish *mēnābor.
> Latin mīna
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin mīnō
>
> From mīna f (“ore; mine”) +‎ -ō (denominative verb suffix), from Gaulish *mēnā (“ore; mine”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.28 同形异义拆分复核：`poli` ↔ `poli-gray`

> 组类型：同形异义（homographs 互指派生）

#### `poli` · order 205 · 结构·身体

- **断言** `Ancient Greek` · originForm `πόλις / πολίτης / πολιτικός` · coreImage 城邦·都市
- **状态** 已取到主语言词源 · 来源 [πόλις](https://en.wiktionary.org/wiki/%CF%80%CF%8C%CE%BB%CE%B9%CF%82) · [πολίτης](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%AF%CF%84%CE%B7%CF%82) · [πολιτικός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：polis(城) 与 polios(灰) 异源
- **Ancient Greek · Etymology** · 来自 [πόλις](https://en.wiktionary.org/wiki/%CF%80%CF%8C%CE%BB%CE%B9%CF%82)
> From Proto-Hellenic *ptólis, from Proto-Indo-European *tpólHis, from *tpelH- (“fortification; city”).[1] The early form πτόλις (ptólis) shows metathesis tp > pt because Ancient Greek stop clusters always end in a coronal. Cognate with Sanskrit पुर॑ (púra, “fortress, city, dwelling”) and Lithuanian pili̇̀s (“stronghold”). Irregular accent on genitive πόλεως (póleōs) is due to a quantitative metathesis from older πόληος (pólēos); genitive plural imitates genitive singular.
- **Ancient Greek · Etymology** · 来自 [πολίτης](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%AF%CF%84%CE%B7%CF%82)
> From πόλις (pólis, “city”) +‎ -της (-tēs). The ῑ from the stem of πόλις led to the backformation -ῑ́της (-ī́tēs), whence the reanalysis πολ-ῑ́της (pol-ī́tēs).

#### `poli-gray` · order 205 · 看·出现

- **断言** `Ancient Greek` · originForm `πολιός / πολιότης` · coreImage 灰白·斑白
- **状态** 已取到主语言词源 · 来源 [πολιός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 polis(城) 异源
- **Ancient Greek · Etymology** · 来自 [πολιός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%8C%CF%82)
> From Proto-Hellenic *pol͏̌l͏̌ós, from Proto-Indo-European *pol-yós, from the root *pelH- (“pale, gray”).
>
> Cognate with Latin palleō (“to be pale, fade”), Proto-Slavic *polvъ (“pale, fallow”), Lithuanian pal̃vas, Proto-Germanic *falwaz (“pale, gray, fallow”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.29 同形异义拆分复核：`ser` ↔ `ser-late` ↔ `ser-silk` ↔ `ser-sow` ↔ `ser-whey`

> 组类型：同形异义（homographs 互指派生）

#### `ser` · order 217 · 结构·身体

- **断言** `Latin` · originForm `sero / sertus` · coreImage 连缀·串接
- **状态** 已取到主语言词源 · 来源 [sero](https://en.wiktionary.org/wiki/sero) · [sertus](https://en.wiktionary.org/wiki/sertus)
- **既有疑问** 待 B 核验：与 ser-sow 或为同动词(serere)异义项
- **Latin · Etymology 1** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> From Proto-Italic *sizō, from Proto-Indo-European *sí-sh₁-e-ti, i-reduplicated thematic present of *seh₁- (“to sow”).[1]
- **Latin · Etymology 2** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> From Proto-Italic *serō, from Proto-Indo-European *sér-e-ti. thematic root present of *ser- (“to bind, put together, to line up”). Cognate with Ancient Greek εἴρω (eírō, “to tie”), Old Lithuanian sėris (“filament”), Old English sierċe (“shirt, coat of mail”, whence sark), and Sanskrit सरत् (sarat, “thread”).[2]

#### `ser-late` · order 217 · 变化·状态

- **断言** `Latin` · originForm `sērus` · coreImage 迟晚·滞后
- **状态** 已取到主语言词源 · 来源 [serus](https://en.wiktionary.org/wiki/serus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [serus](https://en.wiktionary.org/wiki/serus)
> From Proto-Italic *sēros, from Proto-Indo-European *seh₁- (“to be long, lasting, slow”). Cognate with Old Irish sír, Welsh hwyr. See also sērius.[1]

#### `ser-silk` · order 217 · 自然

- **断言** `Ancient Greek` · originForm `σήρ / σηρικός` · coreImage 蚕丝·绸
- **状态** 已取到主语言词源 · 来源 [σήρ](https://en.wiktionary.org/wiki/%CF%83%CE%AE%CF%81) · [σηρικός](https://en.wiktionary.org/wiki/%CF%83%CE%B7%CF%81%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源
- **Ancient Greek · Etymology** · 来自 [σήρ](https://en.wiktionary.org/wiki/%CF%83%CE%AE%CF%81)
> Uncertain, but possibly ultimately from Old Chinese 絲 (*sə, “silk”).
- **Ancient Greek · Etymology** · 来自 [σηρικός](https://en.wiktionary.org/wiki/%CF%83%CE%B7%CF%81%CE%B9%CE%BA%CF%8C%CF%82)
> From σήρ (sḗr, “silkworm”) +‎ -ῐκός (-ĭkós, “-ic”), possibly ultimately from the Old Chinese word for silk.

#### `ser-sow` · order 217 · 出生·起源

- **断言** `Latin` · originForm `sero / satus` · coreImage 播种·植栽
- **状态** 已取到主语言词源 · 来源 [sero](https://en.wiktionary.org/wiki/sero) · [satus](https://en.wiktionary.org/wiki/satus)
- **既有疑问** 待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义
- **Latin · Etymology 1** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> From Proto-Italic *sizō, from Proto-Indo-European *sí-sh₁-e-ti, i-reduplicated thematic present of *seh₁- (“to sow”).[1]
- **Latin · Etymology 2** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> From Proto-Italic *serō, from Proto-Indo-European *sér-e-ti. thematic root present of *ser- (“to bind, put together, to line up”). Cognate with Ancient Greek εἴρω (eírō, “to tie”), Old Lithuanian sėris (“filament”), Old English sierċe (“shirt, coat of mail”, whence sark), and Sanskrit सरत् (sarat, “thread”).[2]

#### `ser-whey` · order 217 · 自然

- **断言** `Latin` · originForm `serum` · coreImage 乳清·浆水
- **状态** 已取到主语言词源 · 来源 [serum](https://en.wiktionary.org/wiki/serum)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [serum](https://en.wiktionary.org/wiki/serum)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-om
>
> Proto-Indo-European *sérom
> Proto-Italic *serom
> Latin serum
>
> From Proto-Italic *serom (“liquid”), from Proto-Indo-European *sér-o- (“flowing, liquid”), from *ser- (“to flow, run”); cognate with Sanskrit सर (sará, “flowing”), सार (sā́ra, “curd, cream”), सारण (sāraṇa, “flowing, buttermilk”), and Ancient Greek ὀρός (orós, “whey, curd, semen”).[1]
- **Latin · Etymology 2** · 来自 [serum](https://en.wiktionary.org/wiki/serum)
> See the etymology of the corresponding lemma form.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.30 同形异义拆分复核：`dem` ↔ `dem-build`

> 组类型：同形异义（homographs 互指派生）

#### `dem` · order 228 · 结构·身体

- **断言** `Ancient Greek` · originForm `δῆμος` · coreImage 民众·人口
- **状态** 已取到主语言词源 · 来源 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
- **既有疑问** 待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源
- **Ancient Greek · Etymology 1** · 来自 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
> Together with Mycenaean Greek 𐀅𐀗 (da-mo), traceable back to Proto-Hellenic *dā́mos, inherited from Proto-Indo-European *déh₂mos (“part, division”), from *deh₂- (“to share, divide”) + *-mos.[1] Equivalent to δαίομαι (daíomai) +‎ -μος (-mos).
- **Ancient Greek · Etymology 2** · 来自 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
> —
> —
> — This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.
> Particularly: “Rare example of a word that doesn't appear to be covered by Beekes. LSJ appears to consider it equivalent to Etymology 1.[2]”
> —

#### `dem-build` · order 228 · 结构·身体

- **断言** `Ancient Greek` · originForm `δέμω / δῶμα / δομή` · coreImage 建造·筑成
- **状态** 已取到主语言词源 · 来源 [δέμω](https://en.wiktionary.org/wiki/%CE%B4%CE%AD%CE%BC%CF%89) · [δῶμα](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%B6%CE%BC%CE%B1)
- **既有疑问** 待 B 核验：与 dem-people(dēmos) 异源
- **Ancient Greek · Etymology** · 来自 [δέμω](https://en.wiktionary.org/wiki/%CE%B4%CE%AD%CE%BC%CF%89)
> From Proto-Hellenic *démō, per Beekes, ultimately from Proto-Indo-European *dem-h₁-, an extension of the root *dem- (“to build”). Cognate with Mycenaean Greek 𐀆𐀕𐀃𐀳 (de-me-o-te).
- **Ancient Greek · Etymology** · 来自 [δῶμα](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%B6%CE%BC%CE%B1)
> Reanalyzed as a -μᾰ-stem from Epic δῶ (dô), from Proto-Indo-European *dṓm (“home; house”).[1] Compare δόμος (dómos), δεσπότης (despótēs).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.31 同形异义拆分复核：`cal` ↔ `cal-beautiful` ↔ `cal-call`

> 组类型：同形异义（homographs 互指派生）

#### `cal` · order 234 · 自然

- **断言** `Latin` · originForm `caleo / calor` · coreImage 灼热·暖
- **状态** 已取到主语言词源 · 来源 [caleo](https://en.wiktionary.org/wiki/caleo) · [calor](https://en.wiktionary.org/wiki/calor)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [caleo](https://en.wiktionary.org/wiki/caleo)
> Etymology tree
>
> Proto-Indo-European *ḱleh₁-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *ḱl̥h₁éh₁yeti
> Proto-Italic *kalēō
> Latin caleō
>
> Inherited from Proto-Italic *kalēō, from Proto-Indo-European *ḱleh₁- (“to be hot”). Compare Proto-Indo-Iranian *ćarHáts, whence Sanskrit शरद् (śarad, “autumn”) and Persian سال (sâl, “year”), as well as Latvian silts (“warm”) and Welsh clyd (“id”).[1]
- **Latin · Etymology** · 来自 [calor](https://en.wiktionary.org/wiki/calor)
> From caleō (“to be warm, hot”) + -or.

#### `cal-beautiful` · order 234 · 看·出现

- **断言** `Ancient Greek` · originForm `καλός / κάλλος / κάλλιστος` · coreImage 美丽·华美
- **状态** 已取到主语言词源 · 来源 [καλός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BB%CF%8C%CF%82) · [κάλλος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%BF%CF%82) · [κάλλιστος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%B9%CF%83%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源
- **Ancient Greek · Etymology** · 来自 [καλός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BB%CF%8C%CF%82)
> From Proto-Hellenic *kalwós, probably from Proto-Indo-European *kal-wo-s, formed from *kal- (“beautiful”).[1]
>
> Cognate with Sanskrit कल्य (kalya), Sanskrit क॒ल्याण॑ (kalyā́ṇa), Albanian kolmë. Note also Proto-Germanic *haliþaz (“hero”).
- **Ancient Greek · Etymology** · 来自 [κάλλος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%BF%CF%82)
> From κᾰλός (kălós, “good, beautiful, noble”).

#### `cal-call` · order 234 · 说·称呼

- **断言** `Latin` · originForm `calo` · coreImage 呼唤·召集
- **状态** 已取到主语言词源 · 来源 [calo](https://en.wiktionary.org/wiki/calo)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [calo](https://en.wiktionary.org/wiki/calo)
> From Proto-Italic *kalō, from Proto-Indo-European *kelh₁- (“to call, shout”).[1]
>
> Cognate with Latin clāmō, clārus, classis, concilium, Ancient Greek καλέω (kaléō), Old English hlōwan (“to make a loud noise, roar, bellow”) (whence English low (“to moo”)). Another possible cognate is Proto-Slavic *kolkolъ (“bell”).
- **Latin · Etymology 2** · 来自 [calo](https://en.wiktionary.org/wiki/calo)
> Unknown.[1] One possibility is a substrate.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.32 同形异义拆分复核：`col` ↔ `col-strain`

> 组类型：同形异义（homographs 互指派生）

#### `col` · order 235 · 自然

- **断言** `Latin` · originForm `colo / cultus` · coreImage 耕作·栖居
- **状态** 已取到主语言词源 · 来源 [colo](https://en.wiktionary.org/wiki/colo) · [cultus](https://en.wiktionary.org/wiki/cultus)
- **既有疑问** 待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源
- **Latin · Etymology 1** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Proto-Indo-European *kʷelh₁-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *kʷélh₁eti
> Proto-Italic *kʷelō
> Latin colō
>
> From Proto-Italic *kʷelō, from Proto-Indo-European *kʷelh₁- (“to move, to turn (around), to revolve around, and therefore to sojourn, to dwell”).[1] The same root also gave in-quil-īnus (“inhabitant”) and anculus (“servant”).
>
> Cognates include Ancient Greek πέλω (pélō), πόλος (pólos), τέλλω (téllō), τέλος (télos), τῆλε (têle), πάλαι (pálai), κύκλος (kúklos), Sanskrit चरति (cárati), English wheel, Russian колесо́ (kolesó).
- **Latin · Etymology 2** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Latin cōlum
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin cōlō
>
> From cōlum (“colander, strainer”) + -ō.

#### `col-strain` · order 235 · 变化·状态

- **断言** `Latin` · originForm `colare / cōlum` · coreImage 过滤·滤清
- **状态** 已取到主语言词源 · 来源 [colo](https://en.wiktionary.org/wiki/colo) · [colum](https://en.wiktionary.org/wiki/colum) · [colare](https://en.wiktionary.org/wiki/colare)
- **机器说明** Latin 部分为屈折形，词源指向 colō / cōlō
- **既有疑问** 待 B 核验：与 col-cultivate(colere) 是否同源
- **Latin · Etymology 1** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Proto-Indo-European *kʷelh₁-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *kʷélh₁eti
> Proto-Italic *kʷelō
> Latin colō
>
> From Proto-Italic *kʷelō, from Proto-Indo-European *kʷelh₁- (“to move, to turn (around), to revolve around, and therefore to sojourn, to dwell”).[1] The same root also gave in-quil-īnus (“inhabitant”) and anculus (“servant”).
>
> Cognates include Ancient Greek πέλω (pélō), πόλος (pólos), τέλλω (téllō), τέλος (télos), τῆλε (têle), πάλαι (pálai), κύκλος (kúklos), Sanskrit चरति (cárati), English wheel, Russian колесо́ (kolesó).
- **Latin · Etymology 2** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Latin cōlum
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin cōlō
>
> From cōlum (“colander, strainer”) + -ō.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.33 同形异义拆分复核：`carp` ↔ `carp-wrist`

> 组类型：同形异义（homographs 互指派生）

#### `carp` · order 242 · 自然

- **断言** `Ancient Greek` · originForm `καρπός` · coreImage 果实·收成
- **状态** 已取到主语言词源 · 来源 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
- **既有疑问** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **Ancient Greek · Etymology 1** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> From Proto-Hellenic *kərpós or *karpós, from Proto-Indo-European *kerp- (“pluck, harvest”), though debated whether via inheritance or borrowing from a different Indo-European branch due to the problematic α (a) in the Greek form.[1] Compare Proto-Germanic *harbistaz (“harvest, autumn”), Proto-Slavic *čerpti (“to scoop, draw”) and Latin carpō (“to pick”), as well as Ancient Greek κείρω (keírō, “to cut off”). More at Etymology 2 below.
>
> Cognate with Mycenaean Greek 𐀏𐀡 (ka-po).
- **Ancient Greek · Etymology 2** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> Uncertain. Perhaps from a Proto-Indo-European *kʷerp- (“to turn”), and related to Proto-Germanic *hwerbaną (“to turn”) (whence English wharf). Other theories take the origin to be the same as that of Etymology 1.[3]

#### `carp-wrist` · order 242 · 结构·身体

- **断言** `Ancient Greek` · originForm `καρπός` · coreImage 手腕·腕
- **状态** 已取到主语言词源 · 来源 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
- **既有疑问** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **Ancient Greek · Etymology 1** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> From Proto-Hellenic *kərpós or *karpós, from Proto-Indo-European *kerp- (“pluck, harvest”), though debated whether via inheritance or borrowing from a different Indo-European branch due to the problematic α (a) in the Greek form.[1] Compare Proto-Germanic *harbistaz (“harvest, autumn”), Proto-Slavic *čerpti (“to scoop, draw”) and Latin carpō (“to pick”), as well as Ancient Greek κείρω (keírō, “to cut off”). More at Etymology 2 below.
>
> Cognate with Mycenaean Greek 𐀏𐀡 (ka-po).
- **Ancient Greek · Etymology 2** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> Uncertain. Perhaps from a Proto-Indo-European *kʷerp- (“to turn”), and related to Proto-Germanic *hwerbaną (“to turn”) (whence English wharf). Other theories take the origin to be the same as that of Etymology 1.[3]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.34 同形异义拆分复核：`osm` ↔ `osm-push`

> 组类型：同形异义（homographs 互指派生）

#### `osm` · order 248 · 自然

- **断言** `Ancient Greek` · originForm `ὀσμή / ὄσμησις` · coreImage 气味·嗅
- **状态** 已取到主语言词源 · 来源 [ὀσμή](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CE%BC%CE%AE)
- **既有疑问** 待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源
- **Ancient Greek · Etymology** · 来自 [ὀσμή](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CE%BC%CE%AE)
> From ὄζω (ózō, “to smell”) +‎ -μή (-mḗ).[1]

#### `osm-push` · order 248 · 运动·力量

- **断言** `Ancient Greek` · originForm `ὠσμός` · coreImage 推压·冲击
- **状态** 已取到主语言词源 · 来源 [ὠσμός](https://en.wiktionary.org/wiki/%E1%BD%A0%CF%83%CE%BC%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 osm-odor(ὀσμή) 异源
- **Ancient Greek · Etymology** · 来自 [ὠσμός](https://en.wiktionary.org/wiki/%E1%BD%A0%CF%83%CE%BC%CF%8C%CF%82)
> From ὠθέω (ōthéō, “to push”) +‎ -μός (-mós).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.35 同形异义拆分复核：`my` ↔ `my-shut`

> 组类型：同形异义（homographs 互指派生）

#### `my` · order 249 · 自然

- **断言** `Ancient Greek` · originForm `μῦς, μυός (mûs, muós), μυών` · coreImage 老鼠·鼠
- **状态** 已取到主语言词源 · 来源 [μῦς](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%A6%CF%82) · [μυών](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8E%CE%BD) · [μυός](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8C%CF%82)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 μῦς
- **既有疑问** 待 B 核验：与 my-shut(Greek muō) 异源
- **Ancient Greek · Etymology** · 来自 [μῦς](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%A6%CF%82)
> From Proto-Hellenic *mū́s, from Proto-Indo-European *múHs (“mouse”). Cognates include Latin mūs, Sanskrit मूष् (mū́ṣ), Old Armenian մուկն (mukn) and Old English mūs (English mouse).[1]
- **Ancient Greek · Etymology** · 来自 [μυών](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8E%CE%BD)
> From μῦς (mûs) +‎ -ών (-ṓn).

#### `my-shut` · order 249 · 看·出现

- **断言** `Ancient Greek` · originForm `μύω / μύσις` · coreImage 闭眼·眯合
- **状态** 已取到主语言词源 · 来源 [μύω](https://en.wiktionary.org/wiki/%CE%BC%CF%8D%CF%89)
- **既有疑问** 待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源
- **Ancient Greek · Etymology** · 来自 [μύω](https://en.wiktionary.org/wiki/%CE%BC%CF%8D%CF%89)
> From Proto-Indo-European *mewH-ye-, from *mewH- (“to shut”); cognate with Latin mutus, Sanskrit मूक (mū́ka, “mute”). Alternatively, from Proto-Indo-European *mews-ye-, from *mews- (“to shut”), and cognate with Palaic [script needed] (muš-, “to satiate oneself”), though this is semantically unconvincing.[1]

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.36 同族待判：graph ↔ gramm：同 lemma(γράφω) 名词干/动词干，是否合并

> 组类型：同族/同形但未互指（人工列出）

#### `graph` · order 104 · 真理·词语

- **断言** `Ancient Greek` · originForm `γράφω / γραφικός / γραφή` · coreImage 书写·描画
- **状态** 已取到主语言词源 · 来源 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89) · [γραφικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%B9%CE%BA%CF%8C%CF%82) · [γραφή](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%AE)
- **既有疑问** 待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）
- **Ancient Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Proto-Hellenic *grə́pʰō, from Proto-Indo-European *gerbʰ-.[1] Cognates include Old English ċeorfan (English carve), Old Church Slavonic жрѣбъ (žrěbŭ).
- **Italiot Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Ancient Greek γράφω (gráphō), from Proto-Hellenic *grəpʰō, from Proto-Indo-European *gerbʰ-.

#### `gramm` · order 106 · 真理·词语

- **断言** `Ancient Greek` · originForm `γράφω / γράμμα / γραμματικός` · coreImage 文字·字迹
- **状态** 已取到主语言词源 · 来源 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89) · [γράμμα](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CE%BC%CE%BC%CE%B1) · [γραμματικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定
- **Ancient Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Proto-Hellenic *grə́pʰō, from Proto-Indo-European *gerbʰ-.[1] Cognates include Old English ċeorfan (English carve), Old Church Slavonic жрѣбъ (žrěbŭ).
- **Italiot Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Ancient Greek γράφω (gráphō), from Proto-Hellenic *grəpʰō, from Proto-Indo-European *gerbʰ-.

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.37 同族待判：pand ↔ pati：分词 passus 同形但异源

> 组类型：同族/同形但未互指（人工列出）

#### `pand` · order 101 · 看·出现

- **断言** `Latin` · originForm `pando / pansus / passus` · coreImage 摊开·铺展
- **状态** 已取到主语言词源 · 来源 [pando](https://en.wiktionary.org/wiki/pando) · [passus](https://en.wiktionary.org/wiki/passus)
- **既有疑问** 待 B 核验：分词 passus 与 pati 的 passus 同形但异源
- **Latin · Etymology 1** · 来自 [pando](https://en.wiktionary.org/wiki/pando)
> Etymology tree
>
> Proto-Indo-European *peth₂-
>
> Proto-Indo-European *-né-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *ptnéh₂ti
> Proto-Italic *pandō
> Latin pandō
>
> From Proto-Italic *pandō, from Proto-Indo-European *peth₂- (“to spread out”). Cognate with pateō, Ancient Greek πέταλον (pétalon, “leaf”).
- **Latin · Etymology 2** · 来自 [pando](https://en.wiktionary.org/wiki/pando)
> Etymology tree
>
> Latin pandus
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin pandō
>
> From pandus (“turned”) + -ō (verb-forming suffix).

#### `pati` · order 171 · 变化·状态

- **断言** `Latin` · originForm `patior / passus` · coreImage 受苦·隐忍
- **状态** 已取到主语言词源 · 来源 [patior](https://en.wiktionary.org/wiki/patior) · [passus](https://en.wiktionary.org/wiki/passus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [patior](https://en.wiktionary.org/wiki/patior)
> Etymology tree
>
> Proto-Indo-European *peh₁-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *ph₁tós
> Proto-Italic *patosder.?
>
> Proto-Indo-European *pet-der.?
>
> Latin patior
>
> Apparently denominative from Proto-Italic *patos, from Proto-Indo-European *ph₁-tós, participle of *peh₁- (“to hurt”), though this morphology would be highly irregular.[1] Cognate with paene, paeniteō, pēnūria, Ancient Greek πῆμα (pêma), πηρός (pērós), Old English feond (“devil, enemy”) (English fiend), Gothic 𐍆𐌰𐌹𐌰𐌽 (faian, “to blame”), Proto-Slavic *patiti (“to suffer, to fare misfortune”).
>
> An alternative theory derives the word from Proto-Indo-European *pet- (“to fly, fall”), with semantic shift "to befall" > "to ex
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Perfect passive participle of pandō (“to spread out to dry”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

### 2.38 同族待判：fac ↔ fic：facere 词干变体（已分列，lemma 均指 facere）

> 组类型：同族/同形但未互指（人工列出）

#### `fac` · order 22 · 做·产生

- **断言** `Latin` · originForm `facere（做、制造）；分词 factus` · coreImage 做·制造
- **状态** 已取到主语言词源 · 来源 [facio](https://en.wiktionary.org/wiki/facio) · [factus](https://en.wiktionary.org/wiki/factus) · [facere](https://en.wiktionary.org/wiki/facere)
- **机器说明** Latin 部分为屈折形，词源指向 faciō
- **Latin · Etymology** · 来自 [facio](https://en.wiktionary.org/wiki/facio)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Inherited from Proto-Italic *fakjō, from Proto-Indo-European *dʰh₁k-yé-ti (“to put, place”). Doublet of -ficō.[1]
>
> The passive voice is suppletively provided by the etymologically unrelated fīō (“to become”).
- **Latin · Etymology 1** · 来自 [factus](https://en.wiktionary.org/wiki/factus)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Proto-Indo-European *-tós
> Proto-Italic *-tos
> Latin -tus
>
> Latin factus
>
> Perfect passive participle of faciō (“to do, make”).

#### `fic` · order 23 · 做·产生

- **断言** `Latin` · originForm `facere 的弱化词干（fic/fec/fect）` · coreImage 做·制造
- **状态** 已取到主语言词源 · 来源 [facio](https://en.wiktionary.org/wiki/facio) · [facere](https://en.wiktionary.org/wiki/facere)
- **机器说明** Latin 部分为屈折形，词源指向 faciō
- **既有疑问** fic 与 fac 为同族词干变体，schema 中 lemma 均指 facere
- **Latin · Etymology** · 来自 [facio](https://en.wiktionary.org/wiki/facio)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Inherited from Proto-Italic *fakjō, from Proto-Indo-European *dʰh₁k-yé-ti (“to put, place”). Doublet of -ficō.[1]
>
> The passive voice is suppletively provided by the etymologically unrelated fīō (“to become”).

**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留

**依据（引用引文要点）**：________________________________________________

## §3 全量词源证据（按教学 order）

### 1. `gen` · order 1 · 出生·起源 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `gignere / genus / genus, generis` · coreImage 出生·产生 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [gigno](https://en.wiktionary.org/wiki/gigno) · [genus](https://en.wiktionary.org/wiki/genus) · [gener](https://en.wiktionary.org/wiki/gener) · [gignere](https://en.wiktionary.org/wiki/gignere)
- **机器说明** Latin 部分为屈折形，词源指向 gignō；Latin 部分为屈折形，词源指向 genus / gener
- **既有疑问** 核验：gignere(出生) 与 genus(种类) 是否同源分支
- **Latin · Etymology** · 来自 [gigno](https://en.wiktionary.org/wiki/gigno)
> Etymology tree
>
> Proto-Indo-European *ǵenh₁-redup.
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *ǵíǵn̥h₁etider.
> Proto-Italic *gignō
> Latin gignō
>
> From Proto-Italic *gignō, from Proto-Indo-European *ǵíǵn̥h₁eti, the reduplicated present stem of *ǵenh₁- (“to produce, beget”).[1] The perfect form genuī may derive from a Proto-Italic aorist stem *gena-, itself perhaps from an original root aorist *ǵénh₁t.[1][2] De Vaan suggests that the perfect participle form genitus may have replaced earlier *gnātos on the model of the aoristic form genuī. The original perfect participle may be continued by prōgnātus and nātus.[1][3]
>
> Cognate to Ancient Greek γίγνομαι (gígnomai, “to come into being, to be born, to take place”).[1]
- **Latin · Etymology 1** · 来自 [genus](https://en.wiktionary.org/wiki/genus)
> Etymology tree
>
> Proto-Indo-European *ǵenh₁-
>
> Proto-Indo-European *-os
>
> Proto-Indo-European *ǵénh₁os
> Proto-Italic *genos
> Latin genus
>
> From Proto-Italic *genos, from Proto-Indo-European *ǵénh₁os n (“race”), from the root *ǵenh₁- (“to produce, beget”); compare also gēns, gignō and -gnus, from the same root.[1] The genitive gener-is (< PIE *ǵénh₁es-os) displays the sound shift -r- < intervocalic *-s-, through which the Old Latin form *genes-is can be reconstructed.
>
> Cognates include Ancient Greek γένος (génos, “race, stock, kin, kind”), Sanskrit जनस् (jánas, “race, class of beings”), Proto-Celtic *genos (“birth; family”), and English kin. Doublet of genea.
- **Latin · Etymology 2** · 来自 [genus](https://en.wiktionary.org/wiki/genus)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [gener](https://en.wiktionary.org/wiki/gener)
> From Proto-Italic *genros, from Proto-Indo-European *ǵm̥ros, from Proto-Indo-European *ǵem-.[1] The current form can be derived from a byform *gemros, assimilating the nasal to make *genros, from which derives a second-declension r-stem.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 2. `nat` · order 2 · 出生·起源 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `nasci, natus` · coreImage 出生·天生 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [nascor](https://en.wiktionary.org/wiki/nascor) · [natus](https://en.wiktionary.org/wiki/natus) · [nasci](https://en.wiktionary.org/wiki/nasci)
- **机器说明** Latin 部分为屈折形，词源指向 nāscor
- **Latin · Etymology** · 来自 [nascor](https://en.wiktionary.org/wiki/nascor)
> From Proto-Italic *gnāskōr, from Proto-Indo-European *ǵenh₁- (“to give birth”), with the inchoative suffix -scō from Proto-Indo-European *-sḱéti.[1] The word-initial *gn- was regularly simplified to n-; however, gnātus is attested in Old Latin as an alternative form of the perfect active participle nātus "born", and also (more frequently) as an early form of the noun nātus "son". As a noun, gnātus continued to be used by later authors as a (mostly poetic) archaism. Related to gignō (“to beget; to give birth to; to bring forth”). Cognate with Ancient Greek γεννάω (gennáō, “to beget”).
- **Latin · Etymology 1** · 来自 [natus](https://en.wiktionary.org/wiki/natus)
> Perfect active participle of nāscor (“to be born”). From older gnātus, from Proto-Italic *gnātos, from Proto-Indo-European *ǵn̥h₁tós (“produced, given birth”), from *ǵenh₁- (“to produce, give birth, beget”). The form genitus (used as the perfect passive participle of gignō) is a later creation, and forms a doublet.
- **Latin · Etymology 2** · 来自 [natus](https://en.wiktionary.org/wiki/natus)
> From nāscor (“to be born”) +‎ -tus.
- **同形互指** nat(nation 缩写，非词根)
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 3. `orth` · order 3 · 出生·起源 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `orthos（直的、正确的）` · coreImage 直·正 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ὀρθός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%81%CE%B8%CF%8C%CF%82)
- **Ancient Greek · Etymology** · 来自 [ὀρθός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%81%CE%B8%CF%8C%CF%82)
> From Proto-Hellenic *ortʰwós, from Proto-Indo-European *h₃r̥dʰwós, from *h₃erdʰ- (“upright”). Cognate with Latin arduus, Sanskrit ऊर्ध्व (ūrdhvá).[1] It is possible that the term could also relate to Mycenaean Greek 𐀃𐁍𐀸𐀃 (o-two-we-o).[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 4. `vern` · order 4 · 出生·起源 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `ver, verna, vernus（春天）` · coreImage 春天·新生 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ver](https://en.wiktionary.org/wiki/ver) · [verna](https://en.wiktionary.org/wiki/verna) · [vernus](https://en.wiktionary.org/wiki/vernus)
- **Latin · Etymology** · 来自 [ver](https://en.wiktionary.org/wiki/ver)
> From Proto-Italic *wezor (stem *wezn-), from Proto-Indo-European *wósr̥ (“spring”). The original Italic form gave *veror, genitive *vēnis, with *-s- lost before -n- with lengthening of the preceding vowel, as is usual in Latin. The -n- of the genitive stem was then replaced by the -r- of the nominative, and the genitive stem was then extended back to the nominative.[1]
>
> Cognate with Ancient Greek ἔᾰρ (éăr), Old Norse vár, Lithuanian vasara, Sanskrit वसर् (vasar, combining form of उ॒षस् (uṣás, “morning”)) and व॒स॒न्त (vasantá, “spring”), Persian بهار (bahâr, “spring”), Old Armenian գարուն (garun), and Old Church Slavonic весна (vesna).
- **Latin · Etymology 1** · 来自 [verna](https://en.wiktionary.org/wiki/verna)
> Possibly an Etruscan borrowing,[1] though a Proto-Indo-European origin would suggest connections with Sanskrit वास्तु॑ (vā́stu, “house”), Ancient Greek ᾰ̓́στῠ (ắstŭ), Latin vās, Old Norse vist, all referring to "abode" or "utensils".
- **Latin · Etymology 2** · 来自 [verna](https://en.wiktionary.org/wiki/verna)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [vernus](https://en.wiktionary.org/wiki/vernus)
> Ultimately derived from Proto-Indo-European *wósr̥ (“spring”) (also reconstructed alternatively as *wésr̥ or *wḗsr̥), the root of Latin vēr (“spring”). The details of the derivation differ between sources. Possibly the reflex of a deadverbial adjective in *-no- built on a locative form of the Proto-Indo-European *wósr̥ / *wésr̥ / *wḗsr̥ noun. According to one hypothesis, *vērno- developed from syncope of *-i- in a pre-form *vēri-no-, built on a reconstructed locative singular case-form *vēri[1][2][3] (compare the leveled stem vēr- seen in inflected forms of the Latin noun vēr). Gąsiorowski 2012 instead proposes the following derivation from the PIE locative stem *wesri, where the final Latin form vernus results from haplology or syncope of *er: *wesri-no- → *wezr̥₂no- → *wererno- → vernus.[4] As an alternative to derivation from a locative form, De Vaan suggests that the word could come from *wesinos (with rhotacism of *s and syncope of *i).[2] By surface analysis, vēr +‎ -nus.
- **同形互指** ver(vērus 真实) —— 见 ver ｜ ver/vers(vertere 转) —— 见 vers
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 5. `cog` · order 5 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `cognoscere（co- + gnoscere）` · coreImage 共同认识 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [cognosco](https://en.wiktionary.org/wiki/cognosco) · [cognoscere](https://en.wiktionary.org/wiki/cognoscere)
- **机器说明** Latin 部分为屈折形，词源指向 cognōscō
- **Latin · Etymology** · 来自 [cognosco](https://en.wiktionary.org/wiki/cognosco)
> Etymology tree
>
> Proto-Indo-European *ḱe?
> Proto-Indo-European *ḱóm
> Proto-Italic *kom
> Proto-Italic *kom-
> Latin con-
>
> Proto-Indo-European *ǵneh₃-
>
> Proto-Indo-European *-sḱéti
>
> Proto-Indo-European *ǵn̥h₃sḱéti
> Proto-Italic *gnōskō
> Latin gnōscō
>
> Latin cognōscō
>
> From con- (prefix indicating completion) + gnōscō (“to know”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 6. `noc-harm` · order 6 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `nocēre（伤害）` · coreImage 伤害 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [noceo](https://en.wiktionary.org/wiki/noceo) · [nocere](https://en.wiktionary.org/wiki/nocere)
- **机器说明** Latin 部分为屈折形，词源指向 noceō
- **Latin · Etymology** · 来自 [noceo](https://en.wiktionary.org/wiki/noceo)
> Etymology tree
>
> Proto-Indo-European *neḱ-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *noḱéyeti
> Proto-Italic *nokeō
> Latin noceo
>
> From Proto-Italic *nokeō, from earlier *nokejō, from Proto-Indo-European *noḱ-éye-ti, causative of the root *neḱ- (“perish, disappear”). Cognate with Sanskrit नश्यति (naśyati, “disappear, perish”).[1]
- **同形互指** noc(noscere 知道) —— 见 noc-know
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 7. `noc-know` · order 6 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `noscere（知道）` · coreImage 知道 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [nosco](https://en.wiktionary.org/wiki/nosco) · [noscere](https://en.wiktionary.org/wiki/noscere)
- **机器说明** Latin 部分为屈折形，词源指向 nōscō
- **Latin · Etymology** · 来自 [nosco](https://en.wiktionary.org/wiki/nosco)
> Etymology tree
>
> Proto-Indo-European *ǵneh₃-
>
> Proto-Indo-European *-sḱéti
>
> Proto-Indo-European *ǵn̥h₃sḱéti
> Proto-Italic *gnōskō
> Latin gnōscō
> Latin nōscō
>
> From earlier gnōscō, from Proto-Italic *gnōskō, from Proto-Indo-European *ǵn̥h₃sḱéti.[1] The perfect form nōvī might serve as a replacement for an earlier root aorist from Proto-Indo-European *ǵnéh₃t.[2] The PIE adjective *ǵn̥h₃tós (“known”) should have yielded *nātus, which would have been identical with nātus. It is possible that the full-grade vocalism was introduced to avoid homophony.[1] Cognate with Ancient Greek γιγνώσκω (gignṓskō).
- **同形互指** noc(nocēre 伤害) —— 见 noc-harm
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 8. `nov` · order 7 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `novus（新的）` · coreImage 新 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [novus](https://en.wiktionary.org/wiki/novus)
- **Latin · Etymology** · 来自 [novus](https://en.wiktionary.org/wiki/novus)
> From Proto-Italic *nowos, from Proto-Indo-European *néwos. Cognates include Old English nīewe (English new), Ancient Greek νέος (néos), Proto-Slavic *novъ, and Sanskrit नव (náva).[1]
>
> Proto-Italic *nowos fails to become Latin *nuus due to specific conditions in the development of Latin, namely -o-(w)- being in the first syllable, whereas *dē nowōd (“anew”) became dēnuō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 9. `sci` · order 8 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `scire（知道）` · coreImage 知道 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [scio](https://en.wiktionary.org/wiki/scio) · [scire](https://en.wiktionary.org/wiki/scire)
- **机器说明** Latin 部分为屈折形，词源指向 sciō
- **Latin · Etymology 1** · 来自 [scio](https://en.wiktionary.org/wiki/scio)
> Etymology tree
>
> Proto-Indo-European *sek-
>
> Proto-Indo-European *-éyti
>
> ?Proto-Indo-European *skey-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *skiyéti
> Proto-Italic *skiō
> Latin sciō
>
> De Vaan follows the LIV in tentatively reconstructing Proto-Italic *skiō, from Proto-Indo-European *skey- (“to distinguish, dissect”), in which case related to secō (“to cut off”), signum (“sign”), Ancient Greek σχίζω (skhízō, “to split”) and English shit.[1] He additionally notes the bare verb may be a backformation from negative nesciō, which proposed semantic development is not unusual.
- **Latin · Etymology 2** · 来自 [scio](https://en.wiktionary.org/wiki/scio)
> See the etymology of the corresponding lemma form.
- **同形互指** sci(scindo 劈开·切分) —— 见 scind
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 10. `scind` · order 8 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `scindo` · coreImage 劈开·切分 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [scindo](https://en.wiktionary.org/wiki/scindo)
- **既有疑问** 待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）
- **Latin · Etymology** · 来自 [scindo](https://en.wiktionary.org/wiki/scindo)
> From Proto-Italic *skindō, from Proto-Indo-European *skinédti ~ *skindénti (“to split, to dissect”). Cognate with Ancient Greek σχίζω (skhízō).
- **同形互指** sci(scire 知道) —— 见 sci
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 11. `ment` · order 9 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `mens, mentis（心智）` · coreImage 心智 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [mens](https://en.wiktionary.org/wiki/mens) · [mentum](https://en.wiktionary.org/wiki/mentum) · [mentis](https://en.wiktionary.org/wiki/mentis)
- **机器说明** Latin 部分为屈折形，词源指向 mēns / mentum
- **Latin · Etymology** · 来自 [mens](https://en.wiktionary.org/wiki/mens)
> Etymology tree
>
> Proto-Indo-European *men-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *-is
>
> Proto-Indo-European *-tis
>
> Proto-Indo-European *méntis
> Proto-Italic *mentis
> Latin mens
>
> Inherited from Proto-Italic *mentis, from Proto-Indo-European *méntis (“thought”). Cognate with Sanskrit मति (matí), Ancient Greek αὐτόματος (autómatos), Ancient Greek μάντις (mántis), Russian мнить (mnitʹ, “to think”), Old English ġemynd (whence English mind), Lithuanian mintis (“thought”).[1]
- **Latin · Etymology** · 来自 [mentum](https://en.wiktionary.org/wiki/mentum)
> From Proto-Italic *məntom, from Proto-Indo-European *mn̥tós (“protruding”), from *men- (“to project”). Cognate with Proto-Germanic *munþaz.
- **同形互指** ment(mēnsus 测量) —— 见 ment-measure
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 12. `ment-measure` · order 9 · 知识·思维 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `metīri, mēnsus（测量）` · coreImage 测量 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [metior](https://en.wiktionary.org/wiki/metior) · [mensus](https://en.wiktionary.org/wiki/mensus) · [metiri](https://en.wiktionary.org/wiki/metiri)
- **机器说明** Latin 部分为屈折形，词源指向 mētior
- **Latin · Etymology** · 来自 [metior](https://en.wiktionary.org/wiki/metior)
> From Proto-Italic *mētis, from Proto-Indo-European *meh₁- (“to measure”). Cognates include Ancient Greek μῆτις (mêtis), μέτρον (métron), μέτριος (métrios), Old Church Slavonic мѣра (měra), compare Hungarian mér, Russian ме́ра (méra), Serbo-Croatian mera, ме̏ра, and mjera, mjȅra, and English meal.
>
> The formation of its supine-stem derivatives with interfixed -n- is irregular, probably due to analogy with pēnsus (“weighed”).[1]
- **Latin · Etymology 1** · 来自 [mensus](https://en.wiktionary.org/wiki/mensus)
> Perfect active participle of mētior (“to measure”).
- **Latin · Etymology 2** · 来自 [mensus](https://en.wiktionary.org/wiki/mensus)
> Etymology tree
>
> Proto-Indo-European *med-
> Proto-Indo-European *meh₁-
> Proto-Italic *mētis
> Latin metior
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin mēnsus
>
> From metior + -tus (forming action nouns).
- **同形互指** ment(mens 心智) —— 见 ment
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 13. `vid` · order 10 · 看·出现 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `vidēre（看见）；分词 visus` · coreImage 看见 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [video](https://en.wiktionary.org/wiki/video) · [visus](https://en.wiktionary.org/wiki/visus) · [videre](https://en.wiktionary.org/wiki/videre)
- **机器说明** Latin 部分为屈折形，词源指向 videō / vīdērunt；Latin 部分为屈折形，词源指向 videō
- **Latin · Etymology** · 来自 [video](https://en.wiktionary.org/wiki/video)
> From Proto-Italic *widēō, itself from the root *weyd- (“to know, see”). The term may derive from a Proto-Indo-European stative *wid-éh₁-yeti (“to see”),[1] However, the LIV considers the term to be a more recent innovation.[2] The perfect form vīdī may reflect a Proto-Indo-European root aorist *wéydt, although it may also continue the root perfect *wóyde.[1]
- **Latin · Etymology 1** · 来自 [visus](https://en.wiktionary.org/wiki/visus)
> Etymology tree
>
> Proto-Indo-European *weyd-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *widtós
> Proto-Italic *wissos
> Latin vīsus
>
> Perfect passive participle of videō (“to see”). Diachronically, from Proto-Italic *wissos, from Proto-Indo-European *widtós.
- **Latin · Etymology 2** · 来自 [visus](https://en.wiktionary.org/wiki/visus)
> Fourth-declension noun. From Proto-Italic *weissus or *wissus, from Proto-Indo-European *wéydˢtus. Cognate with Old Irish fius (“knowledge”).
> As with the participle vīsus above, ultimately from the Proto-Indo-European root *weyd- (“to see, know”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 14. `spect` · order 11 · 看·出现 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `specere / spectāre（看）` · coreImage 看 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [specio](https://en.wiktionary.org/wiki/specio) · [specto](https://en.wiktionary.org/wiki/specto) · [specere](https://en.wiktionary.org/wiki/specere)
- **机器说明** Latin 部分为屈折形，词源指向 speciō；Latin 部分为屈折形，词源指向 spectō
- **既有疑问** spec(外貌 species) 与 spect(看) 的关系需核验
- **Latin · Etymology** · 来自 [specio](https://en.wiktionary.org/wiki/specio)
> Inherited from Proto-Italic *spekjō, from Proto-Indo-European *spéḱyeti.[1]
>
> Cognates include Ancient Greek σκέπτομαι (sképtomai), Avestan 𐬯𐬞𐬀𐬯𐬫𐬈𐬌𐬙𐬌 (spasyeiti), and Sanskrit पश्यति (páśyati).
- **Latin · Etymology** · 来自 [specto](https://en.wiktionary.org/wiki/specto)
> Frequentative of speciō (“look at”) via its passive participle spectus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 15. `sco` · order 12 · 看·出现 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `skopein（看、观察）` · coreImage 观察 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [σκοπέω](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BF%CF%80%CE%AD%CF%89) · [σκοπεῖν](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BF%CF%80%CE%B5%E1%BF%96%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 σκοπέω
- **Ancient Greek · Etymology** · 来自 [σκοπέω](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BF%CF%80%CE%AD%CF%89)
> From σκοπός (skopós, “watcher”) +‎ -έω (-éō, denominative verbal suffix), from Proto-Indo-European *sḱop-, the o-grade of *sḱep-, a metathesis of *speḱ-, from which also comes σκέπτομαι (sképtomai, “to consider, think, speculate”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 16. `phane` · order 13 · 看·出现 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `phainein（使显现）` · coreImage 显现 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [φαίνω](https://en.wiktionary.org/wiki/%CF%86%CE%B1%CE%AF%CE%BD%CF%89) · [φαίνειν](https://en.wiktionary.org/wiki/%CF%86%CE%B1%CE%AF%CE%BD%CE%B5%CE%B9%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 φαίνω
- **Ancient Greek · Etymology** · 来自 [φαίνω](https://en.wiktionary.org/wiki/%CF%86%CE%B1%CE%AF%CE%BD%CF%89)
> From Proto-Hellenic *pʰáňňō, from Proto-Indo-European *bʰh₂-n-yé-ti, thematic yé-present of *bʰeh₂- (“to shine”) with an innovative zero-grade nasal infix.[1]
>
> The present tense system includes a *-ϳ- (*-j-) progressive aspect marker.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 17. `ver` · order 14 · 真理·词语 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `vērus（真实的）` · coreImage 真实 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [verus](https://en.wiktionary.org/wiki/verus)
- **既有疑问** ver 有三个同形异义来源，必须分列
- **Latin · Etymology 1** · 来自 [verus](https://en.wiktionary.org/wiki/verus)
> Etymology tree
>
> Proto-Indo-European *weh₁ros
> Proto-Italic *wēros
> Latin verus
>
> Inherited from Proto-Italic *wēros, from Proto-Indo-European *weh₁ros.[1] See also Old English wǣr (“true, correct”), Dutch waar (“true”), German wahr (“true”), Icelandic alvöru (“earnest”), Proto-Slavic *vě̀ra (“faith/belief”).
- **Latin · Etymology 2** · 来自 [verus](https://en.wiktionary.org/wiki/verus)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|verūs}}
  
  ====Noun====
  {{head|la|noun form|head=verūs}}
  
  # {{inflection of|la|verū̆||gen|s}}
  
  ====References====
  * {{R:FEW|14|331|vērus}}
  ```
- **同形互指** ver(ver春天) ｜ ver(vertere 转)
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 18. `dict` · order 15 · 真理·词语 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `dicere（说）；分词 dictus` · coreImage 说·断言 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [dicere](https://en.wiktionary.org/wiki/dicere) · [dictus](https://en.wiktionary.org/wiki/dictus)
- **Latin · Etymology 1** · 来自 [dicere](https://en.wiktionary.org/wiki/dicere)
  ```wikitext
  ====Pronunciation 1====
  * {{la-IPA|dīcere}}
  
  =====Verb=====
  {{head|la|verb form|head=dīcere}}
  
  # {{infl of|la|dīcō<t:to [[say]]>||2|s|pres|pass|ind//imp|;|pres|act|inf}}
  
  ====Pronunciation 2====
  * {{la-IPA|dīcēre}}
  
  =====Verb=====
  {{head|la|verb form|head=dīcēre}}
  
  # {{infl of|la|dīcō<t:to [[say]]>||2|s|fut|pass|ind}}
  ```
- **Latin · Etymology 2** · 来自 [dicere](https://en.wiktionary.org/wiki/dicere)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|dicēre}}
  
  ====Verb====
  {{head|la|verb form|head=dicēre}}
  
  # {{infl of|la|dicō<t:to [[dedicate]]>||2|s|pres|pass|sub}}
  ```
- **Latin · Etymology 1** · 来自 [dictus](https://en.wiktionary.org/wiki/dictus)
> Etymology tree
>
> Proto-Indo-European *deyḱ-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *diktós
> Proto-Italic *diktos
> Latin dictus
>
> Perfect passive participle of dīcō (“to say”).
- **Latin · Etymology 2** · 来自 [dictus](https://en.wiktionary.org/wiki/dictus)
> Etymology tree
>
> Proto-Indo-European *deyḱ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *déyḱeti
> Proto-Italic *deikō
> Latin dīcō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin dictus
>
> From dīcō (“to say”) + -tus (action noun suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 19. `verb` · order 16 · 真理·词语 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `verbum（词、话语）` · coreImage 词语 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [verbum](https://en.wiktionary.org/wiki/verbum)
- **Latin · Etymology** · 来自 [verbum](https://en.wiktionary.org/wiki/verbum)
> From Proto-Italic *werðom, from Proto-Indo-European *werdʰom (“word”).[1] Cognate with Umbrian uerfale, English word.
>
> In the grammatical sense of “verb”, it is a semantic loan from Ancient Greek ῥῆμᾰ (rhêmă).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 20. `log` · order 17 · 说·称呼 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `logos（词、理性、学说）` · coreImage 言说·理性 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [λόγος](https://en.wiktionary.org/wiki/%CE%BB%CF%8C%CE%B3%CE%BF%CF%82)
- **Ancient Greek · Etymology** · 来自 [λόγος](https://en.wiktionary.org/wiki/%CE%BB%CF%8C%CE%B3%CE%BF%CF%82)
> From Proto-Hellenic *lógos, from Proto-Indo-European *leǵ- (“to collect (words)”). See also λέγω (légō, “to reckon, say”).[1]
- **同形互指** log(logios 言说) 与 log(logaria 算) 部分重叠
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 21. `voc` · order 18 · 说·称呼 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `vocāre（召唤）/ vox, vocis（声音）` · coreImage 召唤·发声 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [voco](https://en.wiktionary.org/wiki/voco) · [vox](https://en.wiktionary.org/wiki/vox) · [vocare](https://en.wiktionary.org/wiki/vocare)
- **机器说明** Latin 部分为屈折形，词源指向 vocō；Latin 部分为屈折形，词源指向 vōx
- **Latin · Etymology** · 来自 [voco](https://en.wiktionary.org/wiki/voco)
> Denominal from the oblique Proto-Indo-European stem *wokʷ- of vōx (“voice, speech”).[1]
- **Latin · Etymology** · 来自 [vox](https://en.wiktionary.org/wiki/vox)
> From Proto-Italic *wōks, from Proto-Indo-European *wṓkʷs (“speech, voice”) (with stem vōc- for voqu- from the nominative case), an o-grade root noun of *wekʷ- (“to speak”). Cognates include Sanskrit वाच् (vā́c) and Ancient Greek ὄψ (óps).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 22. `nom` · order 19 · 说·称呼 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `nōmen（名字）` · coreImage 命名 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [nomen](https://en.wiktionary.org/wiki/nomen)
- **Latin · Etymology** · 来自 [nomen](https://en.wiktionary.org/wiki/nomen)
> From Proto-Italic *nōmn̥, from Proto-Indo-European *h₁nómn̥ (“name”).[1] The long ō (and spurious g in compounds) is from false association with gnōscō (“know, recognize”). In the grammatical sense of “noun”, it is a semantic loan from Ancient Greek ὄνομα (ónoma).
>
> Cognate with Hittite 𒆷𒀀𒈠𒀭 (lāman), Ancient Greek ὄνομα (ónoma), Sanskrit नामन् (nā́man), Tocharian A ñom, Old Irish ainmm, Old Church Slavonic имѧ (imę), Old English nama (English name). Doublet of onoma.
- **同形互指** nom(νόμος 法则·秩序) —— 见 nom-law
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 23. `nom-law` · order 19 · 真理·词语 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `νόμος / νομή` · coreImage 法则·秩序 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [νόμος](https://en.wiktionary.org/wiki/%CE%BD%CF%8C%CE%BC%CE%BF%CF%82) · [νομή](https://en.wiktionary.org/wiki/%CE%BD%CE%BF%CE%BC%CE%AE)
- **既有疑问** 待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）
- **Ancient Greek · Etymology** · 来自 [νόμος](https://en.wiktionary.org/wiki/%CE%BD%CF%8C%CE%BC%CE%BF%CF%82)
> From νέμω (némō, “to distribute”) +‎ -ος (-os).[1]
- **Ancient Greek · Etymology** · 来自 [νομή](https://en.wiktionary.org/wiki/%CE%BD%CE%BF%CE%BC%CE%AE)
> From νέμω (némō) +‎ -η (-ē).
- **同形互指** nom(nōmen 命名) —— 见 nom
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 24. `ora` · order 20 · 说·称呼 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `ōs, ōris（嘴、口）/ ōrāre（恳求）` · coreImage 嘴·恳求 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [os](https://en.wiktionary.org/wiki/os) · [oris](https://en.wiktionary.org/wiki/oris) · [oro](https://en.wiktionary.org/wiki/oro) · [orare](https://en.wiktionary.org/wiki/orare)
- **机器说明** Latin 部分为屈折形，词源指向 ōrō
- **既有疑问** ōs(嘴) 与 ōrāre(恳求) 的派生关系需核验
- **Latin · Etymology 1** · 来自 [os](https://en.wiktionary.org/wiki/os)
> ōs mulieris (mouth of a woman)
>
> Latin Wikipedia has an article on:os (anatomia oris)
>
> Wikipedia la
>
> From Proto-Italic *ōs, from Proto-Indo-European *h₃éh₁os.[1] Cognates include Hittite 𒀀𒄿𒅖 (aiš), Sanskrit आस् (ās), Old Irish á, Old English ōr.
- **Latin · Etymology 2** · 来自 [os](https://en.wiktionary.org/wiki/os)
> Latin Wikipedia has an article on:Os (anatomia ossis)
>
> Wikipedia la
>
> ossa manūs (bones of the hand)
> Etymology tree
>
> Proto-Indo-European *h₃ésth₁
> Proto-Italic *ost
> Latin os
>
> From Proto-Indo-European *h₃ésth₁ (“bone”), *h₂óst. Cognates include Ancient Greek ὀστέον (ostéon), Sanskrit अस्थि (asthi) and Old Armenian ոսկր (oskr).
- **Latin · Etymology 1** · 来自 [oris](https://en.wiktionary.org/wiki/oris)
> Contraction of auris.
- **Latin · Etymology 2** · 来自 [oris](https://en.wiktionary.org/wiki/oris)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|ōris}}
  
  ====Noun====
  {{head|la|noun form|head=ōris}}
  
  # {{infl of|la|ōs||gen|s}}
  ```
- **Latin · Etymology 3** · 来自 [oris](https://en.wiktionary.org/wiki/oris)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|ōrīs}}
  
  ====Noun====
  {{head|la|noun form|head=ōrīs}}
  
  # {{infl of|la|ōra||dat//abl|p}}
  ```
- **Latin · Etymology 4** · 来自 [oris](https://en.wiktionary.org/wiki/oris)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|ōrīs}}
  
  ====Noun====
  {{head|la|noun form|head=ōrīs}}
  
  # {{infl of|la|ōrum||dat//abl|p}}
  ```
- **Latin · Etymology 1** · 来自 [oro](https://en.wiktionary.org/wiki/oro)
> The etymology of this word hinges on whether Oscan urust should be accepted as cognate:
>
> If so, this word is from Proto-Indo-European *h₂er- (“to pronounce a ritual”) (Rix reconstructs Proto-Italic *ōrāō[1]), see also Hittite 𒀀𒊑𒉿𒄑𒍣 (a-ru-wa-ez-zi, “to worship, revere”), 𒀀𒊑𒂊𒄑𒍣 (a-ri-e-ez-zi, “to consult an oracle”), Attic Greek ἀρά (ará, “prayer”), and Sanskrit आर्यन्ति (āryanti, “praise”).[2][3]
>
> If not, then a derivation from ōs, ōris (“mouth”) becomes possible; this is still supported by De Vaan.[4][5]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 25. `loq` · order 21 · 说·称呼 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `loquī（说话）` · coreImage 健谈 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [loquor](https://en.wiktionary.org/wiki/loquor) · [loqui](https://en.wiktionary.org/wiki/loqui)
- **机器说明** Latin 部分为屈折形，词源指向 loquor
- **Latin · Etymology** · 来自 [loquor](https://en.wiktionary.org/wiki/loquor)
> De Vaan suggests a derivation from Proto-Italic *tlokʷōr, from Proto-Indo-European *tlokʷ-, from Proto-Indo-European *telkʷ-.[1] The perfect participle locūtus was probably formed in analogy to the type represented by solūtus, which exists beside the perfect form soluī and the base verb solvō.[1][2]
>
> For cognates, compare Sanskrit तर्क (tarka, “conjecture”), Old Church Slavonic тлъкъ (tlŭkŭ, “interpreter”) and Old Irish do·tluchethar (“to ask”), ad·tluchedar (“to thank”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 26. `fac` · order 22 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `facere（做、制造）；分词 factus` · coreImage 做·制造 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [facio](https://en.wiktionary.org/wiki/facio) · [factus](https://en.wiktionary.org/wiki/factus) · [facere](https://en.wiktionary.org/wiki/facere)
- **机器说明** Latin 部分为屈折形，词源指向 faciō
- **Latin · Etymology** · 来自 [facio](https://en.wiktionary.org/wiki/facio)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Inherited from Proto-Italic *fakjō, from Proto-Indo-European *dʰh₁k-yé-ti (“to put, place”). Doublet of -ficō.[1]
>
> The passive voice is suppletively provided by the etymologically unrelated fīō (“to become”).
- **Latin · Etymology 1** · 来自 [factus](https://en.wiktionary.org/wiki/factus)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Proto-Indo-European *-tós
> Proto-Italic *-tos
> Latin -tus
>
> Latin factus
>
> Perfect passive participle of faciō (“to do, make”).
- **Latin · Etymology 2** · 来自 [factus](https://en.wiktionary.org/wiki/factus)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin factus
>
> From faciō (“to do, make”) + -tus (suffix forming action nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 27. `fic` · order 23 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `facere 的弱化词干（fic/fec/fect）` · coreImage 做·制造 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [facio](https://en.wiktionary.org/wiki/facio) · [facere](https://en.wiktionary.org/wiki/facere)
- **机器说明** Latin 部分为屈折形，词源指向 faciō
- **既有疑问** fic 与 fac 为同族词干变体，schema 中 lemma 均指 facere
- **Latin · Etymology** · 来自 [facio](https://en.wiktionary.org/wiki/facio)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-k-?
>
> Proto-Indo-European *dʰeh₁k-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *dʰh₁kyéti
> Proto-Italic *θakjō
> Proto-Italic *fakjō
> Latin faciō
>
> Inherited from Proto-Italic *fakjō, from Proto-Indo-European *dʰh₁k-yé-ti (“to put, place”). Doublet of -ficō.[1]
>
> The passive voice is suppletively provided by the etymologically unrelated fīō (“to become”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 28. `struct` · order 24 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `struere（建造）；分词 structus` · coreImage 建造·堆叠 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [struo](https://en.wiktionary.org/wiki/struo) · [structus](https://en.wiktionary.org/wiki/structus) · [struere](https://en.wiktionary.org/wiki/struere)
- **机器说明** Latin 部分为屈折形，词源指向 struō
- **Latin · Etymology** · 来自 [struo](https://en.wiktionary.org/wiki/struo)
> Etymology tree
>
> Proto-Indo-European *ster-
> Proto-Indo-European *sterh₃-
> Proto-Indo-European *strew-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *stréweti
> Proto-Italic *strowō
> Latin struō
>
> From Proto-Italic *strowō, from Proto-Indo-European *strew- (“to strew, to spread out”). The stems of strūxī and strūctum (for the expected *strōvī and *strūtum) must be analogical on the model of fluō.[1] Cognate with Old English strewian (English strew), Old Norse strá.
- **Latin · Etymology** · 来自 [structus](https://en.wiktionary.org/wiki/structus)
> Perfect passive participle of struō. Displaced Proto-Italic *strutos.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 29. `man` · order 25 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `manus（手）` · coreImage 手 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [manus](https://en.wiktionary.org/wiki/manus)
- **Latin · Etymology 1** · 来自 [manus](https://en.wiktionary.org/wiki/manus)
> From Proto-Italic *manus, further etymology is disputed. Possible cognates include Proto-Germanic *mundō (> Old English mund (“hand, hand of protection, protector”), whence modern English mound), Ancient Greek μάρη (márē, “hand”) (a hapax legomenon of dubious authenticity) and Hittite [script needed] (manii̯aḫḫ-i, “to distribute, entrust”).
>
> Proposals for further etymology include:
>
> a Proto-Indo-European *méh₂-r̥ ~ *mh₂-én-, from *(s)meh₂- (“to beckon, signal”), favoured by Mallory and D. Q. Adams[1]
>
> a Proto-Indo-European *mon-u-, with a later change from mo- to ma- in an open syllable, possibly connected to Old Irish muin (“protection”) too, favoured by Schrijver[2] and De Vaan[3] (although De Vaan finds the Irish term semantically difficult).
- **Latin · Etymology 2** · 来自 [manus](https://en.wiktionary.org/wiki/manus)
> From Proto-Indo-European *meh₂-no- (“good”), from *meh₂- (“timely, opportune”). Compare Old Irish maith (“good”), Welsh mad (“good”), Breton mat (“good”), as well as English matins and mature.[1]
- **同形互指** man(maneo 停留·恒在) —— 见 man-stay ｜ man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy ｜ man(mano 流淌·漫溢) —— 见 man-flow
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 30. `man-crazy` · order 25 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `μαίνομαι / μανία / μανικός` · coreImage 疯狂·狂乱 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [μαίνομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%AF%CE%BD%CE%BF%CE%BC%CE%B1%CE%B9) · [μανία](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%AF%CE%B1) · [μανικός](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）
- **Ancient Greek · Etymology** · 来自 [μαίνομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%AF%CE%BD%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *məňňómai, from Proto-Indo-European *mn̥yétor (“to think”), from *men-.[1][2][3] Cognates include Sanskrit मन्य॑ते (mányate), Old Church Slavonic мьнѣти (mĭněti), Old Irish ·muinethar, and Lithuanian miniu.
- **Ancient Greek · Etymology** · 来自 [μανία](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%AF%CE%B1)
> From μαίνομαι (maínomai, “to be mad”) +‎ -ῐ́ᾱ f (-ĭ́ā).
- **Ancient Greek · Etymology** · 来自 [μανικός](https://en.wiktionary.org/wiki/%CE%BC%CE%B1%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
> From μᾰνῐ́ᾱ (mănĭ́ā) +‎ -ῐκός (-ĭkós).
- **同形互指** man(maneo 停留·恒在) —— 见 man-stay ｜ man(mano 流淌·漫溢) —— 见 man-flow ｜ man(manus 手) —— 见 man
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 31. `man-flow` · order 25 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `mano / mānātus` · coreImage 流淌·漫溢 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [mano](https://en.wiktionary.org/wiki/mano) · [manatus](https://en.wiktionary.org/wiki/manatus)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）
- **Latin · Etymology** · 来自 [mano](https://en.wiktionary.org/wiki/mano)
> Etymology tree
>
> Proto-Indo-European *meh₂-
> Proto-Indo-European *meh₂no-
> Proto-Italic *māno-der.
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin mānō
>
> According to De Vaan, perhaps from a Proto-Indo-European *meh₂-no-, from *meh₂- (“wet, damp”), though he shows some hesitation in ascertaining this root.[1]
- **Latin · Etymology** · 来自 [manatus](https://en.wiktionary.org/wiki/manatus)
> From Spanish manatí, of Cariban origin.
- **同形互指** man(maneo 停留·恒在) —— 见 man-stay ｜ man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy ｜ man(manus 手) —— 见 man
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 32. `man-stay` · order 25 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `maneo / mansus` · coreImage 停留·恒在 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [maneo](https://en.wiktionary.org/wiki/maneo) · [mansus](https://en.wiktionary.org/wiki/mansus)
- **既有疑问** 待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）
- **Latin · Etymology** · 来自 [maneo](https://en.wiktionary.org/wiki/maneo)
> Disputed.
>
> De Vaan argues that the term probably continues a stative term due to the meaning "remain." Thus, he reconstructs Proto-Indo-European *m̥néh₁yeti (“to remain”), a stative verb from *men- (“to stay, stand still”) +‎ *-éh₁yeti. However, Schrijver argues that the expected outcome of a zero-grade form *m̥néh₁yeti would be Proto-Italic *menē-.[1]
>
> Schrijver suggests that that the term may have borrowed the /-o-/ from the perfect form *memon-. Though, De Vaan notes that there is no other conclusive evidence in any Indo-European language for this perfect form. Regardless, Schrijver posits that the term would have then undergone the unrounding of *mo- to *ma-. De Vaan argues that it is unclear why maneō would have undergone such unrounding but not moneō.[1] Schrijver, however, suggests that—unlike moneō—the term was not causative and therefore lacked any analogical pressure to restore the o-vocalism.[2]
>
> An alternative hypothesis proposed by Sihler maintains that the term developed from the pre-form Proto-Italic *menēō and added an /a/ according to the model of terms such as Latin habeō,[3] although De Vaan argues that there is no sufficient reason for supporting such a developm
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [mansus](https://en.wiktionary.org/wiki/mansus)
> Perfect passive participle of maneō (“to stay, remain”).
- **Latin · Etymology 2** · 来自 [mansus](https://en.wiktionary.org/wiki/mansus)
> Perfect passive participle of mandō (“to chew”).
- **同形互指** man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy ｜ man(mano 流淌·漫溢) —— 见 man-flow ｜ man(manus 手) —— 见 man
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 33. `op` · order 26 · 做·产生 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `opus, operis（工作）` · coreImage 劳动 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [opus](https://en.wiktionary.org/wiki/opus) · [operis](https://en.wiktionary.org/wiki/operis)
- **机器说明** Latin 部分存在但无 Etymology 章节
- **Latin · Etymology** · 来自 [opus](https://en.wiktionary.org/wiki/opus)
> From Proto-Italic *opos, from a Proto-Indo-European *h₃ép-os (“work”), from the verbal root *h₃ep- (“to work”), whence also ops and omnis. Cognates include Sanskrit अपस् (ápas, “work, action”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 34. `port` · order 27 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `portāre（搬运）` · coreImage 搬运 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [porto](https://en.wiktionary.org/wiki/porto) · [portare](https://en.wiktionary.org/wiki/portare)
- **机器说明** Latin 部分为屈折形，词源指向 portō
- **Latin · Etymology** · 来自 [porto](https://en.wiktionary.org/wiki/porto)
> Perhaps from Proto-Italic *portāō.[1] Alternatively, it may derive from *poritō, frequentative of Proto-Indo-European *poréyeti (“to make go through”). However, De Vaan rejects the latter explanations and supports the former. Either way, ultimately from *per- (“to go through”). Cognate with porta, portus.
- **同形互指** port(porta 门) —— 见 porta
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 35. `porta` · order 27 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `porta（门）` · coreImage 门 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [porta](https://en.wiktionary.org/wiki/porta)
- **Latin · Etymology 1** · 来自 [porta](https://en.wiktionary.org/wiki/porta)
> Etymology tree
>
> Proto-Indo-European *per-
>
> Proto-Indo-European *-téh₂
>
> Proto-Indo-European *pr̥téh₂
> Proto-Italic *portā
> Latin porta
>
> From Proto-Italic *portā, from Proto-Indo-European *pr̥téh₂, the feminine form of a perfect passive participle from *per- (“to pass through/over”).[1] Doublet of portus and cognate with Ancient Greek πόρος (póros, “means of passage”).
- **Latin · Etymology 2** · 来自 [porta](https://en.wiktionary.org/wiki/porta)
> Inflected form of portō (“carry, bear”).
- **同形互指** port(portāre 搬运) —— 见 port
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 36. `duct` · order 28 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `dūcere（引导）；分词 ductus` · coreImage 引导 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [duco](https://en.wiktionary.org/wiki/duco) · [ductus](https://en.wiktionary.org/wiki/ductus) · [ducere](https://en.wiktionary.org/wiki/ducere)
- **机器说明** Latin 部分为屈折形，词源指向 dūcō
- **Latin · Etymology** · 来自 [duco](https://en.wiktionary.org/wiki/duco)
> Etymology tree
>
> Proto-Indo-European *dewk-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *déwkti
> Proto-Italic *doukō
> Latin duco
>
> From Proto-Italic *doukō, from Proto-Indo-European *déwkti, from the root *dewk- (“to draw, pull”). Cognate with English tow.[1]
- **Latin · Etymology 1** · 来自 [ductus](https://en.wiktionary.org/wiki/ductus)
> Etymology tree
>
> Proto-Indo-European *dewk-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *déwkti
> Proto-Italic *doukō
> Latin dūcō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin ductus
>
> From dūcō (“to lead, conduct, draw”) + -tus (action noun suffix).
- **Latin · Etymology 2** · 来自 [ductus](https://en.wiktionary.org/wiki/ductus)
> Perfect passive participle of dūcō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 37. `gress` · order 29 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `gradī（行走）；分词 gressus` · coreImage 行走 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [gradior](https://en.wiktionary.org/wiki/gradior) · [gressus](https://en.wiktionary.org/wiki/gressus) · [gradi](https://en.wiktionary.org/wiki/gradi)
- **机器说明** Latin 部分为屈折形，词源指向 gradior
- **既有疑问** grad(gredi 现在词干) 与 gress(完成词干) 同族
- **Latin · Etymology** · 来自 [gradior](https://en.wiktionary.org/wiki/gradior)
> From Proto-Indo-European *gʰredʰ- (“to walk, go”). Cognate with Old Irish do·gré, Old Welsh grynnyaw (“to press, thrust”). The traditional connection of Proto-Slavic *gręsti (“to go”) (Old Church Slavonic грѧсти (gręsti, “to come, walk, go”)), Lithuanian gri̇̀dyti (“to go, wander”), and Proto-Germanic *gridiz (“step”) (Gothic 𐌲𐍂𐌹𐌸𐍃 (griþs)), Old High German crit) is contested, as the Germanic and Balto-Slavic forms, as well as Old Irish ad·greinn (“to track, follow”), seem to trace back to a different root, Proto-Indo-European *gʰreydʰ-, instead.[1]
- **Latin · Etymology 1** · 来自 [gressus](https://en.wiktionary.org/wiki/gressus)
> Etymology tree
>
> Proto-Indo-European *gʰredʰ-der.
> Latin gradior
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin gressus
>
> From gradior + -tus.
- **Latin · Etymology 2** · 来自 [gressus](https://en.wiktionary.org/wiki/gressus)
> Perfect active participle of gradior (“step, go, walk”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 38. `tract` · order 30 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `trahere（拉、拖）；分词 tractus` · coreImage 拉·拖 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [traho](https://en.wiktionary.org/wiki/traho) · [tractus](https://en.wiktionary.org/wiki/tractus) · [trahere](https://en.wiktionary.org/wiki/trahere)
- **机器说明** Latin 部分为屈折形，词源指向 trahō
- **Latin · Etymology** · 来自 [traho](https://en.wiktionary.org/wiki/traho)
> Unclear. The -h- would normally correspond to Proto-Indo-European *-ǵʰ- or *-gʰ- (compare veho, from Proto-Italic *weɣō, from Proto-Indo-European *weǵʰ-).
>
> A relationship with Proto-Germanic *draganą (“to drag, draw”) is debated, since Latin initial t- and Germanic initial *d- is not a usual correspondence. Some consider it impossible for both to be inherited from a common Proto-Indo-European root[1][2] (though De Vaan thinks they could be related as loans from some common non-Indo-European source).[2]
>
> Others derive both from a Proto-Indo-European or post-PIE root *dʰragʰ-,[3] with Latin showing a controversial dissimilation to *dragʰ- (Weiss treats the liquid after the first stop as an essential condition for this "Limited Latin Grassmann's Law"), followed by devoicing of dr to tr (a more generally accepted sound change).[4][5] Schrijver argues that the presence of -ā- in the perfect stem and in some related forms such as trāgula is a sure sign of an original laryngeal in the root, and proposes *dʰr(e)Hgʰ- as a possible form.[4]
>
> De Vaan reconstructs a non-Indo-European (substrate) root *trHgʰ- or *trā̆gʰ-, borrowed into Italic and Celtic, as a potential source of both Latin trah
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [tractus](https://en.wiktionary.org/wiki/tractus)
> Perfect passive participle of trahō (“to drag; extract”).
- **Latin · Etymology 2** · 来自 [tractus](https://en.wiktionary.org/wiki/tractus)
> Etymology tree
>
> Proto-Indo-European *dʰregʰ-der.?
> Latin trahō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin tractus
>
> From trahō + -tus (forming action nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 39. `pel` · order 31 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `pellere（推动）；分词 pulsus` · coreImage 推动 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [pello](https://en.wiktionary.org/wiki/pello) · [pulsus](https://en.wiktionary.org/wiki/pulsus) · [pellere](https://en.wiktionary.org/wiki/pellere)
- **机器说明** Latin 部分为屈折形，词源指向 pellō
- **既有疑问** pel(现在词干) 与 puls(完成词干) 同族，词素 lemma 均为 pellere
- **Latin · Etymology** · 来自 [pello](https://en.wiktionary.org/wiki/pello)
> From Proto-Italic *pelnō or *pelnaō, a nasal-infix present derived from Proto-Indo-European *pel- (“to drive, strike, thrust”).[1] See Ancient Greek πάλλω (pállō), πελεμίζω (pelemízō, “shake, cause to tremble”), ψάλλω (psállō), Latin palpō. Unrelated to Greek πέλω (pélō), which means "to stir."
>
> The past participle pulsus is analogous; the logical outcome of Proto-Italic *poltos would have been *pultus; compare pultō and Venetan poltos. See vellō for a similar analogy.
- **Latin · Etymology 1** · 来自 [pulsus](https://en.wiktionary.org/wiki/pulsus)
> Etymology tree
>
> Proto-Indo-European *pel-
> Proto-Indo-European *pelh₂-
>
> Proto-Indo-European *-né-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *pl̥néh₂ti
> Proto-Italic *pelnō
> Latin pellō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -sus
>
> Latin pulsus
>
> From pellō + -sus (action noun).
- **Latin · Etymology 2** · 来自 [pulsus](https://en.wiktionary.org/wiki/pulsus)
> Perfect passive participle of pellō (“push, expel”). Displaced Proto-Italic *poltos, perfect passive participle of *pelnasi (“to bring close”), which would have yielded *pultus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 40. `mit` · order 32 · 运动·力量 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `mittere（发送）；分词 missus` · coreImage 发送 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [mitto](https://en.wiktionary.org/wiki/mitto) · [missus](https://en.wiktionary.org/wiki/missus) · [mittere](https://en.wiktionary.org/wiki/mittere)
- **机器说明** Latin 部分为屈折形，词源指向 mittō
- **Latin · Etymology** · 来自 [mitto](https://en.wiktionary.org/wiki/mitto)
> Likely from mītō via the so-called littera rule, from Proto-Italic *meitō, from Proto-Indo-European *meyth₂- (“exchange, remove”), an extension of the root *mey- (“change”). From the original meaning “to exchange” a semantic shift occurred to “to give, bestow” and then “to let go, send”.
>
> Cognate with South Picene meitims, meitimúm (“monument”, nom. and acc. sg. respectively). External cognates include Sanskrit मेथति (méthati, “to become hostile, quarrel”), and Gothic 𐌹𐌽𐌼𐌰𐌹𐌳𐌾𐌰𐌽 (inmaidjan, “to change”).[1][2] Sihler explains the perfect form mīsī as a derivative of *mīss-, itself from *mīt-s-.[3]
>
> Based on the attested hapax legomenon cōsmittō for committō, some[4] reconstruct the root with an initial s-, but De Vaan regards the hapax as not trustworthy enough. If the root is reconstructed with an initial s-, then the term may connect to Proto-Germanic *smītaną.[5]
- **Latin · Etymology 1** · 来自 [missus](https://en.wiktionary.org/wiki/missus)
> Etymology tree
>
> Proto-Indo-European *mey-?
> Proto-Indo-European *meyth₂-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *méyth₂eti
> Proto-Italic *meitō
> Old Latin mītō
> Latin mittō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin missus
>
> From mittō (“to send, to shoot, to let”) + -tus.
- **Latin · Etymology 2** · 来自 [missus](https://en.wiktionary.org/wiki/missus)
> Perfect passive participle of mittō (“send, dispatch”)
- **同形互指** mit(μίτος 丝线·经纬) —— 见 mit-thread
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 41. `mit-thread` · order 32 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `μίτος` · coreImage 丝线·经纬 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [μίτος](https://en.wiktionary.org/wiki/%CE%BC%CE%AF%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）
- **Ancient Greek · Etymology** · 来自 [μίτος](https://en.wiktionary.org/wiki/%CE%BC%CE%AF%CF%84%CE%BF%CF%82)
> Maybe from Proto-Indo-European *mey- (“to bind”), like μίτρα (mítra).
- **同形互指** mit(mittere 发送) —— 见 mit
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 42. `vers` · order 33 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `vertere（转动）；分词 versus` · coreImage 转动 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [verto](https://en.wiktionary.org/wiki/verto) · [versus](https://en.wiktionary.org/wiki/versus) · [vertere](https://en.wiktionary.org/wiki/vertere)
- **机器说明** Latin 部分为屈折形，词源指向 vertō
- **Latin · Etymology** · 来自 [verto](https://en.wiktionary.org/wiki/verto)
> From Proto-Italic *wertō, from Proto-Indo-European *wert-.[1]
>
> Cognates include Sanskrit वर्तते (vártate, “to turn”), Avestan 𐬬𐬀𐬭𐬆𐬙 (varət), Russian вертеть (vertetʹ, “to rotate”)), Proto-Baltic *wert- (Lithuanian ver̃sti), Persian گرد (gard, “grow; turn”), Proto-Germanic *werþaną (“to become”) (Old English weorþan (“to happen”), English worth), Old Irish dofortad (“to pour out”).
- **Latin · Etymology 1** · 来自 [versus](https://en.wiktionary.org/wiki/versus)
> Etymology tree
>
> Proto-Indo-European *wert-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *wr̥ttós
> Proto-Italic *worssosder.
> Latin vorsus
> Latin versus
>
> From earlier vorsus, from Proto-Italic *worssos, from Proto-Indo-European *wr̥ttós, from *wert- + *-tós.
- **Latin · Etymology 2** · 来自 [versus](https://en.wiktionary.org/wiki/versus)
> Adverbial use of versus (“turned”).
- **Latin · Etymology 3** · 来自 [versus](https://en.wiktionary.org/wiki/versus)
> Etymology tree
>
> Proto-Indo-European *wert-
>
> Proto-Indo-European *-eti
> Proto-Indo-European *-etor
>
> Proto-Indo-European *wértetor
> Proto-Italic *wertō
> Latin vertō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin versus
>
> From vertō + -tus (forming action nouns).
- **Latin · Etymology 4** · 来自 [versus](https://en.wiktionary.org/wiki/versus)
> Perfect passive participle of verrō (“to sweep”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 43. `rupt` · order 34 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `rumpere（打破）；分词 ruptus` · coreImage 破裂 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [rumpo](https://en.wiktionary.org/wiki/rumpo) · [ruptus](https://en.wiktionary.org/wiki/ruptus) · [rumpere](https://en.wiktionary.org/wiki/rumpere)
- **机器说明** Latin 部分为屈折形，词源指向 rumpō
- **Latin · Etymology** · 来自 [rumpo](https://en.wiktionary.org/wiki/rumpo)
> Inherited from Proto-Italic *rumpō, from Proto-Indo-European *Hrunépti ~ *Hrumpénti, nasal-infixed present from the root *Hrewp- (“break”). Cognate with Sanskrit लुम्पति (lumpáti).[1]
- **Latin · Etymology** · 来自 [ruptus](https://en.wiktionary.org/wiki/ruptus)
> Perfect passive participle of rumpō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 44. `form` · order 35 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `fōrma（形状）` · coreImage 形状 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [forma](https://en.wiktionary.org/wiki/forma)
- **Latin · Etymology** · 来自 [forma](https://en.wiktionary.org/wiki/forma)
> Unknown. Perhaps from an Etruscan *morma, from Ancient Greek μορφή (morphḗ, “shape, fashion, appearance, outward form, contour, figure”), with dissimilation *m-m > *f-m, as seen in formīca (“ant”) and formīdō (“ghost, scarecrow”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 45. `press` · order 36 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `premere（压）；分词 pressus` · coreImage 按压 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [premo](https://en.wiktionary.org/wiki/premo) · [pressus](https://en.wiktionary.org/wiki/pressus) · [premere](https://en.wiktionary.org/wiki/premere)
- **机器说明** Latin 部分为屈折形，词源指向 premō
- **Latin · Etymology** · 来自 [premo](https://en.wiktionary.org/wiki/premo)
> Forms not built on the present stem probably come from Proto-Italic *pres-, from Proto-Indo-European *pr-es- (“to press”), from *per- (“to push, beat, press”). The present stem is assumed to be an analogical formation on the model of tremō, which had the variant stems *trem- and *tres- in Proto-Indo-European.[1]
- **Latin · Etymology** · 来自 [pressus](https://en.wiktionary.org/wiki/pressus)
> Perfect passive participle of premō (“to press”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 46. `pend` · order 37 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `pendēre（悬挂）` · coreImage 悬挂 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [pendere](https://en.wiktionary.org/wiki/pendere)
- **既有疑问** 已按同形异义与 pend-body 分列；待 B 核验两 pend 是否同源同动词，若证实同源再合并
- **Latin · Etymology 1** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 2** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **同形互指** pend(pendere 称量·支付) —— 见 pend-body
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 47. `cess` · order 38 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `cēdere（行走、让步）；分词 cessus` · coreImage 行走·退让 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [cedo](https://en.wiktionary.org/wiki/cedo) · [cessus](https://en.wiktionary.org/wiki/cessus) · [cedere](https://en.wiktionary.org/wiki/cedere)
- **机器说明** Latin 部分为屈折形，词源指向 cēdō
- **Latin · Etymology 1** · 来自 [cedo](https://en.wiktionary.org/wiki/cedo)
> From Proto-Italic *kezdō, further derivation disputed.
>
> Perhaps it is from Proto-Indo-European *ḱyesdʰ- (“to drive away; to go away”). Cognates include Sanskrit सेधति (sedhati, “to drive, chase away”) and Avestan 𐬯𐬌𐬌𐬀𐬰𐬛𐬀𐬝 (siiazdat̰, “will chase away”), from Proto-Indo-Iranian *ćyazd-, *ćižd-.[1]
>
> Others derive it from *ḱe (“this, here”) + *sed- (“to sit down”). For the semantic development "to sit down" > "to go and sit" > "to go" compare the cognates English set out, Sanskrit उपसीदति (upasīdati, “to approach”), Ancient Greek ὁδός (hodós, “road”)[2], and Proto-Slavic *xodъ, *xoditi.
>
> Others derive the ending from -dō (“to put”).
- **Latin · Etymology 2** · 来自 [cedo](https://en.wiktionary.org/wiki/cedo)
> Through iambic shortening from the Proto-Italic imperative *ke-dō, plural *ke-date. This is composed of Proto-Indo-European *ḱe (“here”) (seen also in ec-ce, hi-c, illi-c etc.) + the imperative of dō (“give”) (which was originally *dō, but changed later to dā by analogy with first-conjugation verbs). Equivalent to ce- +‎ dō.[1]
- **Latin · Etymology** · 来自 [cessus](https://en.wiktionary.org/wiki/cessus)
> Perfect passive participle of cēdō (“concede, give up”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 48. `scrib` · order 39 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `scrībere（书写）；分词 scriptus` · coreImage 书写 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [scribo](https://en.wiktionary.org/wiki/scribo) · [scriptus](https://en.wiktionary.org/wiki/scriptus) · [scribere](https://en.wiktionary.org/wiki/scribere)
- **机器说明** Latin 部分为屈折形，词源指向 scrībō
- **Latin · Etymology** · 来自 [scribo](https://en.wiktionary.org/wiki/scribo)
> From Proto-Italic *skreiβō (with scrīptus for *scriptus after scrīpsī), from Proto-Indo-European *(s)kreybʰ- (“to scratch”).[1] Cognates include Ancient Greek σκάριφος (skáriphos); Danish, Norwegian Bokmål, and Norwegian Nynorsk skrive, skrifte; English scribe, shrive; German schreiben. Possible piecewise doublet of scarīfō via the Greek.
>
> Compare typologically Ancient Greek γράφω (gráphō) < Proto-Indo-European *gerbʰ-; Proto-Germanic *wrītaną (“to scratch, to carve; to engrave, to inscribe, to write”) (whence English write); начерта́ние (načertánije), черти́ть (čertítʹ) << Proto-Indo-European *(s)ker-.
- **Latin · Etymology** · 来自 [scriptus](https://en.wiktionary.org/wiki/scriptus)
> Perfect passive participle of scrībō (“to write”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 49. `spir` · order 40 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `spirāre（呼吸）` · coreImage 呼吸 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [spiro](https://en.wiktionary.org/wiki/spiro) · [spirare](https://en.wiktionary.org/wiki/spirare)
- **机器说明** Latin 部分为屈折形，词源指向 spīrō
- **Latin · Etymology** · 来自 [spiro](https://en.wiktionary.org/wiki/spiro)
> Uncertain. De Vaan suggests that it is probably ultimately of onomatopoeic origin.[1] Kroonen connects the term with Proto-Germanic *fīsaną (“to blow; to fart”),[2] proposing a common root *(s)peys- (“to blow, breathe”). Kroonen suggests that the Latin term may have derived from a Proto-Indo-European pre-form *(s)péys-eh₂-yeti, though De Vaan does not make such an assertion. De Vaan notes that the proposed Germanic cognate differs in meaning and he argues that they may constitute independent formations within Proto-Germanic. De Vaan likewise rejects Proto-Slavic *pīskàti and Lithuanian pyškė́ti as possible cognates, arguing that these terms differ significantly in meaning and that the terms may have been formed within Balto-Slavic.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 50. `pend-body` · order 41 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `pendere（称量、支付）` · coreImage 称量·支出 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [pendere](https://en.wiktionary.org/wiki/pendere)
- **既有疑问** 已决策与 #37 pend 分列（同形异义）；待 B 核验是否同源同动词
- **Latin · Etymology 1** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 2** · 来自 [pendere](https://en.wiktionary.org/wiki/pendere)
> See the etymology of the corresponding lemma form.
- **同形互指** pend(pendēre 悬挂) —— 见 pend
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 51. `card` · order 42 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `kardia（心脏）` · coreImage 心脏 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [καρδία](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CE%B4%CE%AF%CE%B1)
- **Ancient Greek · Etymology** · 来自 [καρδία](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CE%B4%CE%AF%CE%B1)
> From Proto-Hellenic *kərdíyā, from Proto-Indo-European *ḱr̥díyeh₂, from *ḱérd (“heart”). Cognate with Sanskrit हृद॑य (hṛ́daya), Latin cor, Old Armenian սիրտ (sirt), Old Church Slavonic срьдьце (srĭdĭce), Old English heorte (whence English heart).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 52. `corp` · order 43 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `corpus, corporis（身体）` · coreImage 躯体 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [corpus](https://en.wiktionary.org/wiki/corpus) · [corporis](https://en.wiktionary.org/wiki/corporis)
- **机器说明** Latin 部分为屈折形，词源指向 corpus
- **Latin · Etymology** · 来自 [corpus](https://en.wiktionary.org/wiki/corpus)
> Inherited from Proto-Italic *korpos, from Proto-Indo-European *krépos (“body”), from the root *krep-. Equivalent to the Proto-Germanic neuter noun *hrefaz (“body, torso”), whence Old High German href, Old Dutch ref, and Old English hrif (> English riff).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 53. `nas` · order 44 · 结构·身体 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `nāsus（鼻子）` · coreImage 鼻子 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [nasus](https://en.wiktionary.org/wiki/nasus)
- **Latin · Etymology** · 来自 [nasus](https://en.wiktionary.org/wiki/nasus)
> From Proto-Italic *nāssos, ultimately from Proto-Indo-European *néh₂s.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 54. `aqu` · order 45 · 自然 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `aqua（水）` · coreImage 水 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [aqua](https://en.wiktionary.org/wiki/aqua)
- **Latin · Etymology** · 来自 [aqua](https://en.wiktionary.org/wiki/aqua)
> From Proto-Italic *akʷā, from Proto-Indo-European *h₂ékʷeh₂. Cognate with Proto-Germanic *ahwō (“water, stream”).[1]
>
> The few cognates in other Indo-European branches point to a narrower original meaning of "running water". See Umbrian 𐌖𐌕𐌖𐌓 (utur, “water”), which instead represents a remnant Italic continuation of Proto-Indo-European *wódr̥, the more widespread word for water in Indo-European languages.[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 55. `terr` · order 46 · 自然 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `terra（土地）` · coreImage 土地 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [terra](https://en.wiktionary.org/wiki/terra)
- **Latin · Etymology** · 来自 [terra](https://en.wiktionary.org/wiki/terra)
> Etymology tree
>
> Proto-Indo-European *ters-
> Proto-Indo-European *ters-eh₂
> Proto-Italic *tersā
> Latin terra
>
> Inherited from Proto-Italic *tersā, from Proto-Indo-European *ters-eh₂ (“dry land”), from *ters- (“dry”). Doublet of torreō.[1] Cognate with Ancient Greek τέρσομαι (térsomai), Old Irish tír, Sanskrit तृषा (tṛ́ṣā), Old English þurst (whence English thirst). Compare the semantics of Ancient Greek χέρσος (khérsos).
- **同形互指** terr(terrēre 恐吓) —— 见 terre
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 56. `terre` · order 46 · 变化·状态 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `terrēre（恐吓）` · coreImage 恐吓 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [terreo](https://en.wiktionary.org/wiki/terreo) · [terrere](https://en.wiktionary.org/wiki/terrere)
- **机器说明** Latin 部分为屈折形，词源指向 terreō
- **Latin · Etymology** · 来自 [terreo](https://en.wiktionary.org/wiki/terreo)
> From *tr̥zeō, from Proto-Italic *troseō, from Proto-Indo-European *troséyeti, causative from *tres- (“to tremble”), extended form of Proto-Indo-European *ter-.
>
> Cognate with Avestan 𐬙𐬭𐬆𐬭𐬆𐬯𐬀𐬌𐬙𐬌 (trərəsaiti), Ancient Greek τρέω (tréō), Old Irish tarrach, Lithuanian trišu, Latvian trisēt, Old Church Slavonic трѧсти (tręsti), Sanskrit त्रसति (trasati). See also tremō, trepidus.
- **同形互指** terr(terra 土地) —— 见 terr
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 57. `phon` · order 47 · 自然 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `phōnē（声音、语音）` · coreImage 声音 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [φωνή](https://en.wiktionary.org/wiki/%CF%86%CF%89%CE%BD%CE%AE)
- **Ancient Greek · Etymology** · 来自 [φωνή](https://en.wiktionary.org/wiki/%CF%86%CF%89%CE%BD%CE%AE)
> From Proto-Hellenic *pʰōnā́, from Proto-Indo-European *bʰoh₂-néh₂, from *bʰeh₂- (“to speak”) (whence φημί (phēmí, “to say, speak”)).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 58. `chron` · order 48 · 自然 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `khronos（时间）` · coreImage 时间 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [χρόνος](https://en.wiktionary.org/wiki/%CF%87%CF%81%CF%8C%CE%BD%CE%BF%CF%82)
- **Ancient Greek · Etymology** · 来自 [χρόνος](https://en.wiktionary.org/wiki/%CF%87%CF%81%CF%8C%CE%BD%CE%BF%CF%82)
> Of unknown origin. A derivation from a Proto-Indo-European *gʰr-ono-, from *ǵʰer- (“to seize, enclose”), has been suggested, with original connotation of "encompassing time-limit".[1] Other theories connect the word to κορμός (kormós) from Proto-Indo-European *(s)ker- (“to cut off”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 59. `path` · order 49 · 自然 · 起始批次

- **草稿断言** sourceLang `Ancient Greek` · originForm `pathos（感受、痛苦）` · coreImage 感受·受苦 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [πάθος](https://en.wiktionary.org/wiki/%CF%80%CE%AC%CE%B8%CE%BF%CF%82)
- **Ancient Greek · Etymology** · 来自 [πάθος](https://en.wiktionary.org/wiki/%CF%80%CE%AC%CE%B8%CE%BF%CF%82)
> From παθ- (path-), zero-grade of the root of πᾰ́σχω (pắskhō, “to feel; to suffer”).[1] Compare the aorist ἔπαθον (épathon). Related to πένθος (pénthos), in the same way as βάθος (báthos) is related to βένθος (bénthos).
- **同形互指** path(pathein 感受) 与 path(pathos 疾病) 语域不同
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 60. `luc` · order 50 · 自然 · 起始批次

- **草稿断言** sourceLang `Latin` · originForm `lūx, lūcis（光）` · coreImage 光 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [lux](https://en.wiktionary.org/wiki/lux) · [lucis](https://en.wiktionary.org/wiki/lucis)
- **Latin · Etymology** · 来自 [lux](https://en.wiktionary.org/wiki/lux)
> Etymology tree
>
> Proto-Indo-European *lewk-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *léwks
> Proto-Italic *louks
> Latin lux
>
> From Proto-Italic *louks, from Proto-Indo-European *léwks. Cognates include Ancient Greek λευκός (leukós, “white, blank, light, bright, clear”), Ancient Greek *λύκη (*lúkē, “light, morning twilight”), Sanskrit रोचते (rocate) and Old English lēoht (English light (noun)).
- **Latin · Etymology 1** · 来自 [lucis](https://en.wiktionary.org/wiki/lucis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|lūcis}}
  
  ====Noun====
  {{head|la|noun form|head=lūcis}}
  
  # {{infl of|la|lūx||gen|s}}
  ```
- **Latin · Etymology 2** · 来自 [lucis](https://en.wiktionary.org/wiki/lucis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|lūcīs}}
  
  ====Noun====
  {{head|la|noun form|head=lūcīs}}
  
  # {{infl of|la|lūcus||dat//abl//loc|p}}
  ```
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 61. `bio` · order 51 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βιόω / βίος / βιωτός` · coreImage 生命·活物 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [βιόω](https://en.wiktionary.org/wiki/%CE%B2%CE%B9%CF%8C%CF%89) · [βίος](https://en.wiktionary.org/wiki/%CE%B2%CE%AF%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βιόω](https://en.wiktionary.org/wiki/%CE%B2%CE%B9%CF%8C%CF%89)
> From βίος (bíos) +‎ -όω (-óō). Doublet of inherited ζῶ (zô).
- **Ancient Greek · Etymology** · 来自 [βίος](https://en.wiktionary.org/wiki/%CE%B2%CE%AF%CE%BF%CF%82)
> Either from Proto-Hellenic *gʷīwos, from *gʷih₃wós (“alive”), and cognate with Old English cwic (English quick), Latin vīvus, and Old Church Slavonic живъ (živŭ); or a syncope of βίοτος (bíotos).
>
> In either case, ultimately from Proto-Indo-European *gʷeyh₃- (“to live”), whence also ζωός (zōós) and ζῷον (zōîon), and cognate with Old Church Slavonic жити (žiti), Sanskrit जीवति (jīvati), Latin vīvō, Old Armenian կեամ (keam).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 62. `pater` · order 52 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pater / patris` · coreImage 父亲·祖先 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [pater](https://en.wiktionary.org/wiki/pater) · [patris](https://en.wiktionary.org/wiki/patris)
- **机器说明** Latin 部分为屈折形，词源指向 pater
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [pater](https://en.wiktionary.org/wiki/pater)
> Etymology tree
>
> Proto-Indo-European *peh₂-?
>
> Proto-Indo-European *-tḗr
>
> Proto-Indo-European *ph₂tḗr
> Proto-Italic *patēr
> Latin pater
>
> Inherited from Proto-Italic *patēr (“father”), from Proto-Indo-European *ph₂tḗr (“father”), possibly from *peh₂- (“to protect, shepherd”) + *-tḗr. As a titular suffix, shares cognate roots with Old Latin Diēspiter (“Father Jove”), Latin Iuppiter (“Jupiter”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 63. `gam` · order 53 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γάμος / γαμέω / γαμέτης` · coreImage 婚配·结合 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [γάμος](https://en.wiktionary.org/wiki/%CE%B3%CE%AC%CE%BC%CE%BF%CF%82) · [γαμέω](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CE%BC%CE%AD%CF%89) · [γαμέτης](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CE%BC%CE%AD%CF%84%CE%B7%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γάμος](https://en.wiktionary.org/wiki/%CE%B3%CE%AC%CE%BC%CE%BF%CF%82)
> From Proto-Indo-European *ǵem- (“to marry”).[1]
- **Ancient Greek · Etymology** · 来自 [γαμέω](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CE%BC%CE%AD%CF%89)
> From γᾰ́μος (gắmos, “marriage; matrimony”) +‎ -έω (-éō, denominative verbal suffix) (though Beekes considers the noun a back-formation from the verb rather than the verb being derived from the noun).[1]
- **Ancient Greek · Etymology** · 来自 [γαμέτης](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CE%BC%CE%AD%CF%84%CE%B7%CF%82)
> From γαμέω (gaméō).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 64. `speir` · order 54 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σπείρω / σπαρτός, σπορά / σποράς` · coreImage 播种·撒种 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [σπείρω](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%B5%CE%AF%CF%81%CF%89) · [σπορά](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%BF%CF%81%CE%AC) · [σπαρτός](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%B1%CF%81%CF%84%CF%8C%CF%82)
- **机器说明** Greek 部分存在但无 Etymology 章节
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology 1** · 来自 [σπείρω](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%B5%CE%AF%CF%81%CF%89)
> From Proto-Hellenic *spéřřō, from Proto-Indo-European *spéryeti, from *sper- (“to sprinkle, scatter, strew”).
>
> The only known secure cognate is Hittite 𒅖𒉺𒀀𒊑 (iš-pa-a-ri /⁠išpāri⁠⁠/, “to spread out, strew”) (< *spor-ey). Old Armenian սփռեմ (spʻṙem, “to spread out”) (whence modern Armenian սփռել (spʻṙel)) appears to be unrelated, despite semantic and superficial phonetic similarities.[1]
>
> Note English spray, sprout, spread, whose proto-Germanic forms are possibly connected. Perhaps also related through extensions of this root to Latin spargō, spernō, spurcus and spurius, English spurn.
- **Ancient Greek · Etymology 2** · 来自 [σπείρω](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%B5%CE%AF%CF%81%CF%89)
> See the etymology of the corresponding lemma form.
- **Ancient Greek · Etymology** · 来自 [σπορά](https://en.wiktionary.org/wiki/%CF%83%CF%80%CE%BF%CF%81%CE%AC)
> Etymology tree
>
> Proto-Indo-European *sper-
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *spéryeti
> Proto-Hellenic *spéřřō
> Ancient Greek σπείρω (speírō)
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
> Proto-Hellenic *-ā́
> Ancient Greek -ᾱ (-ā)
>
> ?
> Proto-Indo-European *sper-
>
> ▲
>
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *sporéh₂?
>
> Ancient Greek σπορά
>
> By surface analysis, σπείρω (speírō, “to sow, to scatter”) +‎ -ᾱ (-ā, verbal noun suffix). Alternatively, the term may derive from Proto-Indo-European *spor-eh₂, which may also be the source of Albanian farë. Regardless, ultimately from the root *sper- (“to strew”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 65. `treph` · order 55 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τρέφω / τροφός` · coreImage 哺育·生长 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [τρέφω](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%AD%CF%86%CF%89) · [τροφός](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%BF%CF%86%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τρέφω](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%AD%CF%86%CF%89)
> From Proto-Hellenic *tʰrépʰō with deaspiration of the /tʰ/ to /t/ by Grassmann's law everywhere except in forms where the /pʰ/ has been deaspirated to /p/ by a following consonant (future, first aorist, perfect middle). Further origin is disputed;[1] compare θρόμβος (thrómbos, “lump, clot, curd of milk”).
>
> According to Beekes, a Pre-Greek substratum word, with the original concrete meaning apparently being something along the lines of “to congeal or curdle milk”, whence “to make grow, promote growth”. Within Indo-European, it is traditionally compared to Lithuanian dri̇̀bti (“to fall down in flakes”) and drė̃bti (“to throw a thick fluid”), Latvian drēbt (“to sleet (of damp snow falling)”).
>
> The Greek term additionally bears resemblance to expressions for “dregs” in Celtic (cf. Middle Irish drab (“dregs, yeast”)), Germanic (Proto-Germanic *drabaz (“dregs”)), and Slavic (Proto-Slavic *droba (“crumb, sediment, dregs, yeast”)), linking it to Proto-Indo-European *dʰrebʰ-, whence also Lithuanian drebėti (“to quiver, to tremble”). It is possible that all these terms derive from the same substrate continuum. Compare also Proto-Germanic *drupô (“drop”), commonly connected to Proto-Indo-Euro
> …（截断；完整引文见来源页）
- **Ancient Greek · Etymology** · 来自 [τροφός](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%BF%CF%86%CF%8C%CF%82)
> From τρέφω (tréphō, “to nourish”) +‎ -ός (-ós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 66. `gyn` · order 56 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γυνή` · coreImage 女性·母体 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [γυνή](https://en.wiktionary.org/wiki/%CE%B3%CF%85%CE%BD%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γυνή](https://en.wiktionary.org/wiki/%CE%B3%CF%85%CE%BD%CE%AE)
> From Proto-Hellenic *gʷənā.[1] Cognates include the first element in Mycenaean Greek *𐀓𐀙 (*ku-na), Sanskrit ग्ना (gnā́), जनि॑ (jáni), Old Armenian կին (kin), and Old English cwēn (English queen).
>
> The weak stem is probably from the strong stem suffixed with *-keh₂ (compare μέγᾰς (mégăs)). Compare also Latin mulier for the development of using hypocorisms to refer to women. (Can this(+) etymology be sourced?)
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 67. `andr` · order 57 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἀνήρ / ἀνδρότης` · coreImage 雄性·男子 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ἀνήρ](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BD%CE%AE%CF%81)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἀνήρ](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BD%CE%AE%CF%81)
> From Proto-Hellenic *anḗr, from Proto-Indo-European *h₂nḗr.[1] Cognates include Mycenaean Greek *𐀀𐀚 (*a-ne /⁠anēr⁠/), Sanskrit नृ (nṛ́), नर॑ (nára), Latin neriōsus and Old Irish nert.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 68. `vir` · order 58 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `vir` · coreImage 丈夫·勇士 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [vir](https://en.wiktionary.org/wiki/vir)
- **既有疑问** 待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源
- **Latin · Etymology** · 来自 [vir](https://en.wiktionary.org/wiki/vir)
> From Proto-Italic *wiros, from Proto-Indo-European *wiHrós. Displaced Proto-Italic *nēr.[1] Cognates include Sanskrit वीर (vīrá), Old Prussian wijrs, Lithuanian vyras, Latvian vīrs, Old Irish fer, Old Norse verr, Ossetian ир (ir, “Ossetians”) and Old English wer (English were-; also see world).
- **同形互指** vir(vīrus 毒液·毒害) —— 见 vir-venom ｜ vir(vireo 青绿·草色) —— 见 vir-green
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 69. `vir-green` · order 58 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `vireo` · coreImage 青绿·草色 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [vireo](https://en.wiktionary.org/wiki/vireo)
- **既有疑问** 待 B 核验：与 vir(男人) 异源
- **Latin · Etymology 1** · 来自 [vireo](https://en.wiktionary.org/wiki/vireo)
> Unknown. The LIV suggests that it derives from a PIE verb *wis-éh₁-ye-ti,[n 1] from a root *weys-, perhaps whence also Lithuanian veisti (“to breed, rear”).[1] Moreover, the term has been connected with Old Norse vísir (“sprout”), and Old English wīse (“sprout, stem”). If this comparison is accepted, the terms could all be attributed to a PIE root of the shape *weys-. However, De Vaan expresses skepticism of all of the proposed cognates on semantic grounds.[2]
- **Latin · Etymology 2** · 来自 [vireo](https://en.wiktionary.org/wiki/vireo)
> (This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.)
- **同形互指** vir(vir 丈夫·勇士) —— 见 vir ｜ vir(vīrus 毒液·毒害) —— 见 vir-venom
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 70. `vir-venom` · order 58 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `vīrus` · coreImage 毒液·毒害 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [virus](https://en.wiktionary.org/wiki/virus)
- **既有疑问** 待 B 核验：与 vir(男人) 异源
- **Latin · Etymology** · 来自 [virus](https://en.wiktionary.org/wiki/virus)
> Via rhotacism from Proto-Italic *weizos, from Proto-Indo-European *wisós (“fluidity, slime, poison”). Cognates include Sanskrit विष (viṣá), Ancient Greek ἰός (iós, “poison”), Tocharian B wase, and Middle Irish fí. The noun's indeclinability and its neuter gender in -us may indicate its origin as a neuter s-stem.[1]
- **同形互指** vir(vir 丈夫·勇士) —— 见 vir ｜ vir(vireo 青绿·草色) —— 见 vir-green
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 71. `blast` · order 59 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βλασταίνω / βλαστός / βλάστημα` · coreImage 胚芽·萌发 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [βλαστός](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%CE%B1%CF%83%CF%84%CF%8C%CF%82) · [βλάστημα](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%CE%AC%CF%83%CF%84%CE%B7%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βλαστός](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%CE%B1%CF%83%CF%84%CF%8C%CF%82)
> From βλᾰστᾰ́νω (blăstắnō, “to bud, sprout”) +‎ -ός (-ós).
- **Ancient Greek · Etymology** · 来自 [βλάστημα](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%CE%AC%CF%83%CF%84%CE%B7%CE%BC%CE%B1)
> From βλαστάνω (blastánō, “to bud, sprout, grow”) +‎ -μα (-ma).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 72. `homin` · order 60 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `homo / hominis` · coreImage 人类·众人 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [homo](https://en.wiktionary.org/wiki/homo) · [hominis](https://en.wiktionary.org/wiki/hominis)
- **机器说明** Latin 部分为屈折形，词源指向 homō̆
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [homo](https://en.wiktionary.org/wiki/homo)
> Etymology tree
>
> Proto-Indo-European *dʰeǵʰ-
>
> Proto-Indo-European *-ōm
>
> Proto-Indo-European *dʰéǵʰōm
>
> Proto-Indo-European *-ō
>
> ?Proto-Indo-European *ǵʰmṓ
> Proto-Italic *hemō
> Latin hemō
> Latin homō
>
> From earlier hemō, from Proto-Italic *hemō,[1] from Proto-Indo-European *ǵʰm̥mṓ (“earthling”), from *dʰéǵʰōm (“earth”), whence Latin humus. Cognates include Old Lithuanian žmuõ (“man”), Gothic 𐌲𐌿𐌼𐌰 (guma) and Old English guma (“man”) (whence English gome). See also nēmō (“no one”), from *ne hemō.
>
> Ancient attempts at etymologizing this word
>
> The etymological connection between this word and humus (“earth”) was noticed in antiquity, as it is mentioned by Quintilian, though he erroneously rejects this theory:
>
> c. 95 CE, Quintilianus, Institutio oratoria 1.6.34:Etiamne ‘hominem’ appellāri quia sit humō nātus (quasi vērō nōn omnibus animālibus eadem orīgō, aut illī prīmī mortālēs ante nōmen imposuerint terrae quam sibi)2001 translation by Donald RussellOr that man is called homo because he is born of the earth, humus, as though all living things did not have that same origin, or the first mortals gave a name to the earth before they gave one to themselves?
>
> (The broader context of this quot
> …（截断；完整引文见来源页）
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 73. `oo` · order 61 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ᾠόν` · coreImage 卵·蛋 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ᾠόν](https://en.wiktionary.org/wiki/%E1%BE%A0%CF%8C%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ᾠόν](https://en.wiktionary.org/wiki/%E1%BE%A0%CF%8C%CE%BD)
> Inherited from Proto-Hellenic *ōyyón, from Proto-Indo-European *h₂ōwyóm (“egg”), argued to have been a derivative of *h₂éwis (“bird”), whence also ᾱ̓ετός (āetós, “eagle”) and οἰωνός (oiōnós, “bird of prey”). Cognates include Latin ōvum, Persian خایه (xâye) and Old English ǣġ (English egg).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 74. `heb` · order 62 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἥβη / ἡβητικός / ἔφηβος` · coreImage 青春·少年 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ἥβη](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B2%CE%B7) · [ἔφηβος](https://en.wiktionary.org/wiki/%E1%BC%94%CF%86%CE%B7%CE%B2%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἥβη](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B2%CE%B7)
> From Proto-Indo-European *yēgʷeh₂ (“power, (youthful) strength”). Cognate with Latvian jȩ̃ga.[1]
- **Ancient Greek · Etymology** · 来自 [ἔφηβος](https://en.wiktionary.org/wiki/%E1%BC%94%CF%86%CE%B7%CE%B2%CE%BF%CF%82)
> Compound of ἐπί (epí) +‎ ἥβη (hḗbē) +‎ -ος (-os).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 75. `nutri` · order 63 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `nutrio` · coreImage 养育·滋养 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [nutrio](https://en.wiktionary.org/wiki/nutrio)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [nutrio](https://en.wiktionary.org/wiki/nutrio)
> From Proto-Italic *snoutrjō, from Proto-Indo-European *snew-tr-ih₂ (“female nurser”), from a root *snew- (“to suckle”), which may be related to *(s)neh₂- (“to flow”). Cognate with Sanskrit प्रस्नौति (prasnauti, “to drip, to release liquids”), प्रस्नुत (prasnuta, “releasing mother's milk”). Appurtenance of Ancient Greek νάω (náō, “to flow, to stream”) is difficult and requires additional assumptions.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 76. `ov` · order 64 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `ovum` · coreImage 鸟卵·蛋 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [ovum](https://en.wiktionary.org/wiki/ovum)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [ovum](https://en.wiktionary.org/wiki/ovum)
> Inherited from Proto-Italic *ōw(j)om, from Proto-Indo-European *h₂ōwyóm (“egg”).[1][2][3] Cognate with Ancient Greek ᾠόν (ōión).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 77. `cresc` · order 65 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cresco` · coreImage 生长·壮大 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [cresco](https://en.wiktionary.org/wiki/cresco)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [cresco](https://en.wiktionary.org/wiki/cresco)
> Etymology tree
>
> Proto-Indo-European *ḱer-
>
> Proto-Indo-European *-sḱéti
>
> Proto-Indo-European *ḱreh₁-sḱéti
> Latin crēscō
>
> Inherited from Proto-Indo-European *ḱreh₁-sḱéti, from the root *ḱer- (“to grow, become bigger”), whence also Latin creō, as well as perhaps Proto-Slavic *krěti (“to intensify”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 78. `ger` · order 66 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γέρων / γηράσκω` · coreImage 老迈·长老 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [γέρων](https://en.wiktionary.org/wiki/%CE%B3%CE%AD%CF%81%CF%89%CE%BD) · [γηράσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B7%CF%81%CE%AC%CF%83%CE%BA%CF%89)
- **既有疑问** 待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源
- **Ancient Greek · Etymology** · 来自 [γέρων](https://en.wiktionary.org/wiki/%CE%B3%CE%AD%CF%81%CF%89%CE%BD)
> From Proto-Hellenic *géronts, from Proto-Indo-European *ǵérh₂onts (“old”). Cognates include Sanskrit जर॑त् (járat, “old man”), Old Armenian ծերուն (cerun), and Middle Irish gérat (“champion”).[1]
- **Ancient Greek · Etymology** · 来自 [γηράσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B7%CF%81%CE%AC%CF%83%CE%BA%CF%89)
> From γῆρας (gêras, “old age”) +‎ -σκω (-skō).
- **同形互指** ger(gero 承担·携带) —— 见 ger-bear
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 79. `ger-bear` · order 66 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `gero / gestus` · coreImage 承担·携带 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [gero](https://en.wiktionary.org/wiki/gero) · [gestus](https://en.wiktionary.org/wiki/gestus)
- **既有疑问** 待 B 核验：与 gerōn(老) 异源
- **Latin · Etymology** · 来自 [gero](https://en.wiktionary.org/wiki/gero)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-ésti
>
> Proto-Indo-European *h₂ǵésti
> Proto-Italic *gesō
> Latin gerō
>
> From Proto-Italic *gesō, and cognate with Faliscan 𐌊𐌄𐌔𐌄𐌕 (keset).[1]
- **Latin · Etymology 1** · 来自 [gestus](https://en.wiktionary.org/wiki/gestus)
> Perfect passive participle of gerō (“carry, bear; wear”).
- **Latin · Etymology 2** · 来自 [gestus](https://en.wiktionary.org/wiki/gestus)
> Action noun from gerō +‎ -tus.
- **同形互指** ger(γέρων 老迈·长老) —— 见 ger
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 80. `leg` · order 67 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `legere` · coreImage 拣选·阅读 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [lego](https://en.wiktionary.org/wiki/lego) · [legere](https://en.wiktionary.org/wiki/legere)
- **机器说明** Latin 部分为屈折形，词源指向 legō / lēgō
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).
- **Latin · Etymology 2** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin lēgō
>
> From lēx (“a formal motion for a law”) + -ō.[1]
- **同形互指** leg(λέγω 言说·陈述) —— 见 leg-say ｜ leg(lex 法律·规则) —— 见 leg-law ｜ leg(lego 遣使·委派) —— 见 leg-send
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 81. `leg-law` · order 67 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lex / legis` · coreImage 法律·规则 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [lex](https://en.wiktionary.org/wiki/lex) · [lego](https://en.wiktionary.org/wiki/lego) · [legis](https://en.wiktionary.org/wiki/legis)
- **机器说明** Latin 部分为屈折形，词源指向 lēx / legō
- **既有疑问** 待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源
- **Latin · Etymology** · 来自 [lex](https://en.wiktionary.org/wiki/lex)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> From Proto-Italic *lēks. The usual etymology derives the term from Proto-Indo-European *lēǵ-s, a root nomen actionis from *leǵ- (“to gather”), whence also legō.[1][2][3]
>
> Palmer (1906) proposes an alternative origin in Proto-Indo-European *legʰ-s, root nomen actionis from *legʰ- (“to lie, to be in resting position”). Compare typologically English law, Russian уложе́ние (uložénije) from this PIE root.[4] This alternative etymology is endorsed by Fortson.[5]
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).
- **Latin · Etymology 2** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin lēgō
>
> From lēx (“a formal motion for a law”) + -ō.[1]
- **同形互指** leg(legere 拣选·阅读) —— 见 leg ｜ leg(λέγω 言说·陈述) —— 见 leg-say ｜ leg(lego 遣使·委派) —— 见 leg-send
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 82. `leg-say` · order 67 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `λέγω / λέγεσθαι / λεκτός` · coreImage 言说·陈述 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [λέγω](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CF%89) · [λέγεσθαι](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CE%B5%CF%83%CE%B8%CE%B1%CE%B9)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 λέγω
- **既有疑问** 待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源
- **Ancient Greek · Etymology** · 来自 [λέγω](https://en.wiktionary.org/wiki/%CE%BB%CE%AD%CE%B3%CF%89)
> Inherited from Proto-Hellenic *légō, from Proto-Indo-European *leǵ- (“to collect, gather”). Cognates include Latin legō and Albanian mbledh.[1]
- **同形互指** leg(legere 拣选·阅读) —— 见 leg ｜ leg(lex 法律·规则) —— 见 leg-law ｜ leg(lego 遣使·委派) —— 见 leg-send
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 83. `leg-send` · order 67 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lego / legis` · coreImage 遣使·委派 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [lego](https://en.wiktionary.org/wiki/lego) · [lex](https://en.wiktionary.org/wiki/lex) · [legis](https://en.wiktionary.org/wiki/legis)
- **机器说明** Latin 部分为屈折形，词源指向 lēx / legō
- **既有疑问** 待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源
- **Latin · Etymology 1** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *léǵeti
> Proto-Italic *legō
> Latin legō
>
> From Proto-Italic *legō, from Proto-Indo-European *léǵeti, from the root *leǵ- (“to gather”). Cognates include Ancient Greek λέγω (légō, “to speak, to choose, to mean”) and Albanian mbledh. May be related to lēx.[1][2]
>
> For sense 6 (“to read”), compare typologically Russian разбира́ть (razbirátʹ), разбира́ться (razbirátʹsja) (< брать (bratʹ)), разбо́рчивый (razbórčivyj) (по́черк (póčerk)).
- **Latin · Etymology 2** · 来自 [lego](https://en.wiktionary.org/wiki/lego)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin lēgō
>
> From lēx (“a formal motion for a law”) + -ō.[1]
- **Latin · Etymology** · 来自 [lex](https://en.wiktionary.org/wiki/lex)
> Etymology tree
>
> Proto-Indo-European *leǵ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗǵs?
>
> Proto-Indo-European *legʰ-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *lḗgʰs?
>
> Proto-Italic *lēks
> Latin lēx
>
> From Proto-Italic *lēks. The usual etymology derives the term from Proto-Indo-European *lēǵ-s, a root nomen actionis from *leǵ- (“to gather”), whence also legō.[1][2][3]
>
> Palmer (1906) proposes an alternative origin in Proto-Indo-European *legʰ-s, root nomen actionis from *legʰ- (“to lie, to be in resting position”). Compare typologically English law, Russian уложе́ние (uložénije) from this PIE root.[4] This alternative etymology is endorsed by Fortson.[5]
- **同形互指** leg(legere 拣选·阅读) —— 见 leg ｜ leg(λέγω 言说·陈述) —— 见 leg-say ｜ leg(lex 法律·规则) —— 见 leg-law
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 84. `cur` · order 68 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cūra / curare` · coreImage 挂念·照料 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [cura](https://en.wiktionary.org/wiki/cura) · [curo](https://en.wiktionary.org/wiki/curo) · [curare](https://en.wiktionary.org/wiki/curare)
- **机器说明** Latin 部分为屈折形，词源指向 cūrō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [cura](https://en.wiktionary.org/wiki/cura)
> From Proto-Italic *kʷoizā, from Proto-Indo-European *kʷeys- (“to heed”).[1]
- **Latin · Etymology** · 来自 [curo](https://en.wiktionary.org/wiki/curo)
> By surface analysis, cūra +‎ -ō, from Proto-italic Proto-Italic *kʷoizā.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 85. `quer` · order 69 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `quaero / quaesītus` · coreImage 追问·搜寻 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [quaero](https://en.wiktionary.org/wiki/quaero) · [quaesitus](https://en.wiktionary.org/wiki/quaesitus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [quaero](https://en.wiktionary.org/wiki/quaero)
> Uncertain. According to Nussbaum and De Vaan, from Proto-Italic *kʷaizō, from Proto-Indo-European *kʷeh₂- (“to acquire”), via a se/o-present built upon an i-present form *kʷeh₂y- (“to acquire”). In this case, cognates would include Ancient Greek πέπαμαι (pépamai, “to get, acquire”), Old Prussian quoi (“I/you want”) and quāits (“desire”), Lithuanian kviẽsti (“to invite”).[1]
>
> In some sources etymologized as being from Proto-Indo-European *kʷoys-, *kʷeys- (“to see”), requiring unrounding *o > a, but this was deemed uncertain by Schrijver in 1991.
>
> LIV accepts Szemerényi's 1960 etymology that it is a derivation of *h₂eys- (“to seek, ask”), via the form *koaiseo.
- **Latin · Etymology 1** · 来自 [quaesitus](https://en.wiktionary.org/wiki/quaesitus)
> Perfect passive participle of quaerō.
- **Latin · Etymology 2** · 来自 [quaesitus](https://en.wiktionary.org/wiki/quaesitus)
> Etymology tree
>
> Proto-Indo-European *kʷeh₂-
>
> Proto-Indo-European *-yeti?
>
> Proto-Indo-European *kʷeh₂-y-
>
> Proto-Indo-European *-(h₁)seti?
>
> Proto-Indo-European *kʷeh₂y-s-
> Proto-Italic *kʷaizō?
> Latin quaerō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin quaesītus
>
> From quaerō + -tus (forming action nouns). Doublet of quaestus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 86. `meter` · order 70 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μέτρον` · coreImage 度量·标尺 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [μέτρον](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%84%CF%81%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μέτρον](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%84%CF%81%CE%BF%CE%BD)
> From Proto-Indo-European *meh₁- (“to measure”) + -τρον (-tron).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 87. `numer` · order 71 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `numerus` · coreImage 数目·计数 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [numerus](https://en.wiktionary.org/wiki/numerus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [numerus](https://en.wiktionary.org/wiki/numerus)
> By rhotacism from Proto-Italic *nomezos, from Proto-Indo-European *nem- (“to assign, allot; take”).[1] Cognate with Ancient Greek νέμω (némō, “to distribute”), Gothic 𐌽𐌹𐌼𐌰𐌽 (niman, “to take”), Latvian ņemt (“to take”) and Old Irish nem (“gift”).
>
> The grammatical sense is a semantic loan from Ancient Greek ἀριθμός (arithmós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 88. `quadr` · order 72 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `quattuor` · coreImage 四·四角 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [quattuor](https://en.wiktionary.org/wiki/quattuor)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [quattuor](https://en.wiktionary.org/wiki/quattuor)
> Etymology tree
>
> Proto-Indo-European *kʷetwṓr
> Proto-Italic *kʷettwōr
> Latin quattuor
>
> From Proto-Italic *kʷettwōr (*t duplicated preceding *-w-), from Proto-Indo-European *kʷetwṓr, neuter plural of *kʷetwóres.[1] Cognates include Sanskrit चतुर् (catur), Old Armenian չորք (čʻorkʻ), Ancient Greek τέσσαρες (téssares), and Old English fēower (English four).
>
> The change of *e to a is unexplained; the expected form would be *quettuor. One theory suggests contamination with *kʷtwr̥- (zero-grade form).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 89. `crit` · order 73 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κρίνω / κρίσις / κρίμα` · coreImage 甄别·分辨 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [κρίνω](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CE%BD%CF%89) · [κρίσις](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CF%83%CE%B9%CF%82) · [κρίμα](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology 1** · 来自 [κρίνω](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CE%BD%CF%89)
> From Proto-Hellenic *kríňňō, from Proto-Indo-European *kri-n-yé-ti, from *krey- (“to sift, separate”). Cognates include English rinse, Latin cernō (“to separate, discern”), and Welsh gogrynu.[1]
>
> The root of the verb was originally short, but the Attic–Ionic–Doric present tense κρῑ́νω (krī́nō) has a long ῑ (ī) because the vowel of the root was compensatorily lengthened after the shortening of Proto-Hellenic *ňň, and the aorist ἔκρῑνᾰ (ékrīnă) has long ῑ (ī) because of compensatory lengthening after the loss of the aorist tense-marker /s/ in the original form /ekrin-sa/. The Aeolic present κρῐ́ννω (krĭ́nnō) and aorist ἔκρῐννε (ékrĭnne) have a short ῐ (ĭ) and doubled νν (nn) because the consonant ν (n) was compensatorily lengthened instead of the vowel.
- **Ancient Greek · Etymology 2** · 来自 [κρίνω](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CE%BD%CF%89)
  ```wikitext
  ====Pronunciation====
  {{grc-IPA|κρῐ́νω}}
  
  ====Noun====
  {{grc-noun form|κρῐ́νω}}
  
  # {{infl of|grc|κρῐ́νον||nom//acc//voc|d}}
  ```
- **Ancient Greek · Etymology** · 来自 [κρίσις](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CF%83%CE%B9%CF%82)
> From κρῑ́νω (krī́nō, “to decide”) +‎ -σῐς (-sĭs).
- **Ancient Greek · Etymology** · 来自 [κρίμα](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AF%CE%BC%CE%B1)
> From κρίνω (krínō, “to judge”) +‎ -μᾰ (-mă).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 90. `un` · order 74 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `ūnus / unius` · coreImage 单一·合一 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [unus](https://en.wiktionary.org/wiki/unus) · [unius](https://en.wiktionary.org/wiki/unius)
- **机器说明** Latin 部分为屈折形，词源指向 ūnus
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [unus](https://en.wiktionary.org/wiki/unus)
> From Archaic Latin oinos, from Proto-Italic *oinos, from Proto-Indo-European *h₁óynos (“one, single”).[1]
>
> Cognates include Ancient Greek οἶος (oîos), Sanskrit एक॑ (éka), Old Church Slavonic единъ (edinŭ), Old Irish óen, and Old English ān (English one and an).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 91. `norm` · order 75 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `norma` · coreImage 曲尺·规范 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [norma](https://en.wiktionary.org/wiki/norma)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [norma](https://en.wiktionary.org/wiki/norma)
> Perhaps via Etruscan from Ancient Greek γνώμων (gnṓmōn, “examiner, carpenter's square”), from Proto-Indo-European *ǵneh₃- (whence nōscō).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 92. `prim` · order 76 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `primus` · coreImage 首先·初始 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [primus](https://en.wiktionary.org/wiki/primus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [primus](https://en.wiktionary.org/wiki/primus)
> From earlier Proto-Italic *prīsmos, a superlative form (see -issimus) of the obsolete preposition *pri ~ *prei,[1][2] perhaps from Proto-Indo-European *préy, ultimately from Proto-Indo-European *per- (“before, in front”). Compare prior (“earlier, in front”), the corresponding comparative. Cognate of Oscan promom, Umbrian promom (“first”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 93. `simil` · order 77 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `simulo / similis` · coreImage 相似·相像 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [simulo](https://en.wiktionary.org/wiki/simulo) · [similis](https://en.wiktionary.org/wiki/similis)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [simulo](https://en.wiktionary.org/wiki/simulo)
> From similis (“like”) +‎ -ō (with u before l-pinguis).
- **Latin · Etymology** · 来自 [similis](https://en.wiktionary.org/wiki/similis)
> From Proto-Italic *semalis, from Proto-Indo-European *sem-h₂-lo-, from *sem- (“together, one”). Cognate with Ancient Greek ὁμαλός (homalós, “even, level”), Welsh hafal (“equal”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 94. `oneir` · order 78 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὄνειρος / ὀνειρώσσω / ὀνείρωξις` · coreImage 梦境·幻象 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [ὄνειρος](https://en.wiktionary.org/wiki/%E1%BD%84%CE%BD%CE%B5%CE%B9%CF%81%CE%BF%CF%82) · [ὀνειρώσσω](https://en.wiktionary.org/wiki/%E1%BD%80%CE%BD%CE%B5%CE%B9%CF%81%CF%8E%CF%83%CF%83%CF%89)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὄνειρος](https://en.wiktionary.org/wiki/%E1%BD%84%CE%BD%CE%B5%CE%B9%CF%81%CE%BF%CF%82)
> Derived from the root of ὄνᾰρ (ónăr) with a suffix *-yos.Cognate with Old Armenian անուրջ (anurǰ) and Albanian ëndërr.[1]
- **Ancient Greek · Etymology** · 来自 [ὀνειρώσσω](https://en.wiktionary.org/wiki/%E1%BD%80%CE%BD%CE%B5%CE%B9%CF%81%CF%8E%CF%83%CF%83%CF%89)
> From ὄνειρος (óneiros), from ὄναρ (ónar).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 95. `psych` · order 79 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ψύχω / ψυχή / ψυχικός` · coreImage 心魂·精神 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [ψύχω](https://en.wiktionary.org/wiki/%CF%88%CF%8D%CF%87%CF%89) · [ψυχή](https://en.wiktionary.org/wiki/%CF%88%CF%85%CF%87%CE%AE) · [ψυχικός](https://en.wiktionary.org/wiki/%CF%88%CF%85%CF%87%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ψύχω](https://en.wiktionary.org/wiki/%CF%88%CF%8D%CF%87%CF%89)
> Uncertain. Could be from a Proto-Indo-European *bʰes- (“to blow”), with cognates including Sanskrit भस्त्रा॑ (bhástrā, “bellows”), अप्सु॑ (ápsu, “without breath”), and Albanian badër. Beekes is skeptical of an Indo-European derivation and argues for a Pre-Greek origin.[1]
>
> Compare also Proto-Circassian *psa, Proto-Northwest Caucasian *pǝsA (literally “soul”).
- **Ancient Greek · Etymology** · 来自 [ψυχή](https://en.wiktionary.org/wiki/%CF%88%CF%85%CF%87%CE%AE)
> By surface analysis, ψῡ́χω (psū́khō, “to breathe, blow; to cool, chill; to dry”, verb) +‎ -η (-ē, zero grade nominal suffix). The original meaning is thus supposed to have been breath.[1] Compare the origins of Latin anima (“air, breath, life, soul”), as well as Proto-Slavic *dušà (“soul; spirit”) and Latin dusius (“kind of demon, goblin”).
>
> Compare Proto-Circassian *psa, Proto-Northwest Caucasian *pǝsA (literally “soul”).
- **Ancient Greek · Etymology** · 来自 [ψυχικός](https://en.wiktionary.org/wiki/%CF%88%CF%85%CF%87%CE%B9%CE%BA%CF%8C%CF%82)
> ψῡχή (psūkhḗ, “breath, spirit”) +‎ -ῐκός (-ĭkós)
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 96. `vol` · order 80 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `voluntas / volo` · coreImage 意志·心愿 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [voluntas](https://en.wiktionary.org/wiki/voluntas) · [volo](https://en.wiktionary.org/wiki/volo)
- **既有疑问** 待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源
- **Latin · Etymology** · 来自 [voluntas](https://en.wiktionary.org/wiki/voluntas)
> Derived from the old present participle stem *welont- +‎ -(t)ās. Compare with volēns (“willing”) and post-classical volentia (“will”).[1]
- **Latin · Etymology 1** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> From Proto-Italic *welō, from Proto-Indo-European *welh₁- (“to choose, to want”).[1] Cognate with Sanskrit वृणीते (vṛṇīté, “to choose, prefer”), Old English willan (“to will, wish, desire”). More at will.
- **Latin · Etymology 2** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> Ultimately from the root *gʷelH- (“to throw”). De Vaan suggests that the term may derive from Proto-Italic *gʷelāō, itself perhaps from Proto-Indo-European *gʷél-ye-ti (“to throw, raise the arm”). Alternatively, De Vaan suggests a possible reduplicated intensive pre-form *gʷe(l)-gʷol-ye/o. According to De Vaan, the sense of “to lift the arm” may have shifted to “to fly” on the basis of the flight mechanisms of birds.[1]
- **同形互指** vol(volo 飞翔·滑翔) —— 见 vol-fly
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 97. `vol-fly` · order 80 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `volo` · coreImage 飞翔·滑翔 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [volo](https://en.wiktionary.org/wiki/volo)
- **既有疑问** 待 B 核验：与 vol-will(voluntas) 异源
- **Latin · Etymology 1** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> From Proto-Italic *welō, from Proto-Indo-European *welh₁- (“to choose, to want”).[1] Cognate with Sanskrit वृणीते (vṛṇīté, “to choose, prefer”), Old English willan (“to will, wish, desire”). More at will.
- **Latin · Etymology 2** · 来自 [volo](https://en.wiktionary.org/wiki/volo)
> Ultimately from the root *gʷelH- (“to throw”). De Vaan suggests that the term may derive from Proto-Italic *gʷelāō, itself perhaps from Proto-Indo-European *gʷél-ye-ti (“to throw, raise the arm”). Alternatively, De Vaan suggests a possible reduplicated intensive pre-form *gʷe(l)-gʷol-ye/o. According to De Vaan, the sense of “to lift the arm” may have shifted to “to fly” on the basis of the flight mechanisms of birds.[1]
- **同形互指** vol(voluntas 意志·心愿) —— 见 vol
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 98. `dipl` · order 81 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `διπλόος / δίπλωμα` · coreImage 双倍·对折 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [διπλόος](https://en.wiktionary.org/wiki/%CE%B4%CE%B9%CF%80%CE%BB%CF%8C%CE%BF%CF%82) · [δίπλωμα](https://en.wiktionary.org/wiki/%CE%B4%CE%AF%CF%80%CE%BB%CF%89%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [διπλόος](https://en.wiktionary.org/wiki/%CE%B4%CE%B9%CF%80%CE%BB%CF%8C%CE%BF%CF%82)
> By surface analysis, δῐ́ς (dĭ́s, “twice”) +‎ -πλόος (-plóos, “-fold”). Compare ᾰ̔πλόος (hăplóos, “simple”), as well as Latin duplus (“double”), Proto-Germanic *twīflaz (“doubt”).[1] Given the existence of other Indo-European comparanda, the term may have been inherited from Proto-Indo-European *dwiplós.[2] Beekes, however, suggests that any direct parallel between Greek forms in -πλόος (-plóos) and Latin terms in -plus is problematic, as the ending -πλός (-plós) has late attestation.[3]
- **Ancient Greek · Etymology** · 来自 [δίπλωμα](https://en.wiktionary.org/wiki/%CE%B4%CE%AF%CF%80%CE%BB%CF%89%CE%BC%CE%B1)
> From δῐπλόω (dĭplóō, “I double”) +‎ -μᾰ (-mă, result noun suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 99. `phren` · order 82 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `φρήν` · coreImage 心·心智 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [φρήν](https://en.wiktionary.org/wiki/%CF%86%CF%81%CE%AE%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [φρήν](https://en.wiktionary.org/wiki/%CF%86%CF%81%CE%AE%CE%BD)
> Perhaps from either Proto-Indo-European *gʷʰren- (“soul, mind; innards, diaphragm”), whence Old Norse grunr (“suspicion”), or *bʰren- (“front edge”), whence e.g. Latin frōns (“forehead, front; character”), Old East Norse brant (“precipice”).[1] See also Latin rēn (“kidney”), Proto-Slavic *grěnь (“pus”), of disputed connection.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 100. `soph` · order 83 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σοφός / σοφία / σόφισμα` · coreImage 智慧·巧智 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [σοφός](https://en.wiktionary.org/wiki/%CF%83%CE%BF%CF%86%CF%8C%CF%82) · [σοφία](https://en.wiktionary.org/wiki/%CF%83%CE%BF%CF%86%CE%AF%CE%B1) · [σόφισμα](https://en.wiktionary.org/wiki/%CF%83%CF%8C%CF%86%CE%B9%CF%83%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [σοφός](https://en.wiktionary.org/wiki/%CF%83%CE%BF%CF%86%CF%8C%CF%82)
> Unknown. If related to Σίσυφος (Sísuphos) and σαφής (saphḗs, “speaking clearly”), then likely from a Pre-Greek substrate.[1]
- **Ancient Greek · Etymology** · 来自 [σοφία](https://en.wiktionary.org/wiki/%CF%83%CE%BF%CF%86%CE%AF%CE%B1)
> From σοφός (sophós, “skilled in handcrafts; clever”) +‎ -ῐ́ᾱ (-ĭ́ā).
- **Ancient Greek · Etymology** · 来自 [σόφισμα](https://en.wiktionary.org/wiki/%CF%83%CF%8C%CF%86%CE%B9%CF%83%CE%BC%CE%B1)
> From σοφίζω (sophízō) +‎ -μα (-ma).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 101. `gno` · order 84 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γιγνώσκω / γνῶναι, γνωτός / γνωστός` · coreImage 认识·知晓 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [γιγνώσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B9%CE%B3%CE%BD%CF%8E%CF%83%CE%BA%CF%89) · [γνωτός](https://en.wiktionary.org/wiki/%CE%B3%CE%BD%CF%89%CF%84%CF%8C%CF%82) · [γνῶναι](https://en.wiktionary.org/wiki/%CE%B3%CE%BD%E1%BF%B6%CE%BD%CE%B1%CE%B9)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 γιγνώσκω
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γιγνώσκω](https://en.wiktionary.org/wiki/%CE%B3%CE%B9%CE%B3%CE%BD%CF%8E%CF%83%CE%BA%CF%89)
> From Proto-Hellenic *gignṓskō, from Proto-Indo-European *ǵn̥h₃sḱéti.
>
> Cognates include English know, Latin gnōscō, Albanian njoh, Old Armenian ծան- (can-, “to know”), Sanskrit जा॒नाति॑ (jānā́ti, “to know”), and Old Persian 𐎧𐏁𐎴𐎿𐏃𐎡𐎹 (x-š-n-s-h-i-y /⁠xšnāsāhiy⁠/, “you shall know”).[1]
- **Ancient Greek · Etymology** · 来自 [γνωτός](https://en.wiktionary.org/wiki/%CE%B3%CE%BD%CF%89%CF%84%CF%8C%CF%82)
> From Proto-Indo-European *ǵn̥h₃tós. By surface analysis, from the root of γιγνώσκω (gignṓskō) +‎ -τός (-tós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 102. `hept` · order 85 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἑπτά` · coreImage 七·七重 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [ἑπτά](https://en.wiktionary.org/wiki/%E1%BC%91%CF%80%CF%84%CE%AC)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἑπτά](https://en.wiktionary.org/wiki/%E1%BC%91%CF%80%CF%84%CE%AC)
> From Proto-Hellenic *heptə́, from Proto-Indo-European *septḿ̥.[1] Cognates include Latin septem, Sanskrit सप्त (saptá), Old Armenian եաւթն (eawtʻn), Old English seofon (English seven).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 103. `ali` · order 86 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `alius / alter` · coreImage 其他·异己 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [alius](https://en.wiktionary.org/wiki/alius) · [alter](https://en.wiktionary.org/wiki/alter)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [alius](https://en.wiktionary.org/wiki/alius)
> From Proto-Italic *aljos, from Proto-Indo-European *h₂élyos, from *h₂el- (“beyond, other”).[1] Cognate with Ancient Greek ἄλλος (állos) (Modern Greek άλλος (állos)), αἶλος (aîlos) (Arcadocypriot), Old Armenian այլ (ayl), Proto-Celtic *alyos, Proto-Germanic *aljaz (Modern English else). Other forms from Proto-Indo-European *h₂el- include Latin ille, uls.
- **Latin · Etymology** · 来自 [alter](https://en.wiktionary.org/wiki/alter)
> From Proto-Italic *aliteros (“the other of two”). Compare with ulter.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 104. `morph` · order 87 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μορφή` · coreImage 塑形·模样 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [μορφή](https://en.wiktionary.org/wiki/%CE%BC%CE%BF%CF%81%CF%86%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μορφή](https://en.wiktionary.org/wiki/%CE%BC%CE%BF%CF%81%CF%86%CE%AE)
> Of unclear origin:[1]
>
> Many attempts have been made to connect it with Latin fōrma (“form”) (see there for theory of its origin), but the proposed relationship is problematic. Beekes suggests that the Latin was either loaned from Greek via an intermediary like Etruscan, or that the Latin and Greek were both inherited from a Proto-Indo-European *mergʷʰ-, with the Latin undergoing metathesis > *gʷʰerm- > *gʷʰorm- > *form-.
>
> An alternative relationship has been proposed with Baltic terms like Latgalian mārga (“daughter, lass”) and Lithuanian mergà (“girl”), with a semantic shift "shape" > "lovely shape" > "girl".[2] If so, then the Greek and Baltic terms are from, per Beekes, a Proto-Indo-European *mergʷʰ-h₂-, with the Greek deriving from an o-grade. However, the Baltic terms are more commonly derived from a root *mer- (“young boy, girl”) (whence Latin marītus (“husband”)), making this theory doubtful.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 105. `chro` · order 88 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `χρῶμα` · coreImage 颜色·染 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [χρῶμα](https://en.wiktionary.org/wiki/%CF%87%CF%81%E1%BF%B6%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [χρῶμα](https://en.wiktionary.org/wiki/%CF%87%CF%81%E1%BF%B6%CE%BC%CE%B1)
> From Proto-Hellenic *kʰrṓwmə, and related to χρώς (khrṓs, “surface of the body, skin (color)”); see there for more.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 106. `cycl` · order 89 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κύκλος / κυκλικός` · coreImage 圆环·循环 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [κύκλος](https://en.wiktionary.org/wiki/%CE%BA%CF%8D%CE%BA%CE%BB%CE%BF%CF%82) · [κυκλικός](https://en.wiktionary.org/wiki/%CE%BA%CF%85%CE%BA%CE%BB%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κύκλος](https://en.wiktionary.org/wiki/%CE%BA%CF%8D%CE%BA%CE%BB%CE%BF%CF%82)
> Inherited from Proto-Hellenic *kúklos, *kʷókʷlos, from Proto-Indo-European *kʷékʷlos (“circle, wheel”).[1] Cognate with *𐀓𐀒𐀫 (*ku-ko-ro /⁠kuklos⁠/).
- **Ancient Greek · Etymology** · 来自 [κυκλικός](https://en.wiktionary.org/wiki/%CE%BA%CF%85%CE%BA%CE%BB%CE%B9%CE%BA%CF%8C%CF%82)
> From κύκλος (kúklos) +‎ -ικός (-ikós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 107. `plan` · order 90 · 看·出现 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `plānus` · coreImage 平坦·平面 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [planus](https://en.wiktionary.org/wiki/planus)
- **既有疑问** 待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源
- **Latin · Etymology 1** · 来自 [planus](https://en.wiktionary.org/wiki/planus)
> Etymology tree
>
> Proto-Indo-European *pleth₂-?
>
> Proto-Indo-European *pel-?
>
> Proto-Indo-European *pleh₂-
>
> Proto-Indo-European *-nós
>
> Proto-Indo-European *pl̥h₂nós
> Proto-Italic *plānos
> Latin plānus
>
> From Proto-Italic *plānos, from Proto-Indo-European *pl̥h₂-nó-s (“flattened”) or *pleh₂-no-s, from *pleh₂- (“flat”).[1] Between *pl̥h₂-nó-s or *pleh₂-no-s, the former option is preferable as it contains the expected ablaut grade and is fully phonologically regular. However, there are comparable Baltic forms—such as Lithuanian plónas (“thin, slender”)—that seemingly show a different ablaut-grade, though these have inner-Baltic explanations.[2]
>
> Further related to Latin palma, planta, plautus, palam, palātum, and likely pellō.
- **Latin · Etymology 2** · 来自 [planus](https://en.wiktionary.org/wiki/planus)
> From Ancient Greek πλάνος (plános), itself from πλᾰνάω (plănáō, “to wander”).
- **同形互指** plan(πλάνος, πλανάομαι 漂泊·迷途) —— 见 plan-wander
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 108. `plan-wander` · order 90 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `πλάνος, πλανάομαι / πλανάω / πλανητός` · coreImage 漂泊·迷途 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [πλάνος](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%AC%CE%BD%CE%BF%CF%82) · [πλανάω](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%B1%CE%BD%CE%AC%CF%89)
- **既有疑问** 待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符
- **Ancient Greek · Etymology** · 来自 [πλάνος](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%AC%CE%BD%CE%BF%CF%82)
> From πλανάω (planáō, “to wander”).
- **Ancient Greek · Etymology** · 来自 [πλανάω](https://en.wiktionary.org/wiki/%CF%80%CE%BB%CE%B1%CE%BD%CE%AC%CF%89)
> Uncertain. Mechanically reconstructable as a thematization of a nasal present *pl-néh₂-ti, corresponding to Proto-Indo-European *pleh₂- (“flat, broad”), but the semantics are highly problematic. There is also a strong semantic and decent phonetic resemblance to πλάζω (plázō, “to wander, rove”), but the different morphologies are difficult to resolve.[1]
- **同形互指** plan(plānus 平坦·平面) —— 见 plan
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 109. `umbr` · order 91 · 看·出现 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `umbra` · coreImage 阴影·遮蔽 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [umbra](https://en.wiktionary.org/wiki/umbra)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [umbra](https://en.wiktionary.org/wiki/umbra)
> Etymology tree
>
> Proto-Indo-European *(H)wenk-der.?
> Proto-Italic *unksrā?
> Latin umbra
>
> Generally connected with Lithuanian unksnà (“shade”), from Proto-Indo-European *unksrā-. This term is tentatively derived from Proto-Indo-European *(H)wenk- (“to bend”); however, the semantic leaps required to go from “bend” to “shade” are large and unlikely.[1]
>
> Alternatively, if from Old Latin *omra, possibly from a Proto-Indo-European *h₂mr-u-, *h₂mrup-; related to Ancient Greek ἀμαυρός (amaurós, “dark”), Luwian 𒈠𒅈𒉿𒄿𒀀 (“rot”), and 𒈠𒊒𒉿𒄿 (“rotten”) (also see Hittite Maraššantiya, their name for the Kızılırmak River), and this Indo-European source is said to be a possible borrowing from a Semitic root *ḥ-m-r (“be red”), compare Arabic ح م ر (ḥ m r).[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 110. `ops` · order 92 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὄψομαι / ὀπτός / ὀπτικός` · coreImage 眼睛·目光 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [ὁράω](https://en.wiktionary.org/wiki/%E1%BD%81%CF%81%CE%AC%CF%89) · [ὀπτός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%80%CF%84%CF%8C%CF%82) · [ὀπτικός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%80%CF%84%CE%B9%CE%BA%CF%8C%CF%82) · [ὄψομαι](https://en.wiktionary.org/wiki/%E1%BD%84%CF%88%CE%BF%CE%BC%CE%B1%CE%B9)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ὁράω
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὁράω](https://en.wiktionary.org/wiki/%E1%BD%81%CF%81%CE%AC%CF%89)
> Ultimately from Proto-Indo-European *wer- (“to watch, guard”). There may have been an intermediate form *ϝορᾰ́ω (*worắō), from Proto-Hellenic *worā́ō. If there were such a form with ϝ- (w-), then it is unclear why the augmented stem ἑωρ- (heōr-) occurs only in Attic, while ὡρ- (hōr-) is used in Homer and inscriptions.[1]
>
> Cognate with οὖρος (oûros, “watcher; guardian”), ὤρᾱ (ṓrā, “care; concern”), Latin vereor (“fear”), English aware (“vigilant; conscious”) and wary (“cautious of danger”).
>
> Forms in ὀψ- (ops-), ὀπ- (op-) are from Proto-Indo-European *h₃ekʷ- (“to see”) (whence ὄψ (óps), ὄμμᾰ (ómmă)).[2]
>
> Forms in εἰδ- (eid-) are from Proto-Indo-European *weyd- (“to see”) (whence εἶδος (eîdos), ῐ̔́στωρ (hĭ́stōr)).
- **Ancient Greek · Etymology 1** · 来自 [ὀπτός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%80%CF%84%CF%8C%CF%82)
> Unknown. Not related to πέσσω (péssō, “to soften, ripen; to cook, dress, bake”).
>
> (This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.)
- **Ancient Greek · Etymology 2** · 来自 [ὀπτός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%80%CF%84%CF%8C%CF%82)
> From ὄπωπᾰ (ópōpă, “I have seen”) +‎ -τός (-tós, “-able”, adjectival suffix).
- **Ancient Greek · Etymology** · 来自 [ὀπτικός](https://en.wiktionary.org/wiki/%E1%BD%80%CF%80%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> From ὄψις (ópsis) +‎ -ῐκός (-ĭkós, “-ic”, adjectival suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 111. `xanth` · order 93 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ξανθός / ξανθότης` · coreImage 金黄·黄色 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [ξανθός](https://en.wiktionary.org/wiki/%CE%BE%CE%B1%CE%BD%CE%B8%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ξανθός](https://en.wiktionary.org/wiki/%CE%BE%CE%B1%CE%BD%CE%B8%CF%8C%CF%82)
> Unknown. There are at least two possibilities:
>
> Derived from Proto-Indo-European, through augmented *ḱsendʰ-, from root *ḱas- (“white, blond, grey”). If this is correct, then this word is akin to Latin cānus (“white”), from Proto-Italic *kasnos;
>
> Of Pre-Greek origin, according to Beekes, which deems the comparison with Latin as gratuitous. Compare also Ancient Greek ξουθός (xouthós, “golden yellow”).
>
> Moreover, the often asserted connection with Etruscan 𐌆𐌀𐌌𐌈𐌉𐌂 (zamθic, “golden”) is probably spurious.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 112. `monstra` · order 94 · 看·出现 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `monstro` · coreImage 展示·警示 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [monstro](https://en.wiktionary.org/wiki/monstro)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [monstro](https://en.wiktionary.org/wiki/monstro)
> Etymology tree
>
> Proto-Indo-European *men-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *monéyeti
> Proto-Italic *moneō
>
> Proto-Indo-European *-tḗr
>
> Proto-Indo-European *-om
>
> Proto-Indo-European *-trom
> Proto-Indo-European *-strom
> Proto-Italic *-strom
>
> Proto-Italic *monestrom
> Latin mōnstrum
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin mōnstrō
>
> From mōnstrum + -ō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 113. `scot` · order 95 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σκότος / σκοταῖος` · coreImage 黑暗·幽暗 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [σκότος](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CF%8C%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [σκότος](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CF%8C%CF%84%CE%BF%CF%82)
> From Proto-Indo-European *skh₃tos, from Proto-Indo-European *(s)ḱeh₃- (“shadow, darkness”).[1] Cognates include Old Irish scáth, Sanskrit छत्त्र (chattra, “umbrella”), and Old English sceadu (English shadow).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 114. `melan` · order 96 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μέλας / μελανότης` · coreImage 黑色·幽暗 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [μέλας](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CE%BB%CE%B1%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μέλας](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CE%BB%CE%B1%CF%82)
> From Proto-Hellenic *mélans, from a derivation of Proto-Indo-European *melh₂- (“dark, black”).[1]
>
> The feminine -αινα (-aina) originates from *-ih₂ via metathesis; see -ια (-ia). Cognates include Sanskrit मल (mála, “dirt, filth, dust”), Latvian melns, Old Prussian melne and Lithuanian mėlynas (which changed the meaning to “blue”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 115. `actin` · order 97 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἀκτίς` · coreImage 射线·光束 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [ἀκτίς](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BA%CF%84%CE%AF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἀκτίς](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BA%CF%84%CE%AF%CF%82)
> From an uncertain source apparently shared with Sanskrit अक्तु (aktú, “beam, ray”),[1] perhaps:
>
> Proto-Indo-European *h₂ekt- (“beam”), from an unidentified root;
>
> Proto-Indo-European *h₂eḱ- (“sharp point”), which would exclude the Sanskrit;
>
> Proto-Indo-European *n̥kʷt-ín-, *n̥kʷt-ú-, from *nokʷt- (“night”), with an obscure semantic development, perhaps “end of the night” which shifted to “dawn”, as paralleled by Gothic 𐌿𐌷𐍄𐍅𐍉 (uhtwō, “dawn”), and then “first light of dawn; ray of (dawn sun)light”. This is evidenced by the night-related meanings in the Sanskrit cognate.[2] However, Beekes rejects this etymology due to the lack of evidence for a labiovelar.
>
> The suffix is unexplained in any case.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 116. `crypt` · order 98 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κρύπτω / κρυπτός` · coreImage 隐藏·秘密 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [κρύπτω](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%8D%CF%80%CF%84%CF%89) · [κρυπτός](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%85%CF%80%CF%84%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κρύπτω](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%8D%CF%80%CF%84%CF%89)
> Unknown. Determination is complicated by the fact that the word is similar to Ancient Greek καλύπτω (kalúptō, “to cover”) in both form and sense, thus indicating possible analogical influence in both directions.
>
> Although traditionally compared with semantically-close Proto-Balto-Slavic *kráuˀtei (“to cover, hide”) (whence Russian крыть (krytʹ, “id”), Old Church Slavonic крꙑти (kryti, “id”), Lithuanian krovinỹs (“cargo”)), De Vaan notes that the Balto-Slavic evidence demands a laryngeal while the Greek excludes it, making a formal relation difficult.[1]
>
> Beekes thus suggests possible Pre-Greek origin due to lack of solid Indo-European etymology, but acknowledges that the variation in labial (which he usually considered to be an argument for substrate origin) may be due to aforementioned analogy.[2]
- **Ancient Greek · Etymology** · 来自 [κρυπτός](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%85%CF%80%CF%84%CF%8C%CF%82)
> From κρῠ́πτω (krŭ́ptō, “to conceal”) + -ός (-ós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 117. `color` · order 99 · 看·出现 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `color` · coreImage 色彩·染色 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [color](https://en.wiktionary.org/wiki/color)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [color](https://en.wiktionary.org/wiki/color)
> Etymology tree
>
> Proto-Indo-European *ḱel-
>
> Proto-Indo-European *-os
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *-ōs
>
> Proto-Indo-European *ḱélōs
> Proto-Italic *kelōs
> Old Latin colōs
> Latin colōr
>
> From earlier Old Latin colōs (genitive colōris), from Proto-Italic *kelōs, from Proto-Indo-European *ḱel- (“to hide, conceal”).[1] The nominative singular changed to color in Classical times by analogy with the oblique forms, where intervocalic /r/ had regularly developed from an original intervocalic /s/.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 118. `gyr` · order 100 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γῦρος / γυρός` · coreImage 圆环·旋环 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [γῦρος](https://en.wiktionary.org/wiki/%CE%B3%E1%BF%A6%CF%81%CE%BF%CF%82) · [γυρός](https://en.wiktionary.org/wiki/%CE%B3%CF%85%CF%81%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γῦρος](https://en.wiktionary.org/wiki/%CE%B3%E1%BF%A6%CF%81%CE%BF%CF%82)
> From Proto-Indo-European *gew- (“to curve, to bend”), the same source as Old Armenian կոր (kor), Lithuanian gur̃nas (“ankle, hip, bone”), and Norwegian kaure (“curly lock of hair”). See also γυῖον (guîon, “hand; limbs”).[1]
- **Ancient Greek · Etymology** · 来自 [γυρός](https://en.wiktionary.org/wiki/%CE%B3%CF%85%CF%81%CF%8C%CF%82)
> From Proto-Indo-European *gew- (“to curve, bend”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 119. `pand` · order 101 · 看·出现 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pando / pansus / passus` · coreImage 摊开·铺展 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [pando](https://en.wiktionary.org/wiki/pando) · [passus](https://en.wiktionary.org/wiki/passus)
- **既有疑问** 待 B 核验：分词 passus 与 pati 的 passus 同形但异源
- **Latin · Etymology 1** · 来自 [pando](https://en.wiktionary.org/wiki/pando)
> Etymology tree
>
> Proto-Indo-European *peth₂-
>
> Proto-Indo-European *-né-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *ptnéh₂ti
> Proto-Italic *pandō
> Latin pandō
>
> From Proto-Italic *pandō, from Proto-Indo-European *peth₂- (“to spread out”). Cognate with pateō, Ancient Greek πέταλον (pétalon, “leaf”).
- **Latin · Etymology 2** · 来自 [pando](https://en.wiktionary.org/wiki/pando)
> Etymology tree
>
> Latin pandus
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin pandō
>
> From pandus (“turned”) + -ō (verb-forming suffix).
- **Latin · Etymology 3** · 来自 [pando](https://en.wiktionary.org/wiki/pando)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 1** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Perfect passive participle of pandō (“to spread out to dry”).
- **Latin · Etymology 2** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Etymology tree
>
> Proto-Indo-European *peth₂-der.
> Proto-Italic *passus
> Latin passus
>
> From Proto-Italic *passus, from Proto-Indo-European *peth₂- (“to spread”). Equivalent to pandō +‎ -tus. Cognate with English fathom.
>
> Compare typologically Russian шаг (šag) (akin to сяга́ть (sjagátʹ), сажень (saženʹ)).
- **Latin · Etymology 3** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Perfect passive participle of patior.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 120. `sema` · order 102 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σῆμα` · coreImage 标志·征象 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [σῆμα](https://en.wiktionary.org/wiki/%CF%83%E1%BF%86%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [σῆμα](https://en.wiktionary.org/wiki/%CF%83%E1%BF%86%CE%BC%CE%B1)
> Etymology tree
>
> Proto-Indo-European *dʰeyh₂-?
> Proto-Indo-European *dʰyeh₂-
>
> Proto-Indo-European *-mn̥
>
> Proto-Indo-European *dʰyéh₂mn̥
> Proto-Hellenic *tsā́mə?
> Ancient Greek σῆμα
>
> Perhaps from Proto-Indo-European *dʰyéh₂mn̥, from *dʰyeh₂- (“to notice”) (see *dʰeyh₂-), although Beekes is skeptical of the semantics, and this schwebeablaut variant is otherwise found only in Sanskrit (compare ध्यायति (dhyāyati, “think of, imagine”), ध्यान (dhyāna, “meditation”)).[1] Compare also Avestan 𐬛𐬀𐬉𐬨𐬀𐬥 (daēman, “eye, sight”) for the Greek formation.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 121. `spond` · order 103 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `spondeo / sponsus` · coreImage 许诺·担保 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [spondeo](https://en.wiktionary.org/wiki/spondeo) · [sponsus](https://en.wiktionary.org/wiki/sponsus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [spondeo](https://en.wiktionary.org/wiki/spondeo)
> Etymology tree
>
> Proto-Indo-European *spend-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *spondéyeti
> Proto-Italic *spondejō
> Proto-Italic *spondeō
> Latin spondeō
>
> From Proto-Italic *spondeō, from earlier *spondejō, from Proto-Indo-European *spondéyeti, causative verb from *spend- (“to perform a rite, make an offering”).[1] Cognates include Ancient Greek σπένδω (spéndō, “libate”), σπονδή (spondḗ, “libation”).
- **Latin · Etymology 1** · 来自 [sponsus](https://en.wiktionary.org/wiki/sponsus)
> Perfect passive participle of spondeō (“to vow, pledge”). The noun was substantivized from the participle.
- **Latin · Etymology 2** · 来自 [sponsus](https://en.wiktionary.org/wiki/sponsus)
> Etymology tree
>
> Proto-Indo-European *spend-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *spondéyeti
> Proto-Italic *spondejō
> Proto-Italic *spondeō
> Latin spondeō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin spōnsus
>
> From spondeō + -tus (forming action noun).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 122. `graph` · order 104 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γράφω / γραφικός / γραφή` · coreImage 书写·描画 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89) · [γραφικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%B9%CE%BA%CF%8C%CF%82) · [γραφή](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%AE)
- **既有疑问** 待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）
- **Ancient Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Proto-Hellenic *grə́pʰō, from Proto-Indo-European *gerbʰ-.[1] Cognates include Old English ċeorfan (English carve), Old Church Slavonic жрѣбъ (žrěbŭ).
- **Italiot Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Ancient Greek γράφω (gráphō), from Proto-Hellenic *grəpʰō, from Proto-Indo-European *gerbʰ-.
- **Ancient Greek · Etymology** · 来自 [γραφικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%B9%CE%BA%CF%8C%CF%82)
> From γραφή (graphḗ, “drawing, painting, writing, a writing, description, etc.”) +‎ -ικός (-ikós), from γράφω (gráphō).
- **Ancient Greek · Etymology** · 来自 [γραφή](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CF%86%CE%AE)
> From γρᾰ́φω (grắphō) +‎ -η (-ē).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 123. `judic` · order 105 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `iudex / iūdicis` · coreImage 审判·裁断 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [iudex](https://en.wiktionary.org/wiki/iudex) · [iudicis](https://en.wiktionary.org/wiki/iudicis)
- **机器说明** Latin 部分为屈折形，词源指向 iūdex
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [iudex](https://en.wiktionary.org/wiki/iudex)
> From iūs (“law”) + the root of dīcere (“to say, indicate”) +‎ -s.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 124. `gramm` · order 106 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γράφω / γράμμα / γραμματικός` · coreImage 文字·字迹 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89) · [γράμμα](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CE%BC%CE%BC%CE%B1) · [γραμματικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定
- **Ancient Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Proto-Hellenic *grə́pʰō, from Proto-Indo-European *gerbʰ-.[1] Cognates include Old English ċeorfan (English carve), Old Church Slavonic жрѣбъ (žrěbŭ).
- **Italiot Greek · Etymology** · 来自 [γράφω](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CF%86%CF%89)
> From Ancient Greek γράφω (gráphō), from Proto-Hellenic *grəpʰō, from Proto-Indo-European *gerbʰ-.
- **Ancient Greek · Etymology 1** · 来自 [γράμμα](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CE%BC%CE%BC%CE%B1)
> From γρᾰ́φω (grắphō, “to write”) +‎ -μᾰ (-mă, result noun suffix).[1]
- **Ancient Greek · Etymology 2** · 来自 [γράμμα](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%AC%CE%BC%CE%BC%CE%B1)
> There are two theories:
>
> Taken from Latin scrūpulus, which in its meaning, "smallest division of weight", was more frequently written scrūpulum, scrīpulum, and by some fancied derivation from scrīptum was written scrīptulum, scrīptlum. Hence it was later translated in Ancient Greek as γράμμα (grámma) from γρᾰ́φω (grắphō, “to write”), as scrīptulum from scrībō (“to write”).[3][4]
>
> Semi-learned borrowing from Semitic, with the measure tallied to the stones or pits of small fruits, Jewish Palestinian Aramaic גרוֹם (grūm, “kernel”), Classical Syriac ܓܪܽܘܡܳܐ (grūmā, “bone; kernel, stone, pit”),[5] Arabic جَرَام (jarām, “date-stone”), related to the common גַּרְמָא / ܓܰܪܡܳܐ (garmā, “bone; kernel, stone, pit”).[6][7]
- **Ancient Greek · Etymology** · 来自 [γραμματικός](https://en.wiktionary.org/wiki/%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> From γρᾰ́μμᾰ (grắmmă) +‎ -ῐκός (-ĭkós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 125. `liber` · order 107 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `liber / liberare` · coreImage 自由·解放 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [liber](https://en.wiktionary.org/wiki/liber) · [libero](https://en.wiktionary.org/wiki/libero) · [liberare](https://en.wiktionary.org/wiki/liberare)
- **机器说明** Latin 部分为屈折形，词源指向 līberō
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [liber](https://en.wiktionary.org/wiki/liber)
> Etymology tree
>
> Proto-Indo-European *h₁lewdʰ-
>
> Proto-Indo-European *-eros
>
> Proto-Indo-European *h₁léwdʰeros
> Proto-Italic *louðeros
> Old Latin loeber
> Latin līber
>
> Inherited from Old Latin loeber, from Proto-Italic *louðeros, from Proto-Indo-European *h₁léwdʰeros, from *h₁lewdʰ- + *-eros.[1]
>
> Cognate with Ancient Greek ἐλεύθερος (eleútheros), Sanskrit रोधति (ródhati), Dutch lieden, German Leute, Russian лю́ди (ljúdi, “people”).
- **Latin · Etymology 2** · 来自 [liber](https://en.wiktionary.org/wiki/liber)
> Etymology tree
>
> Proto-Indo-European *lewbʰ-
>
> Proto-Indo-European *-rós
>
> Proto-Indo-European *lubʰrós
> Proto-Italic *luβros
> Latin liber
>
> Inherited from Proto-Italic *luβros, from Proto-Indo-European *lubʰ-ró-s, from *lewbʰ- (“to peel, cut off, harm”),[1] perhaps from *lew- (“to cut off”).[2] Cognate with Old Church Slavonic лꙋбъ (lubŭ, “bark of a tree”), Russian луб (lub, “the inner bark of a tree”), Lithuanian lùpti (“to peel, to shell”).[3] See also English leaf, lobby, lodge, Ancient Greek λυπή (lupḗ, “pain”).
- **Latin · Etymology 3** · 来自 [liber](https://en.wiktionary.org/wiki/liber)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 1** · 来自 [libero](https://en.wiktionary.org/wiki/libero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 2** · 来自 [libero](https://en.wiktionary.org/wiki/libero)
> Etymology tree
>
> Proto-Indo-European *h₁lewdʰ-
>
> Proto-Indo-European *-eros
>
> Proto-Indo-European *h₁léwdʰeros
> Proto-Italic *louðeros
> Old Latin loeber
> Latin līber
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin līberō
>
> From līber (“free”) + -ō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 126. `bibl` · order 108 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βίβλος / βιβλίον` · coreImage 书卷·典籍 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [βίβλος](https://en.wiktionary.org/wiki/%CE%B2%CE%AF%CE%B2%CE%BB%CE%BF%CF%82) · [βιβλίον](https://en.wiktionary.org/wiki/%CE%B2%CE%B9%CE%B2%CE%BB%CE%AF%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βίβλος](https://en.wiktionary.org/wiki/%CE%B2%CE%AF%CE%B2%CE%BB%CE%BF%CF%82)
> See βῠ́βλος (bŭ́blos).[1]
- **Ancient Greek · Etymology** · 来自 [βιβλίον](https://en.wiktionary.org/wiki/%CE%B2%CE%B9%CE%B2%CE%BB%CE%AF%CE%BF%CE%BD)
> Attic corruption, possibly by assimilation, of βῠβλῐ́ον (bŭblĭ́on).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 127. `cred` · order 109 · 真理·词语 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `credo / creditus` · coreImage 相信·信赖 · family `truth-words`
- **抓取** 已取到主语言词源 · 来源 [credo](https://en.wiktionary.org/wiki/credo) · [creditus](https://en.wiktionary.org/wiki/creditus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [credo](https://en.wiktionary.org/wiki/credo)
> From Proto-Italic *kresdō, from Proto-Indo-European *ḱred-dʰeh₁-ti (“to place one's heart, i.e. to trust, believe”), compound phrase of oblique case form of *ḱḗr (“heart”) (whence also Latin cor) and *dʰeh₁- (“to put, place, set”) (whence -dō (“put”)).[1]
>
> Cognates include Sanskrit श्रद्दधाति (śraddadhāti, “to trust, believe”) and Old Irish creitid (“believes”, verb).
- **Latin · Etymology** · 来自 [creditus](https://en.wiktionary.org/wiki/creditus)
> Perfect passive participle of crēdō (“loan, confide in, trust, believe”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 128. `can` · order 110 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cano / cantus` · coreImage 高歌·鸣唱 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [cano](https://en.wiktionary.org/wiki/cano) · [cantus](https://en.wiktionary.org/wiki/cantus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [cano](https://en.wiktionary.org/wiki/cano)
> From Proto-Italic *kanō, from Proto-Indo-European *kh₂n-é-ti, from Proto-Indo-European *keh₂n- (“to sing”). Compare carmen (“song”) (< *kanmen).[1]
>
> Cognates include Old Irish canaid, Welsh canu, Gothic 𐌷𐌰𐌽𐌰 (hana, “cock”), Ancient Greek καναχέω (kanakhéō, “ring, clash, clang”), Russian каню́к (kanjúk, “buzzard”), каню́чить (kanjúčitʹ), English hen.
- **Latin · Etymology 2** · 来自 [cano](https://en.wiktionary.org/wiki/cano)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 1** · 来自 [cantus](https://en.wiktionary.org/wiki/cantus)
> Perfect passive participle of canō.
- **Latin · Etymology 2** · 来自 [cantus](https://en.wiktionary.org/wiki/cantus)
> Etymology tree
>
> Proto-Indo-European *keh₂n-
>
> Proto-Indo-European *-éti
>
> Proto-Indo-European *kh₂néti
> Proto-Italic *kanō
> Latin canō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin cantus
>
> From canō + -tus (forming action nouns).
- **Latin · Etymology 3** · 来自 [cantus](https://en.wiktionary.org/wiki/cantus)
  ```wikitext
  ====Noun====
  {{la-noun|cantus<2>}}
  
  # {{alternative spelling of|la|canthus||wheel, carriage tire}}<ref>
  [http://ducange.enc.sorbonne.fr/CANTUS#CANTUS2 2 cantus] (C. du Cange, 1678), [http://ducange.enc.sorbonne.fr/CANTUS#CANTUS6 6 cantus] (P. Carpentier, 1766) in: du Cange, et al., ''Glossarium mediae et infimae latinitatis'', augmented ed., Niort: L. Favre, 1883–1887, t.<!-- tomus --> 2, col. 109a.</ref>
  
  =====Declension=====
  {{la-ndecl|cantus<2>}}
  ```
- **同形互指** can(canis 犬·忠犬) —— 见 can-dog ｜ can(κάννα 芦苇·管) —— 见 can-reed
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 129. `can-dog` · order 110 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `canis` · coreImage 犬·忠犬 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [canis](https://en.wiktionary.org/wiki/canis)
- **既有疑问** 待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源
- **Latin · Etymology 1** · 来自 [canis](https://en.wiktionary.org/wiki/canis)
> From earlier canēs. Ultimately from Proto-Indo-European *ḱwṓ, *ḱun- (“dog”),[1][2][3][4][5] from earlier *ḱwón-s, whence also Ancient Greek κύων (kúōn), Sanskrit श्वन् (śván), though the expected outcome was formally much altered.
>
> The -a- gained a number of ad hoc explanations, such as a shift of *-wo- to *-wa- in open syllables,[n 1][5] or of *-n̥- to -an- before vowels.[n 2][1] The initial unrounded c- must have been levelled early into the rest of the inflection from the expected nominative outcome *cō, as *ḱw- would have regularly delabialised before a rounded vowel.[1][2]
- **Latin · Etymology 2** · 来自 [canis](https://en.wiktionary.org/wiki/canis)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 3** · 来自 [canis](https://en.wiktionary.org/wiki/canis)
> See the etymology of the corresponding lemma form.
- **同形互指** can(cano 高歌·鸣唱) —— 见 can ｜ can(κάννα 芦苇·管) —— 见 can-reed
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 130. `can-reed` · order 110 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κάννα / κανών` · coreImage 芦苇·管 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1) · [κανών](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BD%CF%8E%CE%BD)
- **既有疑问** 待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源
- **Ancient Greek · Etymology 1** · 来自 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1)
> Borrowed from Akkadian 𒂵𒉡𒌑𒌝 (qanûm, “reed”), whence also Mycenaean Greek 𐀒𐀜𐀛𐀠 (ko-no-ni-pi /⁠konōni-pʰi⁠/). There are indications, according to Beekes, it may have come through a Pre-Greek source, perhaps Anatolian.[1]
- **Ancient Greek · Etymology 2** · 来自 [κάννα](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BD%CE%BD%CE%B1)
  ```wikitext
  ====Pronunciation====
  {{grc-IPA|κᾰ́ννᾱ}}
  
  ====Noun====
  {{grc-noun form|κᾰ́ννᾱ}}
  
  # {{infl of|grc|κᾰ́ννᾰ,κᾰ́ννη||nom//acc//voc|d}}
  ```
- **Ancient Greek · Etymology** · 来自 [κανών](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BD%CF%8E%CE%BD)
> Likely Pre-Greek, and generally connected with κάννα (kánna, “reed”).[1]
- **同形互指** can(cano 高歌·鸣唱) —— 见 can ｜ can(canis 犬·忠犬) —— 见 can-dog
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 131. `onym` · order 111 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὄνυμα` · coreImage 名字·称号 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [ὄνυμα](https://en.wiktionary.org/wiki/%E1%BD%84%CE%BD%CF%85%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὄνυμα](https://en.wiktionary.org/wiki/%E1%BD%84%CE%BD%CF%85%CE%BC%CE%B1)
  ```wikitext
  {{etymon|grc|:from|ὄνομᾰ}}
  ```
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 132. `liter` · order 112 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `littera` · coreImage 字母·文句 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [littera](https://en.wiktionary.org/wiki/littera)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [littera](https://en.wiktionary.org/wiki/littera)
> Etymology tree
>
> Proto-Indo-European *h₂leyH-der.
> Old Latin leitera
> Latin līterader.?
>
> Proto-Hellenic *dipʰtʰérā?
> Ancient Greek διφθέρᾱ (diphthérā)bor.
> Etruscan [Term?]bor.?
>
> Latin littera
>
> Unknown. Two possibilities include:
>
> From earlier lītera, the existence of which is disputed,[1] with lengthening of the consonant (sometimes called the littera rule[2]), from Old Latin leitera (attested ca. 122 BC,[3] argued by Ernout & Meillet to be a false etymological attraction to lino[4]), from a plural form of earlier adj. *lei-tos (cf. opera from opus), related to Latin linō (“smear”) and Proto-Italic *linō (“smear”),[5] ultimately from Proto-Indo-European *h₂leyH- (“smear”). A variation of this is to reconstruct the PIE root as *leyt- (“to scratch”).[6]
>
> However, De Vaan points out that the past participle from lino is actually litus with a short i and, lacking any other traces of *leitos, says the scenario is "morphologically unconvincing".[1]
>
> Alternatively, perhaps via Etruscan [Term?] from (or related to, as if from a common source) Ancient Greek διφθέρᾱ (diphthérā, “leather; writing material”) which is claimed by Hesychius to be used to name tablets as well,[4] of unknown ultimate o
> …（截断；完整引文见来源页）
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 133. `son` · order 113 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sonus` · coreImage 声响·鸣响 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [sonus](https://en.wiktionary.org/wiki/sonus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [sonus](https://en.wiktionary.org/wiki/sonus)
> From Proto-Italic *swonos, from Proto-Indo-European *swónh₂os, from the root *swenh₂- (“to sound”).[1] The lack of the sound change *mo- > *ma- in open syllabels is potentially because the syllable was closed before the word-medial laryngeal.[2] De Vaan alternatively reconstructs earlier *swenos, though he does consider it possible that the term was deverbal form sonō, sonāre.[3] Cognate with Proto-Germanic *swanaz.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 134. `nunci` · order 114 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `nuntius` · coreImage 通报·宣告 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [nuntius](https://en.wiktionary.org/wiki/nuntius)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [nuntius](https://en.wiktionary.org/wiki/nuntius)
> Uncertain; competing hypotheses include:
>
> From Proto-Indo-European *newH- (“to cry”), whence Sanskrit नु (nu, “to sound out, praise”), नवते (navate, “to cry”), Old Irish núall (“a loud noise”), Tocharian B nu- (“to roar”). This is tentatively favored by De Vaan.[1]
>
> Contracted from noventius, from an obsolete noveō, from novus, though this is rejected by De Vaan due to the hypothetical proto-form *no(wo)wentio- not making sense morphologically.[1]
>
> From Proto-Indo-European *new- (“to nod”), same source as Latin *nuō, Ancient Greek νεύω (neúō, “to beckon, nod”) and Old Irish noid (“make known”).[2] This derivation may be a relic of an era when laryngeal theory was not as widely accepted and *newH- (“to cry”) was considered the same root as *new- (“to nod”), in which case the *new- derivation should be discarded.
>
> From Etruscan [script needed] (nunth, “to bring”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 135. `not` · order 115 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `noto` · coreImage 标记·注记 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [noto](https://en.wiktionary.org/wiki/noto)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [noto](https://en.wiktionary.org/wiki/noto)
> Etymology tree
>
> Proto-Indo-European *ǵneh₃-
>
> Proto-Indo-European *-sḱéti
>
> Proto-Indo-European *ǵn̥h₃sḱéti
> Proto-Italic *gnōskō
> Latin gnōscō
> Latin nōscō?
> Latin nota
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin notō
>
> From nota + -ō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 136. `lingu` · order 116 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lingua` · coreImage 舌头·语言 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [lingua](https://en.wiktionary.org/wiki/lingua)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [lingua](https://en.wiktionary.org/wiki/lingua)
> Etymology tree
>
> Proto-Indo-European *dn̥ǵʰwéh₂s
> Proto-Italic *dn̥ɣwā
> Old Latin dingua
>
> Latin lingōinflu.?
>
> Latin lingua
>
> From older dingua (attested as a rare word in Gaius Marius Victorinus), from Proto-Italic *dn̥ɣwā, from Proto-Indo-European *dn̥ǵʰwéh₂s. The change of d- to l- is variously explained by a borrowing from another Italic language with such a shift and/or by a folk-etymological association with the verb lingō (“to lick”); compare Old Armenian լեզու (lezu) and Lithuanian liežùvis for the latter process. Other cognates include German Zunge and English tongue.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 137. `gloss` · order 117 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γλῶσσα / γλωττίς` · coreImage 舌头·方言 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [γλῶσσα](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%E1%BF%B6%CF%83%CF%83%CE%B1) · [γλωττίς](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%89%CF%84%CF%84%CE%AF%CF%82)
- **机器说明** Ancient Greek 部分存在但无 Etymology 章节
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γλῶσσα](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%E1%BF%B6%CF%83%CF%83%CE%B1)
> From Proto-Hellenic *glṓt͏̌t͏̌ā; further etymology uncertain. Per Beekes, perhaps originally “provided with a point”, equivalent to γλῶχες (glôkhes, “beard of corn”) +‎ -ια (-ia), from Proto-Indo-European *glṓgʰs ~ *gl̥gʰós (“point”) (assuming cognacy with Proto-Slavic *glogъ (“thorn, hawthorn”), but the connection is disputed).[1]
>
> Alternatively, related to Proto-Germanic *tulgaz (“tongue”), a poetic word, from a different Proto-Indo-European root noun *dlṓgʰs ~ *dl̥gʰós; compare γλυκύς (glukús) for the phonetics.[2] Or, possibly related to Albanian gjuhë (“tongue”),[3] but the irregular correspondence would point to a substrate language. Compare also Proto-Slavic *golgolъ (“utterance, speech”), Proto-Balto-Slavic *galsás (“voice; sound”) and Proto-Germanic *kalzōną (“to call, shout”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 138. `hab` · order 118 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `habeo / habitus / habitare` · coreImage 握有·安居 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [habeo](https://en.wiktionary.org/wiki/habeo) · [habitus](https://en.wiktionary.org/wiki/habitus) · [habito](https://en.wiktionary.org/wiki/habito) · [habitare](https://en.wiktionary.org/wiki/habitare)
- **机器说明** Latin 部分为屈折形，词源指向 habitō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [habeo](https://en.wiktionary.org/wiki/habeo)
> Etymology tree
>
> Proto-Indo-European *gʰeh₁bʰ-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
>
> Proto-Indo-European *gʰh₁bʰéh₁yeti
> Proto-Italic *haβēō
> Latin habeō
>
> From Proto-Italic *habēō or *haβēō; the latter, from earlier *haβējō, may be from *gʰeh₁bʰ-éh₁-ye-ti, from Proto-Indo-European *gʰeh₁bʰ- (“to grab, to take”). Compare Old Irish gaibid (“takes, holds”), Polish gabać (“to accost, sue”).
>
> As such, it was long thought to be related to English give, though more recent research has placed this in doubt. Despite similarity in meaning and form, habeo is unrelated to English have, which is, rather, cognate with Latin capiō (“to take”).
>
> Oscan and Umbrian have cognate forms with -b-,[1] which must reflect an original *-b-, because Proto-Italic *-β- (and therefore PIE *-bʰ-) becomes -f-, not -b-, in those languages. On the other hand, *b is a seldom-attested phoneme in PIE, whose status is still disputed. Thus, the exact origin of this word is not clear.
>
> Among the oldest attestations are the works of Plautus (circa 254 to 184 BC) and the Senatus consultum de Bacchanalibus (186 BC). Umbrian cognate hab- is attested in the Iguvine Tablets (olde
> …（截断；完整引文见来源页）
- **Latin · Etymology 1** · 来自 [habitus](https://en.wiktionary.org/wiki/habitus)
> Perfect passive participle of habeō (“have”).
- **Latin · Etymology 2** · 来自 [habitus](https://en.wiktionary.org/wiki/habitus)
> Etymology tree
>
> Proto-Indo-European *gʰeh₁bʰ-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
>
> Proto-Indo-European *gʰh₁bʰéh₁yeti
> Proto-Italic *haβēō
> Latin habeō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin habitus
>
> From habeō (“to have”) + -tus (noun formation suffix).
- **Latin · Etymology** · 来自 [habito](https://en.wiktionary.org/wiki/habito)
> From habeō +‎ -itō (frequentative suffix). Clifford Weber notes that the underived habeō occasionally conveyed the same sense of residing or dwelling in pre-Classical Latin where later usage normally has habitō.[1] The frequentative usually implies habit or frequent repetition, which is natural given the meaning of the word.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 139. `par` · order 119 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `paro` · coreImage 备办·筹措 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [paro](https://en.wiktionary.org/wiki/paro)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [paro](https://en.wiktionary.org/wiki/paro)
> Etymology tree
>
> Proto-Indo-European *perh₃-
> Proto-Indo-European *pr̥h₃o-
> Proto-Italic *paro-
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin parō
>
> Denominative to Proto-Indo-European *pr̥h₃-o- (“providing”), from *perh₃- (“to grant”). Cognate with pariō (“to produce”), properus (“ready”), Ancient Greek ἔπορον (époron, “to give, furnish”), Old Irish ernaid (“to grant, bestow”) Sanskrit पृणाति (pṛṇā́ti, “to grant, bestow”).[1]
>
> For sense 5 compare typologically Latin ōrnō, Russian наряжа́ть (narjažátʹ) (akin to поря́док (porjádok)).
- **Latin · Etymology 2** · 来自 [paro](https://en.wiktionary.org/wiki/paro)
> Etymology tree
>
> Latin pār
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin parō
>
> From pār (“equal”) + -ō.
- **Latin · Etymology 3** · 来自 [paro](https://en.wiktionary.org/wiki/paro)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|pārō}}
  
  ====Noun====
  {{head|la|noun form|head=pārō}}
  
  # {{infl of|la|pārus||dat//abl|s}}
  ```
- **同形互指** par(par 均等·对等) —— 见 par-equal
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 140. `par-equal` · order 119 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `par` · coreImage 均等·对等 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [par](https://en.wiktionary.org/wiki/par)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [par](https://en.wiktionary.org/wiki/par)
> Unclear. A traditional reconstruction is Proto-Indo-European *perh₂- (“to exchange, sell”), comparing Ancient Greek πέρνημι (pérnēmi) etc. and Lithuanian pirkti; but this accounts badly for the /a(ː)/. De Vaan suggests *peh₂s- (“to watch (over), see?”), linking Latin pāreō.[1] All possibilities nonetheless suffer semantic problems. Others refrain from assigning an Indo-European root.
>
> If Umbrian pars (“prescribed”) is related, one can reconstruct an adjectival stem in Proto-Italic *par-.
- **同形互指** par(paro 备办·筹措) —— 见 par
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 141. `erg` · order 120 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ϝέργον / έργον / ἐργάτης` · coreImage 做工·做功 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ἐργάτης](https://en.wiktionary.org/wiki/%E1%BC%90%CF%81%CE%B3%CE%AC%CF%84%CE%B7%CF%82) · [ἔργον](https://en.wiktionary.org/wiki/%E1%BC%94%CF%81%CE%B3%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἐργάτης](https://en.wiktionary.org/wiki/%E1%BC%90%CF%81%CE%B3%CE%AC%CF%84%CE%B7%CF%82)
> From the root of ἔργον (érgon, “work”) +‎ -της (-tēs, masculine agentive suffix).
- **Ancient Greek · Etymology 1** · 来自 [ἔργον](https://en.wiktionary.org/wiki/%E1%BC%94%CF%81%CE%B3%CE%BF%CE%BD)
> From Proto-Hellenic *wérgon, from Proto-Indo-European *wérǵom.[1] Cognates include Old English weorc (English work), Avestan 𐬬𐬀𐬭𐬆𐬰𐬆𐬨 (varəzəm) (Persian وَرز (varz)), and Old Armenian գործ (gorc).
- **Ancient Greek · Etymology 2** · 来自 [ἔργον](https://en.wiktionary.org/wiki/%E1%BC%94%CF%81%CE%B3%CE%BF%CE%BD)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 142. `caed` · order 121 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `caedo / caesus` · coreImage 砍伐·杀 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [caedo](https://en.wiktionary.org/wiki/caedo) · [caesus](https://en.wiktionary.org/wiki/caesus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [caedo](https://en.wiktionary.org/wiki/caedo)
> Etymology tree
>
> Proto-Indo-European *kh₂eyd-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *kh₂éydeti
> Proto-Italic *kaidō
> Latin caedō
>
> From Proto-Italic *kaidō, from Proto-Indo-European *keh₂id-, *kh₂eyd- (“to cut, hew”).[1]
>
> Cognates include Old High German heia (“wooden hammer”), Old Armenian խայթ (xaytʻ, “sting”) and Sanskrit खिदति (khídati, “to tear, press”) (root खिद् (khid)).
- **Latin · Etymology** · 来自 [caesus](https://en.wiktionary.org/wiki/caesus)
> Perfect passive participle of caedō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 143. `the` · order 122 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τίθημι / θετός / θετικός` · coreImage 放置·摆定 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [τίθημι](https://en.wiktionary.org/wiki/%CF%84%CE%AF%CE%B8%CE%B7%CE%BC%CE%B9) · [θετός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CF%8C%CF%82) · [θετικός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 the-god(Theos) 异源
- **Ancient Greek · Etymology** · 来自 [τίθημι](https://en.wiktionary.org/wiki/%CF%84%CE%AF%CE%B8%CE%B7%CE%BC%CE%B9)
> From Proto-Hellenic *títʰēmi, *tétʰēmi, from Proto-Indo-European *dʰé-dʰeh₁-ti, reduplicated present from *dʰeh₁- (“to put, place”). The pay/offer senses are from conflation with δίδωμι (dídōmi) in PIE, see Latin -dō.[1]
>
> Cognates include Mycenaean Greek 𐀳𐀐 (te-ke /⁠tʰēke⁠/), Latin faciō, Sanskrit दधाति (dadhāti), Old Armenian դնեմ (dnem), Old English dōn (English do), and Albanian dhatë.
- **Ancient Greek · Etymology** · 来自 [θετός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CF%8C%CF%82)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *dʰh₁tós
> Proto-Hellenic *tʰetós
> Ancient Greek θετός
>
> Inherited from Proto-Hellenic *tʰetós, from Proto-Indo-European *dʰh₁tós. By surface analysis, θε- (the-) +‎ -τός (-tós).
- **Ancient Greek · Etymology** · 来自 [θετικός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> From θέσῐς (thésĭs) +‎ -τῐκός (-tĭkós), from τίθημι (títhēmi, “I place”).
- **同形互指** the(θεός 神明·神性) —— 见 the-god
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 144. `the-god` · order 122 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `θεός` · coreImage 神明·神性 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [θεός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%8C%CF%82)
- **既有疑问** 待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源
- **Ancient Greek · Etymology** · 来自 [θεός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%8C%CF%82)
> Etymology tree
>
> Proto-Indo-European *dʰeh₁-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *dʰéh₁s
> Proto-Indo-European *dʰh₁sós
> Proto-Hellenic *tʰehós
> Ancient Greek θεός
>
> From Proto-Hellenic *tʰehós (whence also Mycenaean Greek 𐀳𐀃 (te-o)), a thematicization of amphikinetic Proto-Indo-European *dʰéh₁-s-(s) ~ *dʰh₁-s-és, from *dʰeh₁- (“to do, to put, to place”) + *-s (s-stem forming suffix).[1] Exact cognate with Phrygian devos, which could be closely related under the Graeco-Phrygian hypothesis.
> Related to Old Armenian դիք (dikʻ, “gods”) and Latin fēria (“festival day”), fānum (“temple”) and fēstus (“festive”).
>
> Despite its similarity in form and meaning, the word is not related to Latin deus; the two come from different roots. A true cognate of deus is Ζεύς (Zeús).[2][3]
- **同形互指** the(τίθημι 放置·摆定) —— 见 the
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 145. `domin` · order 123 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `dominus / domus` · coreImage 主宰·统治 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [dominus](https://en.wiktionary.org/wiki/dominus) · [domus](https://en.wiktionary.org/wiki/domus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [dominus](https://en.wiktionary.org/wiki/dominus)
> Inherited from Proto-Italic *domVnos (“master”).[1][2][3]
- **Latin · Etymology** · 来自 [domus](https://en.wiktionary.org/wiki/domus)
> From Proto-Italic *domos, from Proto-Indo-European *dṓm (“house, home”), from root *dem- (“to build”). Cognates include Ancient Greek δόμος (dómos), Albanian dhomë (“a chamber, a room”), Avestan 𐬛𐬀𐬨- (dam-) Sanskrit दम (dáma), Proto-Slavic *domъ and further to English timber. At least indirectly cognate to Latin dominus.
>
> The feminine gender is probably due to the original root noun; attempts to transfer it to the 4th declension are due to 2nd declension feminines being unusual outside of tree names. Some manuscripts of Plautus show forms in dem-; De Vaan (2008) doubts their authenticity.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 146. `arch` · order 124 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἄρχω / ἄρχων / ἀρχή` · coreImage 统治·起始 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ἄρχω](https://en.wiktionary.org/wiki/%E1%BC%84%CF%81%CF%87%CF%89) · [ἄρχων](https://en.wiktionary.org/wiki/%E1%BC%84%CF%81%CF%87%CF%89%CE%BD) · [ἀρχή](https://en.wiktionary.org/wiki/%E1%BC%80%CF%81%CF%87%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἄρχω](https://en.wiktionary.org/wiki/%E1%BC%84%CF%81%CF%87%CF%89)
> Of disputed origin:
>
> From Proto-Indo-European *h₂r̥-sḱe-ti (“to start, rule”), which appears to be an inchoative formation from *h₂er- (“to fit, put together”), thus “to begin to fit together” > “to start, rule”. Compare Old Armenian արքայ (arkʻay, “king”), which Matzinger considered inherited from Indo-European,[1] but which is generally thought to be ultimately a borrowing from Greek.
>
> Alternatively from a root *h₂ergʰ- (“to begin, rule, command”), perhaps cognate with Lithuanian regė́ti (“to watch, see”)[2]. (Can this(+) etymology be sourced?)
- **Ancient Greek · Etymology** · 来自 [ἄρχων](https://en.wiktionary.org/wiki/%E1%BC%84%CF%81%CF%87%CF%89%CE%BD)
> A noun use of the present participle of ἄρχω (árkhō, “to rule”).
- **Ancient Greek · Etymology** · 来自 [ἀρχή](https://en.wiktionary.org/wiki/%E1%BC%80%CF%81%CF%87%CE%AE)
> From ἄρχω (árkhō, “to begin, to be first in order”) +‎ -η (-ē, verbal noun suffix).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 147. `lab` · order 125 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `λαμβάνω / λῆψις / λῆμμα` · coreImage 抓取·握住 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [λαμβάνω](https://en.wiktionary.org/wiki/%CE%BB%CE%B1%CE%BC%CE%B2%CE%AC%CE%BD%CF%89) · [λῆψις](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CF%88%CE%B9%CF%82) · [λῆμμα](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CE%BC%CE%BC%CE%B1)
- **既有疑问** 待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源
- **Ancient Greek · Etymology** · 来自 [λαμβάνω](https://en.wiktionary.org/wiki/%CE%BB%CE%B1%CE%BC%CE%B2%CE%AC%CE%BD%CF%89)
> From Proto-Hellenic *hlagʷ-, probably from a Proto-Indo-European *(s)leh₂gʷ- (“to take, to grasp”), with cognates including Old English læċċan (English latch) and possibly Sanskrit लग् (lag, “to be attached”). This etymology is supported by the form λͱαβων (lhabōn, aorist participle) found in an inscription in Corfu indicating initial voiceless /l̥/, which would have developed from a Proto-Indo-European *sl- cluster. Also see λᾰ́ζομαι (lắzomai) and λᾰ́φῡρον (lắphūron).[1]
>
> The present stem λαμβάνω (lambánō) has zero-grade of the PIE root with nasal infix and suffix, like λανθάνω (lanthánō, “do secretly”) and τυγχάνω (tunkhánō, “happen”). The second aorist ἔλᾰβον (élăbon) has zero-grade and no further modifications, like ἔλαθον (élathon) and ἔτυχον (étukhon). The LIV considers the form ἔλᾰβον (élăbon) to reflect an original athematic root aorist,[2] though it has alternatively been interpreted as a thematic root aorist.[3][4] The forms with eta, such as future λήψομαι (lḗpsomai), have e-grade, like λήσω (lḗsō) and τεύξομαι (teúxomai). The e-grade perfect εἴληφα (eílēpha) derives from reduplication of the original stem in *sl- (*sesl- > *εἱλ- (*heil-) regularly followed by unexpected
> …（截断；完整引文见来源页）
- **Ancient Greek · Etymology** · 来自 [λῆψις](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CF%88%CE%B9%CF%82)
> From λαμβάνω (lambánō, “to take, grasp, seize”) +‎ -σῐς (-sĭs).
- **Ancient Greek · Etymology** · 来自 [λῆμμα](https://en.wiktionary.org/wiki/%CE%BB%E1%BF%86%CE%BC%CE%BC%CE%B1)
> From the Ancient Greek root λᾱβ- (lāb-), whence λαμβάνω (lambánō, “to take”), and -μα (-ma).
- **同形互指** lab(labor 滑落·失足) —— 见 lab-slip
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 148. `lab-slip` · order 125 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `labor / lapsus` · coreImage 滑落·失足 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [labor](https://en.wiktionary.org/wiki/labor) · [lapsus](https://en.wiktionary.org/wiki/lapsus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [labor](https://en.wiktionary.org/wiki/labor)
> From Old Latin labōs, of uncertain origin:
>
> Perhaps from a Proto-Indo-European root *leb- (“to seize, take”), whence Sanskrit लभते (labhate, “take, gain”) and Lithuanian lõbis (“wealth”).(Can this(+) etymology be sourced?)
>
> More commonly connected with labō (“to totter”)[1] (see Etymology 2 below), via semantic development "teetering under a heavy load" → "burden" → "work", but this is rejected by De Vaan, who however provides no alternative.[2]
>
> The semantic connection is weak in either case.
>
> Prósper suggests a possible root *dh̥₂bʰ-ōs, cognate with Lithuanian dobti (“to strike, beat, kill, (dial.) torment, exhaust”). See source for more.[3]
- **Latin · Etymology 2** · 来自 [labor](https://en.wiktionary.org/wiki/labor)
> Perhaps from Proto-Indo-European *(s)leh₂b- (“to hang loosely, be weak”), and cognate with labō, English sleep, Proto-Slavic *slàbъ (“weak”).[4]
- **Latin · Etymology 1** · 来自 [lapsus](https://en.wiktionary.org/wiki/lapsus)
> Etymology tree
>
> Proto-Indo-European *(s)leh₂b-der.?
> Latin lābor
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin lāpsus
>
> From lābor (“to slip”) + -tus (forming action noun).
- **Latin · Etymology 2** · 来自 [lapsus](https://en.wiktionary.org/wiki/lapsus)
> Perfect active participle of lābor (“to slip, glide”).
- **同形互指** lab(λαμβάνω 抓取·握住) —— 见 lab
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 149. `typ` · order 126 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τύπτω / τύπος / τυπικός` · coreImage 印记·模型 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [τύπτω](https://en.wiktionary.org/wiki/%CF%84%CF%8D%CF%80%CF%84%CF%89) · [τύπος](https://en.wiktionary.org/wiki/%CF%84%CF%8D%CF%80%CE%BF%CF%82) · [τυπικός](https://en.wiktionary.org/wiki/%CF%84%CF%85%CF%80%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τύπτω](https://en.wiktionary.org/wiki/%CF%84%CF%8D%CF%80%CF%84%CF%89)
> From Proto-Hellenic *túpt͏̌ō, from Proto-Indo-European *(s)tewp- (“to push, beat”).[1] Cognates include Sanskrit तोपति (tópati, “to hurt”), Latin stupeō and Old Church Slavonic тъпати (tŭpati).
- **Ancient Greek · Etymology** · 来自 [τύπος](https://en.wiktionary.org/wiki/%CF%84%CF%8D%CF%80%CE%BF%CF%82)
> From τῠ́πτω (tŭ́ptō, “to poke, beat”) +‎ -ος (-os).[1]
- **Ancient Greek · Etymology** · 来自 [τυπικός](https://en.wiktionary.org/wiki/%CF%84%CF%85%CF%80%CE%B9%CE%BA%CF%8C%CF%82)
> From τύπος (túpos, “mark, impression, type”) +‎ -ικός (-ikós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 150. `mand` · order 127 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `mando / mandātus` · coreImage 托付·下令 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [mando](https://en.wiktionary.org/wiki/mando) · [mandatus](https://en.wiktionary.org/wiki/mandatus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [mando](https://en.wiktionary.org/wiki/mando)
> From Proto-Italic *manuðō, which also has reflexes in Oscan, albeit with a change of conjugation class in Latin. Equivalent to manus (“hand”) +‎ -dō (“put”).[1]
- **Latin · Etymology 2** · 来自 [mando](https://en.wiktionary.org/wiki/mando)
> Uncertain, but probably from a Proto-Italic *mandnō, from Proto-Indo-European *menth₂-, from a root *meth₂-. Further information is as follows:
>
> More information
>
> For the phonetic development, LIV and De Vaan suggest that a nasal-infixed verb *m̥t-né-h₂-ti ~ *m̥t-n̥-h₂-énti underwent voicing assimilation of *mat-n- > *mad-n- followed by metathesis of *madn- → *mand- on the way to Latin,[1][2] parallel to the development of pandō from *peth₂-. The semantic development is disputed:
>
> De Vaan (2008) suggests Proto-Indo-European *menth₂- (“to stir, whirl”) → "chew", as in Tocharian B mintanaṃ (“to mix (clay with water)”), Sanskrit मन्थति (mánthati, “to whirl, rub, shake”), Ossetian yzmæntyn, æzmæntun (“to shake, stir around”), Lithuanian mę̃sti (“to mix”), Old Church Slavonic мѧсти (męsti, “to stir, trouble”). (See Proto-Slavic *męsti.)
>
> WH, IEW, LIV, Meiser refer it to Proto-Indo-European *menth₂- (“tear away”), as in Vedic Sanskrit मथीत् (máthīt), Sanskrit मथ्नाति (mathnā́ti, “to rob, snatch away; kill; seize by force; to stir; to injure”), Tocharian A mäntācär (“you are injured”, 2pl.).
>
> Other possible cognates include:
>
> Latin māsū̆cius (“voracious”); possibly also Latin māla, depend
> …（截断；完整引文见来源页）
- **Latin · Etymology 3** · 来自 [mando](https://en.wiktionary.org/wiki/mando)
> Etymology tree
>
> Proto-Indo-European *meth₂-der.?
> Latin mandō
>
> Proto-Indo-European *-ōder.
>
> Proto-Indo-European *-Hōder.?
>
> Latin -ō
>
> Latin mandō
>
> From mandō (“to chew”) + -ō (noun-forming suffix).
- **Latin · Etymology** · 来自 [mandatus](https://en.wiktionary.org/wiki/mandatus)
> Perfect passive participle of mandō (“hand over, deliver”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 151. `tem` · order 128 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τέμνω / τομός / τόμος` · coreImage 切割·切分 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [τέμνω](https://en.wiktionary.org/wiki/%CF%84%CE%AD%CE%BC%CE%BD%CF%89) · [τομός](https://en.wiktionary.org/wiki/%CF%84%CE%BF%CE%BC%CF%8C%CF%82) · [τόμος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BC%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τέμνω](https://en.wiktionary.org/wiki/%CF%84%CE%AD%CE%BC%CE%BD%CF%89)
> For earlier τάμνω (támnō), with ε (e) from aorist ἔτεμον (étemon), from Proto-Indo-European *tm̥-né-h₁-ti, *tm̥-n-h₁-énti, nasal-infixed present (the present tense system includes a N progressive aspect marker) from *temh₁- (“to cut”).[1]
>
> Cognate with Latin temnō, tondeō, and possibly tempus, templum.
- **Ancient Greek · Etymology** · 来自 [τομός](https://en.wiktionary.org/wiki/%CF%84%CE%BF%CE%BC%CF%8C%CF%82)
> From τέμνω (témnō, “to cut”) +‎ -ός (-ós, deverbal adjective and noun suffix). Not to be confused with τόμος (tómos).
- **Ancient Greek · Etymology** · 来自 [τόμος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BC%CE%BF%CF%82)
> τέμνω (témnō, “to cut”) +‎ -ος (-os). Hypothetically inherited from Proto-Hellenic *tómos, from Proto-Indo-European *tómh₁-o-s, from *temh₁- (“to cut”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 152. `trunc` · order 129 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `truncare / truncus` · coreImage 截断·砍去 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [trunco](https://en.wiktionary.org/wiki/trunco) · [truncus](https://en.wiktionary.org/wiki/truncus) · [truncare](https://en.wiktionary.org/wiki/truncare)
- **机器说明** Latin 部分为屈折形，词源指向 truncō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [trunco](https://en.wiktionary.org/wiki/trunco)
> Etymology tree
>
> Proto-Indo-European *twerḱ-der.?
> Latin truncus
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin truncō
>
> From truncus (“trunk, shaft, main part”) + -ō.
- **Latin · Etymology** · 来自 [truncus](https://en.wiktionary.org/wiki/truncus)
> Unknown origin,[1] but possibly from Proto-Indo-European *twerḱ- (“to cut”). Cognate with Ancient Greek σάρξ (sárx), Old Irish tru, troich (“fated to die”) and Latin trux[2][3] and Proto-Slavic *strǫkъ.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 153. `phag` · order 130 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `φαγεῖν / φαγία` · coreImage 吞食·噬 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ἐσθίω](https://en.wiktionary.org/wiki/%E1%BC%90%CF%83%CE%B8%CE%AF%CF%89) · [φαγεῖν](https://en.wiktionary.org/wiki/%CF%86%CE%B1%CE%B3%CE%B5%E1%BF%96%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ἐσθῐ́ω / ἔφᾰγον
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἐσθίω](https://en.wiktionary.org/wiki/%E1%BC%90%CF%83%CE%B8%CE%AF%CF%89)
> Some suggest that this form comes from the original imperative *ἔσθι (*ésthi) of ἔδω (édō), from Proto-Indo-European *h₁ed- (“to eat”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 154. `cracy` · order 131 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κράτος / κρατία` · coreImage 统治·政体 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [κράτος](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AC%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κράτος](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CE%AC%CF%84%CE%BF%CF%82)
> From Proto-Indo-European *krét-os, from *kret- (“strength; intelligence”). Cognates include Sanskrit क्रतु (krátu), Avestan 𐬑𐬭𐬀𐬙𐬎- (xratu-), and Old English heard (“hard”) (whence English hard).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 155. `pon` · order 132 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pono / positus` · coreImage 放置·安置 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [pono](https://en.wiktionary.org/wiki/pono) · [positus](https://en.wiktionary.org/wiki/positus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [pono](https://en.wiktionary.org/wiki/pono)
> Etymology tree
>
> Proto-Indo-European *h₂ep
>
> Proto-Indo-European *-o
>
> Proto-Indo-European *h₂epó
> Proto-Indo-European *h₂pó
> Proto-Italic *po
>
> Proto-Indo-European *teḱ-
>
> Proto-Indo-European *-éyti
>
> Proto-Indo-European *tḱéytibf.
> Proto-Indo-European *tḱey-
>
> Proto-Indo-European *-né-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *tḱinéti
> Proto-Italic *sinō
>
> Proto-Italic *pozinō
> Latin pōnō
>
> Inherited from Proto-Italic *pozinō, from *po (“off, away”) + *sinō (“to put in place”). Equivalent to po- +‎ sinō.[1][2][3]
- **Latin · Etymology 1** · 来自 [positus](https://en.wiktionary.org/wiki/positus)
> Perfect passive participle of pōnō (“to place; to put”). Equivalent to po- +‎ situs.
- **Latin · Etymology 2** · 来自 [positus](https://en.wiktionary.org/wiki/positus)
> Etymology tree
>
> Proto-Indo-European *h₂ep
>
> Proto-Indo-European *-o
>
> Proto-Indo-European *h₂epó
> Proto-Indo-European *h₂pó
> Proto-Italic *po
>
> Proto-Indo-European *teḱ-
>
> Proto-Indo-European *-éyti
>
> Proto-Indo-European *tḱéytibf.
> Proto-Indo-European *tḱey-
>
> Proto-Indo-European *-né-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *tḱinéti
> Proto-Italic *sinō
>
> Proto-Italic *pozinō
> Latin pōnō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin positus
>
> From pōnō + -tus (forming action nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 156. `pasc` · order 133 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pasco / pāstus` · coreImage 放牧·喂养 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [pasco](https://en.wiktionary.org/wiki/pasco) · [pastus](https://en.wiktionary.org/wiki/pastus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [pasco](https://en.wiktionary.org/wiki/pasco)
> Inherited from Proto-Italic *pāskō, from Proto-Indo-European *peh₂- (“to protect, shepherd”). Compare Ancient Greek ποιμαίνω (poimaínō, “to tend, feed, nourish”).
>
> Cognates include Attic Greek ποιμήν (poimḗn, “shepherd”), Sanskrit पाति (pā́ti, “to protect”), Old English fōda and fēdan (English food and feed), Old Church Slavonic пасти (pasti, “to pasture”). Unrelated to Attic Greek βόσκω (bóskō, “to feed, to tend”).
- **Latin · Etymology 1** · 来自 [pastus](https://en.wiktionary.org/wiki/pastus)
> Perfect active participle of pāscor.
- **Latin · Etymology 2** · 来自 [pastus](https://en.wiktionary.org/wiki/pastus)
> Perfect passive participle of pāscō.
- **Latin · Etymology 3** · 来自 [pastus](https://en.wiktionary.org/wiki/pastus)
> Etymology tree
>
> Proto-Indo-European *peh₂-
> Proto-Indo-European *péh₂sti
> Proto-Italic *pāskō
> Latin pāscō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin pāstus
>
> From pāscō + -tus (forming action nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 157. `tag` · order 134 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τάσσω / τακτός / τακτικός` · coreImage 编排·整顿 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [τάσσω](https://en.wiktionary.org/wiki/%CF%84%CE%AC%CF%83%CF%83%CF%89) · [τακτικός](https://en.wiktionary.org/wiki/%CF%84%CE%B1%CE%BA%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τάσσω](https://en.wiktionary.org/wiki/%CF%84%CE%AC%CF%83%CF%83%CF%89)
> Etymology tree
>
> Proto-Indo-European *teh₂g-der.
> Proto-Hellenic *tat͏̌t͏̌ō
> Ancient Greek τάσσω
>
> From Proto-Hellenic *tat͏̌t͏̌ō, from Proto-Indo-European *teh₂g- (“to order, to establish, to rule”).[1]
- **Ancient Greek · Etymology** · 来自 [τακτικός](https://en.wiktionary.org/wiki/%CF%84%CE%B1%CE%BA%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> From τάσσω (tássō, “to arrange, to order”) +‎ -τικός (-tikós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 158. `glyph` · order 135 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γλύφω / γλυφή / γλυπτός` · coreImage 雕刻·刻符 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [γλύφω](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%8D%CF%86%CF%89) · [γλυφή](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%85%CF%86%CE%AE) · [γλυπτός](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%85%CF%80%CF%84%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γλύφω](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%8D%CF%86%CF%89)
> Etymology tree
>
> Proto-Indo-European *glewbʰ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *glúbʰeti
> Proto-Hellenic *glúpʰō
> Ancient Greek γλύφω
>
> From Proto-Hellenic *glúpʰō, from Proto-Indo-European *glewbʰ- (“to split, carve”). Cognates include Old English clēofan (English cleave).[1]
- **Ancient Greek · Etymology** · 来自 [γλυφή](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%85%CF%86%CE%AE)
> From γλύφω (glúphō, “to carve”) +‎ -η (-ē).
- **Ancient Greek · Etymology** · 来自 [γλυπτός](https://en.wiktionary.org/wiki/%CE%B3%CE%BB%CF%85%CF%80%CF%84%CF%8C%CF%82)
> From γλῠ́φω (glŭ́phō, “to carve, engrave”) +‎ -τός (-tós, adjectival suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 159. `ag` · order 136 · 做·产生 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `ago / actus` · coreImage 驱动·作为 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ago](https://en.wiktionary.org/wiki/ago) · [actus](https://en.wiktionary.org/wiki/actus)
- **既有疑问** 待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源
- **Latin · Etymology** · 来自 [ago](https://en.wiktionary.org/wiki/ago)
> From Proto-Italic *agō, from Proto-Indo-European *h₂éǵeti, from the root *h₂eǵ- (“to drive”).[1]
>
> Cognate with Old Irish aigid, Ancient Greek ἄγω (ágō, “to lead”), Old Norse aka (“move, drive”), Avestan 𐬀𐬰𐬀𐬌𐬙𐬌 (azaiti), Sanskrit अजति (ájati, “to drive, propel, cast”).
- **Latin · Etymology 1** · 来自 [actus](https://en.wiktionary.org/wiki/actus)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *h₂éǵeti
> Proto-Italic *agō
> Latin agō
>
> Proto-Indo-European *-tós
> Proto-Italic *-tos
> Latin -tus
>
> Latin actus
>
> Perfect passive participle of agō (“make, do”). Compare Sanskrit अक्त (akta, “driven”).
- **Latin · Etymology 2** · 来自 [actus](https://en.wiktionary.org/wiki/actus)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *h₂éǵeti
> Proto-Italic *agō
> Latin agō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin āctus
>
> From agō (“to do, make, drive”) + -tus (suffix forming fourth declension action nouns from verbs).
- **同形互指** ag(ἄγω 引导·带领) —— 见 ag-lead
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 160. `ag-lead` · order 136 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἄγω / ἀγωγός` · coreImage 引导·带领 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89) · [ἀγωγός](https://en.wiktionary.org/wiki/%E1%BC%80%CE%B3%CF%89%CE%B3%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 ag-do(agere) 是否同源
- **Ancient Greek · Etymology** · 来自 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89)
> From Proto-Hellenic *ágō, from Proto-Indo-European *h₂éǵeti (“to be driving”), from the root *h₂eǵ- (“to drive”).[1] Cognate with Latin agō (“to act; to do; to drive”), Sanskrit अजति (ájati, “he drives”).
- **Ancient Greek · Etymology** · 来自 [ἀγωγός](https://en.wiktionary.org/wiki/%E1%BC%80%CE%B3%CF%89%CE%B3%CF%8C%CF%82)
> From ᾰ̓́γω (ắgō, “to lead”) with Attic reduplication.
- **同形互指** ag(ago 驱动·作为) —— 见 ag
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 161. `heg` · order 137 · 做·产生 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἄγω / ἡγέομαι / ἡγούμενος` · coreImage 引领·霸权 · family `action-making`
- **抓取** 已取到主语言词源 · 来源 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89) · [ἡγέομαι](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B3%CE%AD%CE%BF%CE%BC%CE%B1%CE%B9) · [ἡγούμενος](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B3%CE%BF%CF%8D%CE%BC%CE%B5%CE%BD%CE%BF%CF%82)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ἡγέομαι
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἄγω](https://en.wiktionary.org/wiki/%E1%BC%84%CE%B3%CF%89)
> From Proto-Hellenic *ágō, from Proto-Indo-European *h₂éǵeti (“to be driving”), from the root *h₂eǵ- (“to drive”).[1] Cognate with Latin agō (“to act; to do; to drive”), Sanskrit अजति (ájati, “he drives”).
- **Ancient Greek · Etymology** · 来自 [ἡγέομαι](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B3%CE%AD%CE%BF%CE%BC%CE%B1%CE%B9)
> Etymology tree
>
> Proto-Indo-European *h₂eǵ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *h₂éǵeti
> Proto-Hellenic *ágō
> Ancient Greek ᾰ̓́γω (ắgō)der.?
>
> Proto-Indo-European *seh₂g-der.?
>
> Ancient Greek ἡγέομαι
>
> Beekes prefers to derive the word as an iterative present from Proto-Indo-European *seh₂g- (“to seek out”); cognates include English seek, Latin sagiō (“to perceive keenly”).[1]
>
> Other theories consider the word as a deponent, intensified form of ᾰ̓́γω (ắgō, “to lead, to guide, to command”), itself from Proto-Indo-European *h₂éǵeti (“to be driving”), in -ομαι with the Indo-European thematic vowel retained.
>
> This etymology is incomplete. You can help Wiktionary by elaborating on the origins of this term. Particularly: “What's the origin of the -ε- portion?”
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 162. `mov` · order 138 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `moveo / motus` · coreImage 推动·移动 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [moveo](https://en.wiktionary.org/wiki/moveo) · [motus](https://en.wiktionary.org/wiki/motus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [moveo](https://en.wiktionary.org/wiki/moveo)
> Etymology tree
>
> Proto-Indo-European *m(y)ewh₁-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *m(y)owh₁éyeti
> Proto-Italic *moweō
> Latin moveō
>
> Inherited from Proto-Italic *moweō,[1] from Proto-Indo-European *m(y)owh₁éyeti, from *m(y)ewh₁- + *-éyeti.
- **Latin · Etymology 1** · 来自 [motus](https://en.wiktionary.org/wiki/motus)
> Perfect passive participle of moveō (“to move”). Diachronically from Proto-Italic *mowetos.
- **Latin · Etymology 2** · 来自 [motus](https://en.wiktionary.org/wiki/motus)
> Etymology tree
>
> Proto-Indo-European *m(y)ewh₁-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *m(y)owh₁éyeti
> Proto-Italic *moweō
> Latin moveō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin mōtus
>
> From moveō + -tus (forming action nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 163. `tend` · order 139 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `tendo` · coreImage 绷紧的弦 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [tendo](https://en.wiktionary.org/wiki/tendo)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [tendo](https://en.wiktionary.org/wiki/tendo)
> Etymology tree
>
> Proto-Indo-European *ten-
> Proto-Indo-European *tend-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *téndeti
> Proto-Italic *tendō
> Latin tendō
>
> From Proto-Italic *tendō, from Proto-Indo-European *ténd-e-ti, thematic root present of *tend-, d-extension of *ten- (“to stretch, draw”).[1] Sihler traces the /d/ back to the ordinary present suffix -ye in position after *n (cf. offendō, dēfendō from *gʷʰen-ye-). Cognates include Ancient Greek τείνω (teínō), Sanskrit तनोति (tanóti) and Old English þennan. The perfect stem, tetend-, is a combination of the present stem tend- and the Proto-Italic perfect stem teton-.
- **Latin · Etymology 2** · 来自 [tendo](https://en.wiktionary.org/wiki/tendo)
> Etymology tree
>
> Proto-Indo-European *ten-der.?
> Ancient Greek τένων (ténōn)bor.
> Latin tendō
>
> Borrowed from Ancient Greek τένων (ténōn, “sinew, tendon”), with spelling influenced by tendō (verb). Doublet of tenōn which was borrowed earlier.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 164. `jac` · order 140 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `jacio / iacio / iectus (jectus)` · coreImage 投掷·抛出 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [iacio](https://en.wiktionary.org/wiki/iacio) · [jacio](https://en.wiktionary.org/wiki/jacio)
- **机器说明** Latin 部分为屈折形，词源指向 iaciō
- **既有疑问** 待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源
- **Latin · Etymology** · 来自 [iacio](https://en.wiktionary.org/wiki/iacio)
> From *(H)yeh₁- (“to throw”). According to Leppänen, the aorist form *(H)yéh₁kt ~ *(H)ih₁ként may have yielded an early Proto-Italic aorist of the shape *jēked ~ *jakond, to which iaciō was created as an innovative ye-present.[1] Schrijver and De Vaan, however, derive the term from Proto-Italic *jak-i-,[2] which De Vaan further traces back to Proto-Indo-European *(H)ih₁-k-(i-).[3] Phonologically, a development of *Hih₁- > ī- may be expected, though Schrijver notes—citing the etymologies of vacuus and vannus—a regular development of *Hih₁- > ia- is also possible.[4] De Vaan suggests that, even if the phonological outcome is not regular, the term might have been remodeled from earlier *īcio according to the model of pairs such as faciō ~ fēcī.[3] Cognate with Ancient Greek ἵημι (híēmi, “to send, throw”).
- **同形互指** jac(jaceo 躺卧·横陈) —— 见 jac-lie
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 165. `jac-lie` · order 140 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `jaceo` · coreImage 躺卧·横陈 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [iaceo](https://en.wiktionary.org/wiki/iaceo) · [jaceo](https://en.wiktionary.org/wiki/jaceo)
- **机器说明** Latin 部分为屈折形，词源指向 iaceō
- **既有疑问** 待 B 核验：与 jac-cast(iacere) 异源
- **Latin · Etymology** · 来自 [iaceo](https://en.wiktionary.org/wiki/iaceo)
> Etymology tree
>
> Proto-Indo-European *(H)yeh₁-
>
> Proto-Indo-European *-kt
>
> Proto-Indo-European *(H)yéh₁kt ~ *(H)ih₁kéntder.
> Latin iaciō
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
> Proto-Italic *-ējō
>
> Proto-Indo-European *-éh₁tiinflu.
>
> Proto-Italic *-ēō
> Latin -eō
>
> Latin iaceō
>
> From iaciō (“to throw”) + -eō (stative suffix). Formed as the stative counterpart to iaciō, following a semantic development of "to be thrown" > "to lie."[1]
- **同形互指** jac(jacio 投掷·抛出) —— 见 jac
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 166. `bal` · order 141 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βάλλω / βολή / βλῆμα` · coreImage 投石·抛掷 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [βάλλω](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CE%BB%CE%BB%CF%89) · [βολή](https://en.wiktionary.org/wiki/%CE%B2%CE%BF%CE%BB%CE%AE) · [βλῆμα](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%E1%BF%86%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βάλλω](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CE%BB%CE%BB%CF%89)
> From Proto-Hellenic *gʷəlnō, from Proto-Indo-European *gʷl̥-ne-h₁-, nasal-infix from *gʷelH- (“to hit by throwing”). Cognates are uncertain, but compare Sanskrit उद्गूर्ण (ud-gūrṇa) and Old Irish at·baill (“dies”).[1] Sihler[2] argues for a N nasal progressive aspect marker, but Curtius[3] and Smyth[4] argue for a *y progressive aspect marker. English ball has a similar sound and meaning, but is unrelated.
- **Ancient Greek · Etymology** · 来自 [βολή](https://en.wiktionary.org/wiki/%CE%B2%CE%BF%CE%BB%CE%AE)
> From βᾰ́λλω (bắllō, “to throw”) +‎ -η (-ē).[1]
- **Ancient Greek · Etymology** · 来自 [βλῆμα](https://en.wiktionary.org/wiki/%CE%B2%CE%BB%E1%BF%86%CE%BC%CE%B1)
> From βάλλω (bállō, “throw”) +‎ -μᾰ (-mă, result noun suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 167. `st` · order 142 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἵστημι` · coreImage 扶起·竖立 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [ἵστημι](https://en.wiktionary.org/wiki/%E1%BC%B5%CF%83%CF%84%CE%B7%CE%BC%CE%B9)
- **既有疑问** 待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源
- **Ancient Greek · Etymology** · 来自 [ἵστημι](https://en.wiktionary.org/wiki/%E1%BC%B5%CF%83%CF%84%CE%B7%CE%BC%CE%B9)
> From Proto-Hellenic *hístāmi, from Proto-Indo-European *stísteh₂ti, the reduplicated present of *steh₂-.[1]
>
> Cognate with Old English standan (English stand), Sanskrit तिष्ठ॑ति (tíṣṭhati) (root स्था (sthā)), Latin sistō, Old Armenian ստանամ (stanam), Persian ایستادن (istâdan).
- **同形互指** st(sto 站立·立定) —— 见 st-stand
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 168. `st-stand` · order 142 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sto / statuere / status` · coreImage 站立·立定 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [sto](https://en.wiktionary.org/wiki/sto) · [statuo](https://en.wiktionary.org/wiki/statuo) · [status](https://en.wiktionary.org/wiki/status) · [statuere](https://en.wiktionary.org/wiki/statuere)
- **机器说明** Latin 部分为屈折形，词源指向 statuō
- **既有疑问** 待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源
- **Latin · Etymology 1** · 来自 [sto](https://en.wiktionary.org/wiki/sto)
> Etymology tree
>
> Proto-Indo-European *steh₂-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *-éh₁yeti
>
> Proto-Indo-European *sth₂éh₁yeti
> Proto-Italic *staējō
> Proto-Italic *staēō
> Latin stō
>
> From Proto-Italic *staēō, from earlier *staējō, from Proto-Indo-European *sth₂-éh₁-ye-ti, stative verb from *steh₂-.[1]
>
> Cognate with Sanskrit तिष्ठति (tíṣṭhati) (root स्था (sthā)), Persian ایستا (istâ, “standing; stopping”), Old Norse standa, Ancient Greek ἵστημι (hístēmi), στάσις (stásis), Bulgarian стоя (stoja), Old English standan (whence English stand).
>
> By its appearance through Latin sound laws, this stative verb, against all others of this class in the 2nd conjugation, belongs to the 1st conjugation. The perfect and supine stems are shared with sistō, the corresponding athematic verb from the same Indo-European root.
- **Latin · Etymology 2** · 来自 [sto](https://en.wiktionary.org/wiki/sto)
> From Proto-Italic *(s)tāō (“must steal”), from Proto-Indo-European *(s)teh₂y-, see also Hittite [script needed] (tāyezzi), [script needed] (tāyazzi, “to steal”), Old Irish táid (“thief”), Sanskrit तायु (tāyú, “thief”), Avestan 𐬙𐬁𐬫𐬎 (tāyu, “thief”), Ancient Greek τητάω (tētáō, “to deprive”), τηΰσιος (tēǘsios, “deceptive, (in) vain”) (Doric τᾱΰσιος (tāǘsios)).[1]
>
> Failed to survive for its homonymy with the ordinary verb for “stand" (see Etymology 1 above).[2]
- **Latin · Etymology** · 来自 [statuo](https://en.wiktionary.org/wiki/statuo)
> From status (“position”) +‎ -ō. Given Umbrian 𐌔𐌕𐌀𐌕𐌉𐌕𐌀 (statita, past part. acc. pl. n.), one can even reconstruct Proto-Italic *statuō.
- **Latin · Etymology 1** · 来自 [status](https://en.wiktionary.org/wiki/status)
> Inherited from Proto-Italic *statos. Perfect passive participle of sistō (“to cause to stand, set, place”) in its causative meaning.
- **Latin · Etymology 2** · 来自 [status](https://en.wiktionary.org/wiki/status)
> Inherited from Proto-Italic *status, from Proto-Indo-European *stéh₂tus ~ *sth₂téws.[1] Cognate with Proto-Slavic *statъ (“wealth”).
- **同形互指** st(ἵστημι 扶起·竖立) —— 见 st
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 169. `cad` · order 143 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cado / casus` · coreImage 坠落·跌倒 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [cado](https://en.wiktionary.org/wiki/cado) · [casus](https://en.wiktionary.org/wiki/casus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [cado](https://en.wiktionary.org/wiki/cado)
> Inherited from Proto-Italic *kadō,[1] from Proto-Indo-European *ḱádeti, from *ḱad- (“to fall”) + *-eti.
>
> Compare Old Armenian ցածնում (cʻacnum), Old Irish cassar (“hail, lightning”), Welsh cesair (“hail”), Breton kazerc'h, and Cornish keser.
- **Latin · Etymology** · 来自 [casus](https://en.wiktionary.org/wiki/casus)
> From cāssus with regular degemination after a long vowel, for cadō (“to fall, happen”) +‎ -tus (“action noun suffix”), from Proto-Italic *kadō, Proto-Indo-European *ḱh₂d- (“to fall”). The grammatical sense is a semantic loan from Ancient Greek πτῶσις (ptôsis) (cf. also calqued Old Church Slavonic падежь (padežĭ), whence Russian паде́ж (padéž)).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 170. `sali` · order 144 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `salio / saltus` · coreImage 腾跃·跳起 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [salio](https://en.wiktionary.org/wiki/salio) · [saltus](https://en.wiktionary.org/wiki/saltus)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [salio](https://en.wiktionary.org/wiki/salio)
> Etymology tree
>
> Proto-Indo-European *sel-
>
> Proto-Indo-European *-yétor
>
> Proto-Indo-European *sl̥yétor
> Proto-Italic *saljō?
> Latin saliō
>
> Uncertain. The LIV connects the term to Ancient Greek ἅλλομαι (hállomai, “to leap, jump”), reconstruct earlier Proto-Indo-European *sl̥-yé-tor, from *sel-.[1] However, such a pre-form should regularly yield Latin *sol-. The LIV suggests this outcome is specifically the result of *sl̥- before *i or *y, though this conflicts with the development seen in Latin morior, from *mr̥yétor. The Latin term could also reflect the full-grade of the root, though De Vaan notes that the e-grade is not otherwise attested in Italic or Celtic.[2] Cognates include Ancient Greek ἅλλομαι (hállomai) and Sanskrit सरति (sárati).
- **Latin · Etymology 2** · 来自 [salio](https://en.wiktionary.org/wiki/salio)
> Etymology tree
>
> Proto-Indo-European *sḗh₂l
> Proto-Italic *sāls
> Latin sāl
>
> Proto-Indo-European *-yétider.
> Latin -iō
>
> Latin saliō
>
> From sāl (“salt”) + -iō.
- **Latin · Etymology 2** · 来自 [saltus](https://en.wiktionary.org/wiki/saltus)
> Uncertain. Varro claims that the term initially described untilled land taken from private use and that its name derives from the word salvus (“saved”). Isidore of Seville connects the term with the verb saliō (“to jump”) and the growth of trees. It has also been connected with Ancient Greek ἄλσος (álsos), although this is unlikely. The philologist Edwin Fay has compared the term to German wald, from *walþuz.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 171. `rot` · order 145 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `rota / rotāre` · coreImage 车轮·旋转 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [rota](https://en.wiktionary.org/wiki/rota) · [roto](https://en.wiktionary.org/wiki/roto) · [rotare](https://en.wiktionary.org/wiki/rotare)
- **机器说明** Latin 部分为屈折形，词源指向 rotō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [rota](https://en.wiktionary.org/wiki/rota)
> From Proto-Italic *rotā, from Proto-Indo-European *Hróth₂-eh₂, from *Hreth₂- (“to run, roll”). The exact derivational pathway from this root is disputed:
>
> De Vaan[1] and Nussbaum[2] derive Latin rota from a simple nominalization of the feminine singular of the agentive adjective *Hroth₂ós.
>
> Stifter, also starting off from an agentive adnominal *Hroth₂ós, supposes that Latin rota instead derives from the neuter collective/plural.[3]
>
> Höfler[4] and Yates,[5] by contrast, take Latin rota as an *(o)-éh₂ formation *(H)rotéh₂, and posit Sanskrit रथ (ratha) as from *(H)rot-h₂-ós, a possessive derivative of the feminine word.
- **Latin · Etymology** · 来自 [roto](https://en.wiktionary.org/wiki/roto)
> Etymology tree
>
> Proto-Indo-European *Hreth₂-
> Proto-Indo-European *Hróth₂eh₂der.
> Proto-Italic *rotā
> Latin rota
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin rotō
>
> From rota (“wheel”) + -ō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 172. `ba` · order 146 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βαίνω / βατός / βάσις` · coreImage 踏步·行走 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [βαίνω](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CE%AF%CE%BD%CF%89) · [βατός](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CF%84%CF%8C%CF%82) · [βάσις](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CF%83%CE%B9%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βαίνω](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CE%AF%CE%BD%CF%89)
> The present stem is from Proto-Hellenic *gʷəňňō, from Proto-Indo-European *gʷm̥yéti, from zero-grade of *gʷem- + *-yéti.[1]
>
> Cognates include Old English cuman (English come), Latin veniō, and Sanskrit गन्ति॑ (gánti).
>
> The aorist ἔβην (ébēn), as well as the other tense-forms whose stems do not contain ν (n), is from Proto-Hellenic *égʷān, from Proto-Indo-European *gʷéh₂t.[1]
- **Ancient Greek · Etymology** · 来自 [βατός](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CF%84%CF%8C%CF%82)
> From zero-grade of the root of ἔβην (ébēn), the aorist of βαίνω (baínō, “to go”), +‎ -τός (-tós, verbal adjective suffix).
- **Ancient Greek · Etymology** · 来自 [βάσις](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CF%83%CE%B9%CF%82)
> From Proto-Hellenic *gʷə́tis, from Proto-Indo-European *gʷémtis, from the root *gʷem- (“step”). By surface analysis, βαίνω (baínō, “to walk, step”) +‎ -σῐς (-sĭs, nominal suffix).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 173. `trud` · order 147 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `trudo / trusus` · coreImage 推挤·闯入 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [trudo](https://en.wiktionary.org/wiki/trudo) · [trusus](https://en.wiktionary.org/wiki/trusus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [trudo](https://en.wiktionary.org/wiki/trudo)
> From Proto-Italic *troudō, from Proto-Indo-European *trewd-.[1]
- **Latin · Etymology** · 来自 [trusus](https://en.wiktionary.org/wiki/trusus)
> Perfect passive participle of trūdō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 174. `grav` · order 148 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `gravis` · coreImage 沉重·负重 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [gravis](https://en.wiktionary.org/wiki/gravis)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [gravis](https://en.wiktionary.org/wiki/gravis)
> From Proto-Italic *gʷraus, from Proto-Indo-European *gʷréh₂us, a u-stem adjective regularly enlarged into the i-stem, compare brevis, dulcis, mollis, tenuis, etc.[1] Cognate with Ancient Greek βαρύς (barús), Gothic 𐌺𐌰𐌿𐍂𐌿𐍃 (kaurus, “heavy”), Persian گران (gerân) and Sanskrit गुरु (gurú). See also Latin brūtus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 175. `kine` · order 149 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κινέω / κίνησις / κίνημα` · coreImage 运动·启动 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [κινέω](https://en.wiktionary.org/wiki/%CE%BA%CE%B9%CE%BD%CE%AD%CF%89) · [κίνησις](https://en.wiktionary.org/wiki/%CE%BA%CE%AF%CE%BD%CE%B7%CF%83%CE%B9%CF%82) · [κίνημα](https://en.wiktionary.org/wiki/%CE%BA%CE%AF%CE%BD%CE%B7%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κινέω](https://en.wiktionary.org/wiki/%CE%BA%CE%B9%CE%BD%CE%AD%CF%89)
> From Proto-Indo-European *keyh₂- (“to start to move”). Compare κῐ́ω (kĭ́ō, “to go”) and κῑ́νῠμαι (kī́nŭmai, “to go; move”), Latin cieō (“to move”).[1]
- **Ancient Greek · Etymology** · 来自 [κίνησις](https://en.wiktionary.org/wiki/%CE%BA%CE%AF%CE%BD%CE%B7%CF%83%CE%B9%CF%82)
> From κῑνέω (kīnéō, “to move”) + -σῐς (-sĭs).
- **Ancient Greek · Etymology** · 来自 [κίνημα](https://en.wiktionary.org/wiki/%CE%BA%CE%AF%CE%BD%CE%B7%CE%BC%CE%B1)
> From κινέω (kinéō) +‎ -μα (-ma).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 176. `quati` · order 150 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `quatio` · coreImage 摇动·震动 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [quatio](https://en.wiktionary.org/wiki/quatio)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [quatio](https://en.wiktionary.org/wiki/quatio)
> Disputed. Within Italic, the term has been connected to Volscian arpatitu.[1]
>
> The LIV opts to derive the Latin term from Proto-Indo-European *(s)kuh₁t-yé-ti, itself from a root of the shape *(s)kweh₁t-, whence also Ancient Greek πάσσω (pássō, “to sprinkle”), Old Norse skynda, and Lithuanian kusti. According to this theory, the *a is by analogy with faciō.[2] De Vaan, however, argues that the number of formal difficulties complicating an etymological relationship between the Latin and Greek term could imply a substrate root of the shape *kwat- (“to shake, strew”). Even if just the Germanic, Balto-Slavic, and Italic forms are considered, De Vaan suggests only a root of the shape Proto-Indo-European *(s)kwot-, which he considers to possibly be non-Indo-European.[3]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 177. `here` · order 151 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `haereo / haesus` · coreImage 黏附·胶着 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [haereo](https://en.wiktionary.org/wiki/haereo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [haereo](https://en.wiktionary.org/wiki/haereo)
> Perhaps from a Proto-Italic form of the shape *haizēō, the root of which is unknown: traditionally conjectured to be from Proto-Indo-European *gʰays- (“to adhere, to stick, to be fixed”) and cognate with Latvian gaist (“to dissipate”), Lithuanian gai̇̃šti (“to linger, be slow”),[1] though this root is problematic due to the presence of *a, the unclear morphology, and the semantic gap between purported cognates.[2] The expected form of the supine/past participle stem would be *haest- (compare gerō, gessī, gestum); the actual stem haes- is presumably remodeled by analogy, either (within the paradigm) to the perfect stem, or (across paradigms) to the supine stems of other verbs such as currō, cursum; verrō, versum.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 178. `merge` · order 152 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `mergo` · coreImage 浸入·沉没 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [mergo](https://en.wiktionary.org/wiki/mergo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [mergo](https://en.wiktionary.org/wiki/mergo)
> Etymology tree
>
> Proto-Indo-European *mesg-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *mésgeti
> Proto-Italic *mezgō
> Latin mergo
>
> Rhotacized form of Proto-Italic *mezgō, from Proto-Indo-European *mésg-e-ti, thematic present of the root *mesg- (“to plunge, dip”). Cognate with Russian промозглый (promozglyj, “dank”), Lithuanian mazgoju (“to wash”), Sanskrit मज्जति (májjati, “dives under”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 179. `bar` · order 153 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `βαρύς / βάρος` · coreImage 重压·秤砣 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [βαρύς](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CF%81%CF%8D%CF%82) · [βάρος](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CF%81%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [βαρύς](https://en.wiktionary.org/wiki/%CE%B2%CE%B1%CF%81%CF%8D%CF%82)
> From Proto-Hellenic *gʷarus, from Proto-Indo-European *gʷréh₂us. Cognate to Sanskrit गुरु (gurú), Latin gravis.[1]
- **Ancient Greek · Etymology** · 来自 [βάρος](https://en.wiktionary.org/wiki/%CE%B2%CE%AC%CF%81%CE%BF%CF%82)
> Related to βαρύς (barús, “heavy”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 180. `hod` · order 154 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὁδός` · coreImage 道路·行程 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [ὁδός](https://en.wiktionary.org/wiki/%E1%BD%81%CE%B4%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὁδός](https://en.wiktionary.org/wiki/%E1%BD%81%CE%B4%CF%8C%CF%82)
> From Proto-Hellenic *hodós, possibly from a Proto-Indo-European *sodós (“course”), which is traditionally derived from *sed- (“to sit”) and directly cognate with Proto-Slavic *xodъ (“motion; passage”), with more distant cognates including Sanskrit सा॒द (sādá, “a sitting; riding; motion”); however, this has been disputed.[1] This would make it one of the oldest -ός (-ós) deverbals in Greek.
>
> For the putative semantic development, compare English set out from the same root, as well as road from Proto-Germanic *raidō (“ride, journey”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 181. `pter` · order 155 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `πτερόν / πτέρυξ / πτερίσκος` · coreImage 翅膀·羽翼 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [πτερόν](https://en.wiktionary.org/wiki/%CF%80%CF%84%CE%B5%CF%81%CF%8C%CE%BD) · [πτέρυξ](https://en.wiktionary.org/wiki/%CF%80%CF%84%CE%AD%CF%81%CF%85%CE%BE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [πτερόν](https://en.wiktionary.org/wiki/%CF%80%CF%84%CE%B5%CF%81%CF%8C%CE%BD)
> From Proto-Hellenic *pterón, from Proto-Indo-European *péth₂r̥ (“feather”). Related to πέτομαι (pétomai, “I fly”). Cognate with English feather.[1]
- **Ancient Greek · Etymology** · 来自 [πτέρυξ](https://en.wiktionary.org/wiki/%CF%80%CF%84%CE%AD%CF%81%CF%85%CE%BE)
> Connected with πτερόν (pterón, “feather”), but with an unexplained suffix.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 182. `rhe` · order 156 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ῥέω / ῥυτός / ῥύσις` · coreImage 流动·流淌 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [ῥέω](https://en.wiktionary.org/wiki/%E1%BF%A5%CE%AD%CF%89) · [ῥυτός](https://en.wiktionary.org/wiki/%E1%BF%A5%CF%85%CF%84%CF%8C%CF%82) · [ῥύσις](https://en.wiktionary.org/wiki/%E1%BF%A5%CF%8D%CF%83%CE%B9%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ῥέω](https://en.wiktionary.org/wiki/%E1%BF%A5%CE%AD%CF%89)
> From Proto-Hellenic *hréwō, from Proto-Indo-European *sréweti, from *srew- (“to flow; to stream”).[1] Cognates include Sanskrit स्रव॑ति (srávati), Old Church Slavonic строуꙗ (struja, “stream”).
- **Ancient Greek · Etymology 1** · 来自 [ῥυτός](https://en.wiktionary.org/wiki/%E1%BF%A5%CF%85%CF%84%CF%8C%CF%82)
> From Proto-Indo-European *srutós. Cognate with Sanskrit स्रु॒त (srutá, “flowing”). By surface analysis, ῥέω (rhéō) +‎ -τός (-tós).
- **Ancient Greek · Etymology 2** · 来自 [ῥυτός](https://en.wiktionary.org/wiki/%E1%BF%A5%CF%85%CF%84%CF%8C%CF%82)
> From ἐρύω (erúō) +‎ -τός (-tós).
- **Ancient Greek · Etymology** · 来自 [ῥύσις](https://en.wiktionary.org/wiki/%E1%BF%A5%CF%8D%CF%83%CE%B9%CF%82)
> By surface analysis, ῥέω (rhéō, “to flow, stream, gush”) +‎ -σῐς (-sĭs). Perhaps from Proto-Indo-European *srútis, from *srew- (“to flow, stream”) +‎ *-tis.[1] However, Beekes considers the age of the formation to be uncertain on account of the productivity of the suffix.[2]
>
> Cognate with Sanskrit स्रुति (srúti-, “stream, (out)flow, discharge; course, path; drain”) and Lithuanian srū́ti (“to flow, run (of water); to cover oneself with water”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 183. `migr` · order 157 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `migro` · coreImage 迁徙·漂泊 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [migro](https://en.wiktionary.org/wiki/migro)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [migro](https://en.wiktionary.org/wiki/migro)
> Etymology tree
>
> Proto-Indo-European *mey-?
> Proto-Indo-European *h₂meygʷ-
>
> Proto-Indo-European *-rós
>
> Proto-Indo-European *h₂migʷrós
> Proto-Italic *migros
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin migrō
>
> From Proto-Italic *migros + -ō. The former term reflects Proto-Indo-European *h₂migʷ-ró-s (“changing”), from *h₂meygʷ- (“to change”). Cognate with Ancient Greek ἀμείβω (ameíbō, “idem”).[1] See also Latin meō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 184. `ori` · order 158 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `orior / ortus` · coreImage 升起·发端 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [orior](https://en.wiktionary.org/wiki/orior) · [ortus](https://en.wiktionary.org/wiki/ortus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [orior](https://en.wiktionary.org/wiki/orior)
> From Proto-Italic *oriōr, from Proto-Indo-European *h₃er- (“to stir, rise”). Cognate with Ancient Greek ὄρνῡμι (órnūmi), Sanskrit ऋणोति (ṛṇóti).[1]
- **Latin · Etymology 1** · 来自 [ortus](https://en.wiktionary.org/wiki/ortus)
> Perfect active participle of the deponent verb orior.
- **Latin · Etymology 2** · 来自 [ortus](https://en.wiktionary.org/wiki/ortus)
> Etymology tree
>
> Proto-Indo-European *h₃er-der.
> Proto-Italic *oriōr
> Latin orior
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin ortus
>
> From orior + -tus (forming action nouns).. The connection with Hittite 𒄩𒅈𒁺𒍑 (ḫa-ar-du-uš /⁠ḫarduš⁠/, “brood, descendance”) might imply an inheritance from Proto-Indo-European *h₃er-tu-.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 185. `und` · order 159 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `unda` · coreImage 波浪·起伏 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [unda](https://en.wiktionary.org/wiki/unda)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [unda](https://en.wiktionary.org/wiki/unda)
> Uncertain. Possibly from a collective of Proto-Indo-European *udn-om n (“body of water”) (compare Latvian ūdens (“water”)) reanalysed as a feminine singular and with metathesis of *-dn- to *-nd-, from *wódr̥, *udn- (“water”), attested in Italic as Umbrian 𐌖𐌕𐌖𐌓 (utur, “water”).[1]
>
> The resemblance to Proto-Germanic *unþī (“wave”) appears to be coincidental, with at most minor semantic confluence.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 186. `sparg` · order 160 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `spargo` · coreImage 撒播·飞溅 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [spargo](https://en.wiktionary.org/wiki/spargo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [spargo](https://en.wiktionary.org/wiki/spargo)
> Disputed. Often derived from the zero-grade of Proto-Indo-European *sperh₂g- and connected with Ancient Greek σφαραγέομαι (spharagéomai, “to hiss, crackle”), Sanskrit स्फूर्जति (sphūrjati, “to roar, thunder”), Old Norse spraka (“to crackle”), and Lithuanian spὶrgti (“to hiss”), from which Proto-Indo-European *spregʰ- has been reconstructed. However, De Vaan doubts this etymology, arguing that the semantics are unconvincing and that, phonologically, *CrHC should yield *CrāC in Latin. Instead, Schrijver and De Vaan suggests that the term may derive from a g-extension to the root *sper- (“to scatter, strew”), whence also perhaps Ancient Greek σπείρω (speírō).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 187. `volv` · order 161 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `volvo / volutus` · coreImage 滚动·旋绕 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [volvo](https://en.wiktionary.org/wiki/volvo) · [volutus](https://en.wiktionary.org/wiki/volutus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [volvo](https://en.wiktionary.org/wiki/volvo)
> From Proto-Italic *wolwō, from earlier *welwō, from Proto-Indo-European *welH- (“to turn, wind, round”).[1]
>
> Cognate with Ancient Greek ἐλύω (elúō, “to roll around”), εἰλύω (eilúō, “to enfold”), εἴλω (eílō, “to roll up, pack close”), ἑλίσσω (helíssō, “to turn round, to roll”), ἕλιξ (hélix), Albanian valle (“circle dance”), Old Armenian գելում (gelum), Old English wielwan, wealwian (“to roll”). Compare Latin vulgus. More at wallow.
- **Latin · Etymology** · 来自 [volutus](https://en.wiktionary.org/wiki/volutus)
> Perfect passive participle of volvō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 188. `hed` · order 162 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἕδος / ἕδρα / ἕζομαι` · coreImage 坐席·安坐 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [ἕδος](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CE%BF%CF%82) · [ἕδρα](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CF%81%CE%B1) · [ἕζομαι](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B6%CE%BF%CE%BC%CE%B1%CE%B9)
- **既有疑问** 待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源
- **Ancient Greek · Etymology** · 来自 [ἕδος](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CE%BF%CF%82)
> From Proto-Hellenic *hédos, from Proto-Indo-European *sédos, from *sed- (“to sit”). Cognate with Sanskrit सदस् (sadas).[1]
- **Ancient Greek · Etymology** · 来自 [ἕδρα](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B4%CF%81%CE%B1)
> From Proto-Hellenic *hédrā, from Proto-Indo-European *sedreh₂, from *sed- (“to sit”) (whence ἕζομαι (hézomai, “I sit”) and many others).[1]
- **Ancient Greek · Etymology** · 来自 [ἕζομαι](https://en.wiktionary.org/wiki/%E1%BC%95%CE%B6%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *hed͏̌d͏̌omai, from Proto-Indo-European *séd-ye-, from *sed-. Compare ῐ̔́ζω (hĭ́zō, “set”). Cognate with Old English sittan (English sit), Old Norse sitja and Old High German sizzen.
- **同形互指** hed(ἥδομαι 甘甜·惬意) —— 见 hed-sweet
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 189. `hed-sweet` · order 162 · 知识·思维 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης, σϝηδύς` · coreImage 甘甜·惬意 · family `knowledge-thought`
- **抓取** 已取到主语言词源 · 来源 [ἥδομαι](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B4%CE%BF%CE%BC%CE%B1%CE%B9) · [ἡδύς](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8D%CF%82) · [ἡδόμενον](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8C%CE%BC%CE%B5%CE%BD%CE%BF%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ἡδόμενος；Ancient Greek 部分为屈折形，词源指向 ἥδομαι
- **既有疑问** 待 B 核验：与 hed-sit 异源
- **Ancient Greek · Etymology** · 来自 [ἥδομαι](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%B4%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *hwā́domai, from Proto-Indo-European *sweh₂d- (“sweet”).
- **Ancient Greek · Etymology** · 来自 [ἡδύς](https://en.wiktionary.org/wiki/%E1%BC%A1%CE%B4%CF%8D%CF%82)
> Masculine from Proto-Hellenic *hwādús, from Proto-Indo-European *swéh₂dus.
>
> Feminine from Proto-Hellenic *hwādéyya, from Proto-Indo-European *sweh₂déwih₂: see -ια (-ia).
>
> Both forms are regardless from *sweh₂d- (“to be sweet”). Cognates include Sanskrit स्वा॒दु (svādú), Latin suāvis, Old English swēte (English sweet), and Albanian shije.[1]
- **同形互指** hed(ἕδος 坐席·安坐) —— 见 hed
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 190. `lev` · order 163 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `levare / levis` · coreImage 举起·减轻 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [levare](https://en.wiktionary.org/wiki/levare) · [levis](https://en.wiktionary.org/wiki/levis)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [levare](https://en.wiktionary.org/wiki/levare)
> Inflection of levō (“raise, lift up”).
- **Latin · Etymology 2** · 来自 [levare](https://en.wiktionary.org/wiki/levare)
> Inflection of lēvō (“smooth, polish”).
- **Latin · Etymology 1** · 来自 [levis](https://en.wiktionary.org/wiki/levis)
> From Proto-Italic *leɣʷis, from Proto-Indo-European *h₁léngʰus, from *h₁lengʷʰ- (“lightweight”). The original PIE u-stem adjective was remade into a Latin i-stem, perhaps due to contamination from brevis (“short”),[1] though De Vaan suggests that such a development is typical for Latin regardless.[2] Influence from brevis may also explain the lack of a nasal in the Latin term,[1] though De Vaan provides a nasalless reconstruction of the PIE form itself.[2]
>
> Cognates include Sanskrit लघु (laghú), Ancient Greek ἐλᾰφρός (elăphrós), ἐλᾰχῠ́ς (elăkhŭ́s) and Old English lēoht (English light).
- **Latin · Etymology 2** · 来自 [levis](https://en.wiktionary.org/wiki/levis)
> Uncertain. Possibly from Proto-Italic *lēiwis, from Proto-Indo-European *leh₁y-u- (“smooth”) and cognate to Ancient Greek λεῖος (leîos, “smooth, plain, level, hairless, soft”), Ancient Greek λίς (lís, “smooth”).[1] Or from Proto-Indo-European *h₂leyH- (“to smear”) and cognate to Latin līmus (“mud, slime, muck”), English slime, Ancient Greek λίμνη (límnē, “marsh”).
>
> Likely related to Latin oblīvīscor (“forget”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 191. `sorb` · order 164 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sorbeo` · coreImage 吸入·啜饮 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [sorbeo](https://en.wiktionary.org/wiki/sorbeo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [sorbeo](https://en.wiktionary.org/wiki/sorbeo)
> Etymology tree
>
> Proto-Indo-European *srebʰ-
>
> Proto-Indo-European *-yeti
> Proto-Indo-European *-éyeti
>
> Proto-Indo-European *srobʰéyeti
> Proto-Italic *sorβeō
> Latin sorbeo
>
> From Proto-Italic *sorβeō, from earlier *sorβejō, from Proto-Indo-European *srobʰéyeti, iterative verb from *srebʰ- (“to sip”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 192. `scand` · order 165 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `scando` · coreImage 攀登·登爬 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [scando](https://en.wiktionary.org/wiki/scando)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [scando](https://en.wiktionary.org/wiki/scando)
> From Proto-Indo-European *skend- (“to jump up, ascend”), via Proto-Italic *skandō, either from:
>
> earlier *skendō, with regular development of *e to *a after velars, from Proto-Indo-European *skénd-e-ti;[1]
>
> earlier *skn̥dō, with regular development of *skn̥d- > *skand- in a preconsonantal position, secondary thematic present to aorist *skénd-t ~ *skn̥d-ént;[2]
>
> or Proto-Indo-European *skₔnd-é-ti with schwa secundum, secondary thematic present to aorist *skénd-t ~ *skₔnd-ént.[3]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 193. `sed` · order 166 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sedeo / sessus` · coreImage 坐·安坐 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [sedeo](https://en.wiktionary.org/wiki/sedeo) · [sessus](https://en.wiktionary.org/wiki/sessus)
- **既有疑问** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **Latin · Etymology** · 来自 [sedeo](https://en.wiktionary.org/wiki/sedeo)
> From Proto-Italic *sedēō, from earlier *sedējō, from Proto-Indo-European *sed-éh₁-ye-ti (*eh₁-stative), from *sed-, the same root as sīdō (“to settle, sink down”).[1]
>
> Cognates include Sanskrit सीद॑ति (sī́dati), Old Church Slavonic сѣдѣти (sěděti), Old English sittan (English sit).
>
> The perfect sēdī was originally the perfect of the related third-conjugation verb sīdō; this can be seen in how prefixed derivatives of sīdō use sēdī to form their perfects. The same fact is also demonstrated by Umbrian cognates, which feature 𐌔𐌉𐌔𐌕𐌖 (sistu, 3sg. imp.) (from present stem *sizd-) alongside future perfect sesust (from perfect stem *sezd-).
- **Latin · Etymology** · 来自 [sessus](https://en.wiktionary.org/wiki/sessus)
> From sedeō (“to sit”) +‎ -tus (“action noun suffix”). Only once attested in Apuleius, but continued by most Romance varieties.
- **同形互指** sed(sedo 安定·镇静) —— 见 sed-calm
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 194. `sed-calm` · order 166 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sedo / sedatus` · coreImage 安定·镇静 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [sedo](https://en.wiktionary.org/wiki/sedo) · [sedatus](https://en.wiktionary.org/wiki/sedatus)
- **既有疑问** 待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并
- **Latin · Etymology 1** · 来自 [sedo](https://en.wiktionary.org/wiki/sedo)
> Derived from sedeō, from Proto-Italic *sedēō, from Proto-Indo-European *sed-.
- **Latin · Etymology 2** · 来自 [sedo](https://en.wiktionary.org/wiki/sedo)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [sedatus](https://en.wiktionary.org/wiki/sedatus)
> Perfect passive participle of sēdō.
- **同形互指** sed(sedeo 坐·安坐) —— 见 sed
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 195. `stell` · order 167 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `στέλλω / στάλσις / στολή` · coreImage 派遣·整备 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [στέλλω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AD%CE%BB%CE%BB%CF%89) · [στολή](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%BF%CE%BB%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [στέλλω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AD%CE%BB%CE%BB%CF%89)
> From Proto-Hellenic *stél͏̌l͏̌ō, from Proto-Indo-European *stel- (“to set”). Others have argued for a derivation from a supposed Proto-Indo-European *skʷel- (“to equip”), based on Aeolic forms like σπόλα (spóla) and εὔσπολος (eúspolos), but this is suspect. Beekes instead connects the Aeolic forms to Proto-Indo-European *spel- (“to split”), for which see σπολάς (spolás, “leather garment, jerkin”) for more.[1]
- **Ancient Greek · Etymology** · 来自 [στολή](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%BF%CE%BB%CE%AE)
> From στέλλω (stéllō, “to clothe”) +‎ -η (-ē). Compare deverbal English dress.[1]
- **同形互指** stell(stella 星辰·星光) —— 见 stell-star
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 196. `stell-star` · order 167 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `stella` · coreImage 星辰·星光 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [stella](https://en.wiktionary.org/wiki/stella)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [stella](https://en.wiktionary.org/wiki/stella)
> From Proto-Italic *stērlā, diminutive of Proto-Indo-European *h₂stḗr.
- **同形互指** stell(στέλλω 派遣·整备) —— 见 stell
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 197. `ten` · order 168 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `teneo / tentus` · coreImage 握住·守住 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [teneo](https://en.wiktionary.org/wiki/teneo) · [tentus](https://en.wiktionary.org/wiki/tentus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [teneo](https://en.wiktionary.org/wiki/teneo)
> From Proto-Italic *tenēō, stative from Proto-Indo-European *ten- (“to stretch, draw”).[1] See also Ancient Greek τείνω (teínō), Persian تنیدن (tanidan, “to weave”), Sanskrit तनोति (tanóti) and Old English þennan.
- **Latin · Etymology 1** · 来自 [tentus](https://en.wiktionary.org/wiki/tentus)
> Perfect passive participle of tendō.
- **Latin · Etymology 2** · 来自 [tentus](https://en.wiktionary.org/wiki/tentus)
> Perfect passive participle of teneō.
- **同形互指** ten(τείνω 拉伸·绷长) —— 见 ten-stretch
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 198. `ten-stretch` · order 168 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τείνω / τόνος / τονικός` · coreImage 拉伸·绷长 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [τείνω](https://en.wiktionary.org/wiki/%CF%84%CE%B5%CE%AF%CE%BD%CF%89) · [τόνος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BD%CE%BF%CF%82) · [τονικός](https://en.wiktionary.org/wiki/%CF%84%CE%BF%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源
- **Ancient Greek · Etymology** · 来自 [τείνω](https://en.wiktionary.org/wiki/%CF%84%CE%B5%CE%AF%CE%BD%CF%89)
> From Proto-Hellenic *téňňō, from Proto-Indo-European *tén-ye-ti, the innovative ye-present of *ten- (“stretch”) (The present tense system includes a *y progressive aspect marker).[1] Cognates include Sanskrit तनोति (tanóti, “to extend, spread”), Latin tendō, and Old English þennan.
- **Ancient Greek · Etymology** · 来自 [τόνος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CE%BD%CE%BF%CF%82)
> From Proto-Hellenic *tónos, from Proto-Indo-European *tón-os, from *ten- (“stretch”).[1]
- **Ancient Greek · Etymology** · 来自 [τονικός](https://en.wiktionary.org/wiki/%CF%84%CE%BF%CE%BD%CE%B9%CE%BA%CF%8C%CF%82)
> From τόνος (tónos) +‎ -ικός (-ikós).
- **同形互指** ten(teneo 握住·守住) —— 见 ten
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 199. `mod` · order 169 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `modus` · coreImage 尺度·分寸 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [modus](https://en.wiktionary.org/wiki/modus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [modus](https://en.wiktionary.org/wiki/modus)
> Etymology tree
>
> Proto-Indo-European *med-
>
> Proto-Indo-European *-os
>
> Proto-Indo-European *médos
> Proto-Italic *medos
> Latin modus
>
> From Proto-Italic *modos, from Proto-Indo-European *mod-ós (“measure”), from *med- (“to measure”);[1] compare especially Ancient Greek μήδεᾰ (mḗdeă, “counsels, plans”), Old Armenian միտ (mit, “thought”).[2] But note as the oblique cases would be expected as *moder- (e.g. gen.: moderis), thus moderor, modestus etc. Contrast mōs for the senses of manner and way.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 200. `plic` · order 170 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `plico / plicatus` · coreImage 折叠·层叠 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [plico](https://en.wiktionary.org/wiki/plico) · [plicatus](https://en.wiktionary.org/wiki/plicatus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [plico](https://en.wiktionary.org/wiki/plico)
> According to De Vaan, likely a back-formation from compound verbs formed from the stem *-plek-ā-, which themselves were likely formed from compound adjectives. Ultimately from the root Proto-Indo-European *pleḱ- (“to plait, to weave”) (with i from its compounds, which had much use), itself an extension of Proto-Indo-European *pel- (“to wrap”). Cognate with plectō.[1]
- **Latin · Etymology** · 来自 [plicatus](https://en.wiktionary.org/wiki/plicatus)
> Perfect passive participle of plicō (“to fold”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 201. `pati` · order 171 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `patior / passus` · coreImage 受苦·隐忍 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [patior](https://en.wiktionary.org/wiki/patior) · [passus](https://en.wiktionary.org/wiki/passus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [patior](https://en.wiktionary.org/wiki/patior)
> Etymology tree
>
> Proto-Indo-European *peh₁-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *ph₁tós
> Proto-Italic *patosder.?
>
> Proto-Indo-European *pet-der.?
>
> Latin patior
>
> Apparently denominative from Proto-Italic *patos, from Proto-Indo-European *ph₁-tós, participle of *peh₁- (“to hurt”), though this morphology would be highly irregular.[1] Cognate with paene, paeniteō, pēnūria, Ancient Greek πῆμα (pêma), πηρός (pērós), Old English feond (“devil, enemy”) (English fiend), Gothic 𐍆𐌰𐌹𐌰𐌽 (faian, “to blame”), Proto-Slavic *patiti (“to suffer, to fare misfortune”).
>
> An alternative theory derives the word from Proto-Indo-European *pet- (“to fly, fall”), with semantic shift "to befall" > "to experience" > "to suffer".[1]
- **Latin · Etymology 1** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Perfect passive participle of pandō (“to spread out to dry”).
- **Latin · Etymology 2** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Etymology tree
>
> Proto-Indo-European *peth₂-der.
> Proto-Italic *passus
> Latin passus
>
> From Proto-Italic *passus, from Proto-Indo-European *peth₂- (“to spread”). Equivalent to pandō +‎ -tus. Cognate with English fathom.
>
> Compare typologically Russian шаг (šag) (akin to сяга́ть (sjagátʹ), сажень (saženʹ)).
- **Latin · Etymology 3** · 来自 [passus](https://en.wiktionary.org/wiki/passus)
> Perfect passive participle of patior.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 202. `ly` · order 172 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `λύω / λυτός / λυτικός` · coreImage 溶解·松解 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [λύω](https://en.wiktionary.org/wiki/%CE%BB%CF%8D%CF%89) · [λυτός](https://en.wiktionary.org/wiki/%CE%BB%CF%85%CF%84%CF%8C%CF%82) · [λυτικός](https://en.wiktionary.org/wiki/%CE%BB%CF%85%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [λύω](https://en.wiktionary.org/wiki/%CE%BB%CF%8D%CF%89)
> From Proto-Indo-European *lewh₁- (“to cut off, separate, free”) (which Beekes reconstructs as *lh₁u-). Cognates include Latin luō (“expiate, pay”), Sanskrit लुनाति (lunā́ti, “to sever, cut forth, destroy, annihilate”), English loose, and possibly Old Armenian լուծանեմ (lucanem) and Albanian lirë.[1]
>
> According to Beekes, the stem vowel was originally short (λῠ-), lengthened only later in Attic and sometimes in Homer (λῡ-) due to the influence of a laryngeal. The upsilon remains short (ῠ) before temporal endings beginning with ⟨κ, θ, μ⟩ and all derivatives, but the prosody of compounds remains that of λῡ́ω (lū́ō).
>
> Derivatives, from the stems λῠσ- (lŭs-), λῠσῐ- (lŭsĭ-) (compounds with λῡσῐ- (lūsĭ-)), λῠτ- (lŭt-).
>
> Unrelated to κωλῡ́ω (kōlū́ō, “prevent”), ὄλλῡμῐ (óllūmĭ, “destroy, lose”) or λύσσᾰ (lússă, “rage”).
- **Ancient Greek · Etymology** · 来自 [λυτός](https://en.wiktionary.org/wiki/%CE%BB%CF%85%CF%84%CF%8C%CF%82)
> From λῡ́ω (lū́ō, “loosen”) +‎ -τός (-tós, “a suffix that creates verbal adjectives of possibility, either active or passive”).
- **Ancient Greek · Etymology** · 来自 [λυτικός](https://en.wiktionary.org/wiki/%CE%BB%CF%85%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> λύω (lúō, “loosen”) +‎ -τῐκός (-tĭkós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 203. `trep` · order 173 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τρέπω / τρέψις / τροπικός` · coreImage 转向·扭转 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [τρέπω](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%AD%CF%80%CF%89) · [τροπικός](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%BF%CF%80%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τρέπω](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%AD%CF%80%CF%89)
> From Proto-Indo-European *trep- (“to turn”); cognate with Latin trepit (“turns”, verb), Sanskrit त्रपते (trápate, “feels ashamed, becomes timid or perplexed”), and Hittite 𒋼𒊑𒅁𒍣 (te-ri-ip-zi /⁠teripzi⁠/, “to plough”). Ancient Greek τραπέω (trapéō, “to tread (out), press (grapes)”) and Latin torqueō (“to twist, wind”) are, according to Beekes, unrelated.[1]
- **Ancient Greek · Etymology** · 来自 [τροπικός](https://en.wiktionary.org/wiki/%CF%84%CF%81%CE%BF%CF%80%CE%B9%CE%BA%CF%8C%CF%82)
> From τροπή (tropḗ, “a turn, turning, solstice, trope”) +‎ -ῐκός (-ĭkós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 204. `min` · order 174 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `minor / minus` · coreImage 减少·缩小 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [minor](https://en.wiktionary.org/wiki/minor) · [minus](https://en.wiktionary.org/wiki/minus)
- **既有疑问** 待 B 核验：与 min-jut(mīnēre) 异源
- **Latin · Etymology 1** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *mey-
>
> Proto-Indo-European *-néwti
>
> Proto-Indo-European *minéwti
> Proto-Italic *minuō?
>
> Proto-Indo-European *-yōs
> Proto-Italic *-(j)ōs?
>
> Proto-Italic *minōs
> Latin minor
>
> Inherited from Proto-Italic *minōs (“less”), from Proto-Indo-European *mey- (“small, little”). Related to minuō (“to make smaller, to lessen; to grow less”), nimis (“too much”).[1]
- **Latin · Etymology 2** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *men-
> Proto-Italic *menā
> Proto-Italic *(eks)menāder.
> Latin minae
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin minor
>
> From minae (“threats; menaces”) + -ō (verbal suffix). Doublet of minō.[1]
- **Latin · Etymology 1** · 来自 [minus](https://en.wiktionary.org/wiki/minus)
> From Proto-Italic *minos, neuter of *minōs. Related to minor.
- **Latin · Etymology 2** · 来自 [minus](https://en.wiktionary.org/wiki/minus)
> (This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium. Particularly: “Looks equivalent to Etymology 1.”)
- **同形互指** min(mineo 突出·耸立) —— 见 min-jut
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 205. `min-jut` · order 174 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `mineo` · coreImage 突出·耸立 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [mino](https://en.wiktionary.org/wiki/mino) · [minor](https://en.wiktionary.org/wiki/minor) · [minere](https://en.wiktionary.org/wiki/minere)
- **机器说明** Latin 部分为屈折形，词源指向 minō / minor
- **既有疑问** 待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源
- **Latin · Etymology 1** · 来自 [mino](https://en.wiktionary.org/wiki/mino)
> Etymology tree
>
> Proto-Indo-European *men-
> Proto-Italic *menā
> Proto-Italic *(eks)menāder.
> Latin minae
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin minor
> Latin minō
>
> Collateral form of minor (“to threaten; to goad”). Attested in verb sense 1 in the works of 2nd-century Numidian Latin-language writer, rhetorician and philosopher Apuleius; verb sense 2 is found in numerous later works.[1]
- **Latin · Etymology 2** · 来自 [mino](https://en.wiktionary.org/wiki/mino)
> Etymology tree
>
> Proto-Indo-European *(s)mēy(H)-
> Proto-Indo-European *mēy(H)nis
> Proto-Celtic *meinis
> Gaulish *mēnābor.
> Latin mīna
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin mīnō
>
> From mīna f (“ore; mine”) +‎ -ō (denominative verb suffix), from Gaulish *mēnā (“ore; mine”).
- **Latin · Etymology 1** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *mey-
>
> Proto-Indo-European *-néwti
>
> Proto-Indo-European *minéwti
> Proto-Italic *minuō?
>
> Proto-Indo-European *-yōs
> Proto-Italic *-(j)ōs?
>
> Proto-Italic *minōs
> Latin minor
>
> Inherited from Proto-Italic *minōs (“less”), from Proto-Indo-European *mey- (“small, little”). Related to minuō (“to make smaller, to lessen; to grow less”), nimis (“too much”).[1]
- **Latin · Etymology 2** · 来自 [minor](https://en.wiktionary.org/wiki/minor)
> Etymology tree
>
> Proto-Indo-European *men-
> Proto-Italic *menā
> Proto-Italic *(eks)menāder.
> Latin minae
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin minor
>
> From minae (“threats; menaces”) + -ō (verbal suffix). Doublet of minō.[1]
- **同形互指** min(minor 减少·缩小) —— 见 min
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 206. `dur` · order 175 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `durus / durare` · coreImage 坚硬·持久 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [durus](https://en.wiktionary.org/wiki/durus) · [duro](https://en.wiktionary.org/wiki/duro) · [durare](https://en.wiktionary.org/wiki/durare)
- **机器说明** Latin 部分为屈折形，词源指向 dūrō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [durus](https://en.wiktionary.org/wiki/durus)
> Etymology tree
>
> Proto-Indo-European *dweh₂-
>
> Proto-Indo-European *-rós
>
> Proto-Indo-European *duh₂rós
> Proto-Italic *dūros
> Latin dūrus
>
> Inherited from Proto-Italic *dūros, from Proto-Indo-European *duh₂rós (“long”), from *dweh₂- + *-rós. Cognate with Ancient Greek δηρός (dērós, “long”), Sanskrit दू॒र (dūrá, “distant; far; long”), though there are semantic problems if the change “long” > “enduring” (see dūrō) is not accepted.[1]
>
> Alternatively, from Proto-Indo-European *deru-, *drew- (“hard; fast”). Cognate with Lithuanian drū́tas (“firm; strong”), Old English trum (“strong; firm”). (Can this(+) etymology be sourced?)
- **Latin · Etymology 1** · 来自 [duro](https://en.wiktionary.org/wiki/duro)
> Etymology tree
>
> Proto-Indo-European *dweh₂-
>
> Proto-Indo-European *-rós
>
> Proto-Indo-European *duh₂rós
> Proto-Italic *dūros
> Latin dūrus
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin dūrō
>
> From dūrus (“hard”) + -ō (denominative).
- **Latin · Etymology 2** · 来自 [duro](https://en.wiktionary.org/wiki/duro)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 207. `misc` · order 176 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `misceo / mixtus` · coreImage 混合·掺杂 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [misceo](https://en.wiktionary.org/wiki/misceo) · [mixtus](https://en.wiktionary.org/wiki/mixtus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [misceo](https://en.wiktionary.org/wiki/misceo)
> From Proto-Italic *mi(k)skō (“to mix”), from Proto-Indo-European *miḱ-sḱé-, inchoative present of *meyǵ-, *meyḱ- (“to mix”). The second conjugation of this verb is unexplained. It is possible that the original third-conjugation form of the verb is continued by Praenestine misc. The u-perfect of this verb is also unusual; it may have replaced an earlier form *misxī.
>
> Cognate with Old High German miskian, miskan (“to mix”) (German mischen), Welsh mysgu (“to mix”), Ancient Greek μῐ́σγω (mĭ́sgō, “to mix”), Old Church Slavonic мѣсити (měsiti, “to mix”), Lithuanian mišti and maišyti (“to mix”), Sanskrit मिश्र (miśra, “mixed”), Persian آمیختن (âmixtan, “mix”); Old English māsc (“mixture, mash”). More at mash.
- **Latin · Etymology** · 来自 [mixtus](https://en.wiktionary.org/wiki/mixtus)
> From Proto-Italic *mikstos. Perfect passive participle of misceō (“mix”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 208. `lu` · order 177 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `luere / diluere / fluere` · coreImage 洗涤·冲刷 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [luo](https://en.wiktionary.org/wiki/luo) · [diluo](https://en.wiktionary.org/wiki/diluo) · [fluo](https://en.wiktionary.org/wiki/fluo) · [luere](https://en.wiktionary.org/wiki/luere)
- **机器说明** Latin 部分为屈折形，词源指向 luō；Latin 部分为屈折形，词源指向 dīluō；Latin 部分为屈折形，词源指向 fluō
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [luo](https://en.wiktionary.org/wiki/luo)
> Back-formed from compounds (e.g. abluō), hence doublet of the original lavō.[1]
- **Latin · Etymology 2** · 来自 [luo](https://en.wiktionary.org/wiki/luo)
> Etymology tree
>
> Proto-Indo-European *lewh₁-
>
> Proto-Indo-European *-éti
>
> Proto-Indo-European *luh₁éti
> Proto-Italic [Term?]
> Latin luō
>
> From Proto-Indo-European *luh₁-é-ti, from the root *lewh₁- (“to cut off”). Cognate with Ancient Greek λύω (lúō) and English loose.[1][2]
- **Latin · Etymology** · 来自 [diluo](https://en.wiktionary.org/wiki/diluo)
> Etymology tree
>
> Proto-Indo-European *dwóh₁
>
> Proto-Indo-European *-s
>
> ▲
>
> Proto-Indo-European *trísinflu.
>
> Proto-Indo-European *d(w)is-
> Proto-Italic *d(w)is-
> Latin dis-
>
> Proto-Indo-European *lewh₃-der.
> Proto-Italic *lowō
> Latin lavō
>
> Latin dīluō
>
> From dis- + lavō (“to wash”).
- **Latin · Etymology** · 来自 [fluo](https://en.wiktionary.org/wiki/fluo)
> Etymology tree
>
> Proto-Indo-European *bʰel-?
> Proto-Indo-European *bʰlewH-
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *bʰluHyéti?
> Proto-Italic [Term?]
> Latin fluō
>
> Ultimately from Proto-Indo-European *bʰlewH- (“to overflow”), possibly an extension of *bʰleh₁- (“to swell, blow”). The Latin form may have developed from earlier *flowō via vowel reduction (which was regular only in non-initial syllables, but may have been introduced to the simple verb by analogy with its compounds) from Proto-Indo-European *bʰleuH-(e/o).[1] Alternatively, it may go back to Proto-Italic *flūō, from earlier *flūjō, from Proto-Indo-European *bʰluH-yé-ti.[2] Cognate with Ancient Greek φλέω (phléō, “to abound”), φλύω (phlúō, “to boil over”). Unrelated to English flow, despite phonological and semantic similarity.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 209. `vari` · order 178 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `vario` · coreImage 变化·多样 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [vario](https://en.wiktionary.org/wiki/vario)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [vario](https://en.wiktionary.org/wiki/vario)
> Etymology tree
>
> Proto-Indo-European *h₁weh₂-der.
> Proto-Indo-European *h₁wh₂-s-?
>
> Proto-Italic *-jos
>
> Proto-Italic *wasios?
> Latin varius
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin variō
>
> From varius (“diverse, various, variegated”) + -ō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 210. `tum` · order 179 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `tumeo` · coreImage 肿胀·隆起 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [tumeo](https://en.wiktionary.org/wiki/tumeo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [tumeo](https://en.wiktionary.org/wiki/tumeo)
> From Proto-Italic *tumēō, from Proto-Indo-European *tum-éh₁- (“to be swelling”), stative verb of *tum- (“to swell”).[1]
>
> Cognates include Latin tūber, Sanskrit तुम्र (túmra, “big, strong”) and तूतुम (tūtumá, “strong, effective”), Lithuanian tumė́ti (“to become thick”), Ancient Greek τύμβος (túmbos, “swell”).
>
> ((figurative) to be excited or violent): Compare typologically Russian возбуха́ть (vozbuxátʹ).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 211. `ter` · order 180 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `tero / tritus` · coreImage 磨·损耗 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [tero](https://en.wiktionary.org/wiki/tero) · [tritus](https://en.wiktionary.org/wiki/tritus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [tero](https://en.wiktionary.org/wiki/tero)
> Etymology tree
>
> Proto-Indo-European *terh₁-
>
> Proto-Indo-European *-ti
>
> Proto-Indo-European *térh₁ti
> Latin terō
>
> From Proto-Indo-European *terh₁- (“to rub, rub by twisting, twist, turn”).
>
> See also Scots thraw (“to twist, turn, throw”), Dutch draaien (“to turn”), Low German draien, dreien (“to turn (in a lathe)”), German drehen (“to turn”), Danish dreje (“to turn”), Swedish dreja (“to turn”), Albanian dredh (“to turn, twist, tremble”), Russian тереть (teretʹ, “to rub”).
- **Latin · Etymology** · 来自 [tritus](https://en.wiktionary.org/wiki/tritus)
> Perfect passive participle of terō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 212. `oxy` · order 181 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὀξύς` · coreImage 尖锐·敏锐 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [ὀξύς](https://en.wiktionary.org/wiki/%E1%BD%80%CE%BE%CF%8D%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὀξύς](https://en.wiktionary.org/wiki/%E1%BD%80%CE%BE%CF%8D%CF%82)
> Traditionally derived as a u-stem o-grade adjective of Proto-Indo-European *h₂eḱ- (“sharp”) and compared with ὄκρῐς (ókrĭs, “point, prominence”); however, such a stem and ablaut combination is rather strange. An alternative theory by Narten reconstructs the word's root as Proto-Indo-European *h₃ks-, comparing Sanskrit अक्ष्णोति (akṣṇoti, “to mark the ear”), but this is doubtful.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 213. `scler` · order 182 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σκέλλω / σκληρός / σκληρότης` · coreImage 硬化·僵硬 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [σκέλλω](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%AD%CE%BB%CE%BB%CF%89) · [σκληρός](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BB%CE%B7%CF%81%CF%8C%CF%82) · [σκληρότης](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BB%CE%B7%CF%81%CF%8C%CF%84%CE%B7%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [σκέλλω](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%AD%CE%BB%CE%BB%CF%89)
> Etymology tree
>
> Proto-Indo-European *(s)kelh₁-
>
> Proto-Indo-European *-yeti
>
> Proto-Indo-European *skélh₁yeti
> Ancient Greek σκέλλω
>
> From Proto-Indo-European *(s)kelh₁- (“to parch, wither”), related to English shallow, German schal (“faint, vapid”).[1]
- **Ancient Greek · Etymology** · 来自 [σκληρός](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BB%CE%B7%CF%81%CF%8C%CF%82)
> From Proto-Indo-European *(s)kelh₁- (“to parch, wither”) + -ρός (-rós). See also σκέλλω (skéllō, “to dry up, parch”).[1]
- **Ancient Greek · Etymology** · 来自 [σκληρότης](https://en.wiktionary.org/wiki/%CF%83%CE%BA%CE%BB%CE%B7%CF%81%CF%8C%CF%84%CE%B7%CF%82)
> From σκληρός (sklērós, “hard”) +‎ -της (-tēs).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 214. `turb` · order 183 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `turba` · coreImage 搅乱·浑浊 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [turba](https://en.wiktionary.org/wiki/turba)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [turba](https://en.wiktionary.org/wiki/turba)
> Probably from Ancient Greek τύρβη (túrbē, “tumult, disorder, turmoil”),[1] from Proto-Indo-European *(s)twerH- (“to rotate, swirl, twirl, move around”); related to English storm. However, compare the synonym turma.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 215. `curv` · order 184 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `curvus / curvare` · coreImage 弯曲·弧形 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [curvus](https://en.wiktionary.org/wiki/curvus) · [curvo](https://en.wiktionary.org/wiki/curvo) · [curvare](https://en.wiktionary.org/wiki/curvare)
- **机器说明** Latin 部分为屈折形，词源指向 curvō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [curvus](https://en.wiktionary.org/wiki/curvus)
> Etymology tree
>
> Proto-Indo-European *(s)ker-
>
> Proto-Indo-European *-wós
>
> Proto-Indo-European *(s)kr̥wós
> Proto-Italic *korwos
> Latin curvus
>
> From Proto-Italic *korwos, traditionally derived from Proto-Indo-European *(s)kr̥-wós, from *(s)ker- (“to bend, curve, turn”) +‎ *-wós (whence Latin -vus), and compared with English shrink, as well as Latin carcer and cancer. De Vaan is skeptical of the existence of *(s)ker-, however, and adduces only Proto-Celtic *kurros (“pointed, hooked”) and Ancient Greek κῠρτός (kŭrtós, “bulging, curved”) as cognates.[1]
- **Latin · Etymology 1** · 来自 [curvo](https://en.wiktionary.org/wiki/curvo)
> Etymology tree
>
> Proto-Indo-European *(s)ker-
>
> Proto-Indo-European *-wós
>
> Proto-Indo-European *(s)kr̥wós
> Proto-Italic *korwos
> Latin curvus
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin curvō
>
> From curvus + -ō.
- **Latin · Etymology 2** · 来自 [curvo](https://en.wiktionary.org/wiki/curvo)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 216. `frag` · order 185 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `frango / frāctus` · coreImage 断裂·碎片 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [frango](https://en.wiktionary.org/wiki/frango) · [fractus](https://en.wiktionary.org/wiki/fractus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [frango](https://en.wiktionary.org/wiki/frango)
> Ultimately from Proto-Indo-European *bʰreg- (“to break”) with the nasal infix *-n-. De Vaan reconstructs Proto-Italic *frangō and Proto-Indo-European *bʰrn̥ǵ-,[1] but since descendants of this formation are not found in Celtic or Germanic, Schrijver argues it could be a Latin innovation and suggests the original vocalism can't be established.[2]
- **Latin · Etymology** · 来自 [fractus](https://en.wiktionary.org/wiki/fractus)
> Perfect passive participle of frangō (“break, fragment”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 217. `mis` · order 186 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μισέω / μῖσος` · coreImage 憎恨·嫌恶 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [μισέω](https://en.wiktionary.org/wiki/%CE%BC%CE%B9%CF%83%CE%AD%CF%89) · [μῖσος](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%96%CF%83%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μισέω](https://en.wiktionary.org/wiki/%CE%BC%CE%B9%CF%83%CE%AD%CF%89)
> From μῖσος (mîsos, “hatred”) +‎ -έω (-éō, denominative verbal suffix).
- **Ancient Greek · Etymology** · 来自 [μῖσος](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%96%CF%83%CE%BF%CF%82)
> Traditionally derived from a Proto-Indo-European *mewHdʰ- (“to complain, be emotional about”), and compared with Latin maereō (“to mourn”). (Can this(+) etymology be sourced?) However, Beekes argues in favor of a Pre-Greek origin, based on the suffix -σος (-sos).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 218. `stingu` · order 187 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `stinguo` · coreImage 熄灭·区隔 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [stinguo](https://en.wiktionary.org/wiki/stinguo)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [stinguo](https://en.wiktionary.org/wiki/stinguo)
> From Proto-Indo-European *stengʷ- (“to push, thrust”), via Proto-Italic *stengʷō. Related to English stink and possibly to Umbrian 𐌀𐌍𐌔𐌕𐌉𐌍𐌕𐌖 (anstintu).[1] Compare tinguō (“wet, moisten”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 219. `iter` · order 188 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `iterum / itero` · coreImage 重来·反复 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [iterum](https://en.wiktionary.org/wiki/iterum) · [itero](https://en.wiktionary.org/wiki/itero)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [iterum](https://en.wiktionary.org/wiki/iterum)
> From Proto-Italic *iteros, *iterom, from Proto-Indo-European *h₁íteros (“other”), from *éy (whence is). Cognate with Sanskrit इतर (itara).
- **Latin · Etymology 2** · 来自 [iterum](https://en.wiktionary.org/wiki/iterum)
  ```wikitext
  ====Noun====
  {{head|la|noun form}}
  
  # {{infl of|la|iter||gen|p}}
  ```
- **Latin · Etymology** · 来自 [itero](https://en.wiktionary.org/wiki/itero)
> From iterum (“again”), akin to is (“he, that”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 220. `ped` · order 189 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pes / pedis` · coreImage 脚掌踏地 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [pes](https://en.wiktionary.org/wiki/pes) · [pedis](https://en.wiktionary.org/wiki/pedis)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [pes](https://en.wiktionary.org/wiki/pes)
> From Proto-Italic *pets, from Proto-Indo-European *pṓds (compare Sanskrit पद् (pád), Ancient Greek πούς (poús) and Old English fōt, whence English foot).[1]
- **Latin · Etymology 1** · 来自 [pedis](https://en.wiktionary.org/wiki/pedis)
> Uncertain. Cognate to Avestan 𐬞𐬀𐬰𐬛𐬎 (pazdu). According to De Vaan, the term pēdicōsus indicates the existence of an original form *pēdex. De Vaan suggests that the term pedis may derive from the remodeling of *pēdex into an i-stem term.
- **Latin · Etymology 2** · 来自 [pedis](https://en.wiktionary.org/wiki/pedis)
> Inflected form of pēs (“foot”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 221. `haem` · order 190 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `αἷμα` · coreImage 鲜血 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [αἷμα](https://en.wiktionary.org/wiki/%CE%B1%E1%BC%B7%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [αἷμα](https://en.wiktionary.org/wiki/%CE%B1%E1%BC%B7%CE%BC%CE%B1)
> Uncertain and contested, as many competing theories exist. One possibility is from Proto-Indo-European *seh₂y- (traditionally *say-) (“thick or viscous liquid”), related to Proto-West Germanic *saim (whence German Seim (“viscous fluid”)),[1][2][3][4] although some sources reject this as phonologically improbable.[1][2] A different theory relates it to Proto-Indo-European *s(w)okʷós (“plant juice, resin”), which would make it related to ὀπός (opós, “plant juice”).[5] Other suggestions include a relation to Ancient Greek αἰονάω (aionáō, “to moisten”)[2] or to Ancient Greek ἵημι (híēmi, “to throw, to flow”), thereby making it a doublet of ἧμᾰ (hêmă, “projectile”).[6] Finally, a Northwest Semitic borrowing has been posited, related to Aramaic חַיִּים (ḥayyim, “life”), Hebrew חַיִּים (ḥayím, “life”), Phoenician 𐤇𐤉𐤌 (ḥym, “long life”).[7]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 222. `ordin` · order 191 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `ōrdō / ordinis` · coreImage 排列·序列 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [ordo](https://en.wiktionary.org/wiki/ordo) · [ordinis](https://en.wiktionary.org/wiki/ordinis)
- **机器说明** Latin 部分为屈折形，词源指向 ōrdō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [ordo](https://en.wiktionary.org/wiki/ordo)
> Uncertain. Perhaps from Proto-Indo-European *h₂or-d-, itself from *h₂er-, with a *d-extension that is otherwise unattested for this root,[1] and an ablauting nasal suffix (see -ō). An alternative zero-grade stem *ord-n-[1][2] may be attested in the derived word ōrnō. The lengthening of the initial *o- to ō- is a secondary development.[1] Within Latin, related to artus (“joint, limb”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 223. `centr` · order 192 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κεντέω / κέντησις / κέντρον` · coreImage 中心·圆心 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [κεντέω](https://en.wiktionary.org/wiki/%CE%BA%CE%B5%CE%BD%CF%84%CE%AD%CF%89) · [κέντρον](https://en.wiktionary.org/wiki/%CE%BA%CE%AD%CE%BD%CF%84%CF%81%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κεντέω](https://en.wiktionary.org/wiki/%CE%BA%CE%B5%CE%BD%CF%84%CE%AD%CF%89)
> From Proto-Indo-European *ḱent- (“to sting”). Cognate with Old High German handag (“pointed”), Latvian sīts (“hunting spear”);[1] compare also English hent, hunt, and possibly hand, as well as Proto-Germanic *hinþaną (“to reach for, obtain”).
- **Ancient Greek · Etymology** · 来自 [κέντρον](https://en.wiktionary.org/wiki/%CE%BA%CE%AD%CE%BD%CF%84%CF%81%CE%BF%CE%BD)
> From Proto-Hellenic *kéntron, from Proto-Indo-European *ḱéntrom, from *ḱent- (“to prick; point”); direct cognate with Albanian çandër (“forked pole”) and probably Old Armenian սանտր (santr), սանդր (sandr, “comb”).
>
> Equivalent to κεντέω (kentéō, “to sting”) +‎ -τρον (-tron, “tool suffix”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 224. `mer` · order 193 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μείρομαι / μέρος` · coreImage 切分·份额 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [μείρομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B5%CE%AF%CF%81%CE%BF%CE%BC%CE%B1%CE%B9) · [μέρος](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%81%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μείρομαι](https://en.wiktionary.org/wiki/%CE%BC%CE%B5%CE%AF%CF%81%CE%BF%CE%BC%CE%B1%CE%B9)
> From Proto-Hellenic *(h)méřřomai, from Proto-Indo-European *(s)mer- (“to assign, allot”).[1] See also Latin mereō, merx and Hittite 𒈥𒀝𒍣 (mar-ak-zi /⁠markzi⁠/, “to divide”).
- **Ancient Greek · Etymology** · 来自 [μέρος](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%81%CE%BF%CF%82)
> From Proto-Hellenic *(h)méros; equivalent to μερ- (mer-), the root of μείρομαι (meíromai, “to receive as one's portion”) +‎ -ος (-os).[1] Compare μέλος (mélos, “limb, member”), of similar meaning and superficial pronunciation but different origin; and the likely cognate Middle English merit and Latin meritus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 225. `soma` · order 194 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σῶμα` · coreImage 躯体·肉身 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [σῶμα](https://en.wiktionary.org/wiki/%CF%83%E1%BF%B6%CE%BC%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [σῶμα](https://en.wiktionary.org/wiki/%CF%83%E1%BF%B6%CE%BC%CE%B1)
> Of disputed origin:[1]
>
> Maybe from Proto-Hellenic *twṓmə, from Proto-Indo-European *twoH-mn̥ (“compactness, swelling”), derived from *tewh₂- (“to swell”) + *-mn̥ (“nominal suffix”), and compared with σωρός (sōrós, “heap”). However, as Beekes notes in his entry on σῶς (sôs, “safe, healthy”), such an o-grade formation is rather strange.[2] Compare, however, ποιμήν (poimḗn, “shepherd”).
>
> Alternatively, from Proto-Hellenic *styṓmə, from Proto-Indo-European *(s)tyoH-mn̥ (“what has stiffened”), derived from *styeH- (“to stiffen”) + *-mn̥, and compared with Sanskrit स्त्या (styā, “to flow, get stiff”).[3]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 226. `capit` · order 195 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `caput / capitis` · coreImage 头颅·首要 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [caput](https://en.wiktionary.org/wiki/caput) · [capitis](https://en.wiktionary.org/wiki/capitis)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [caput](https://en.wiktionary.org/wiki/caput)
> From Proto-Italic *kaput, from Proto-Indo-European *káput. Cognates include German Haupt and English head.[1]
- **Latin · Etymology 1** · 来自 [capitis](https://en.wiktionary.org/wiki/capitis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA}}
  
  ====Noun====
  {{head|la|noun form}}
  
  # {{infl of|la|caput||gen|s}}
  ```
- **Latin · Etymology 2** · 来自 [capitis](https://en.wiktionary.org/wiki/capitis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA}}
  
  ====Verb====
  {{head|la|verb form}}
  
  # {{infl of|la|capiō||2|p|pres|act|ind}}
  ```
- **Latin · Etymology 3** · 来自 [capitis](https://en.wiktionary.org/wiki/capitis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|capītīs}}
  
  ====Noun====
  {{head|la|noun form|head=capītīs}}
  
  # {{infl of|la|capītum||dat//abl|p}}
  ```
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 227. `line` · order 196 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `linea` · coreImage 线条·直线 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [linea](https://en.wiktionary.org/wiki/linea)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [linea](https://en.wiktionary.org/wiki/linea)
> From līneus (“flaxen; flaxen [thing]”), from līnum (“flax”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 228. `dactyl` · order 197 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `δάκτυλος` · coreImage 手指·脚趾 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [δάκτυλος](https://en.wiktionary.org/wiki/%CE%B4%CE%AC%CE%BA%CF%84%CF%85%CE%BB%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [δάκτυλος](https://en.wiktionary.org/wiki/%CE%B4%CE%AC%CE%BA%CF%84%CF%85%CE%BB%CE%BF%CF%82)
> Uncertain; probably Pre-Greek. Possibly related to Latin digitus, though the details are unclear.[1] Note also Boeotian Greek δακκύλιος (dakkúlios).
>
> The sense "date" is probably a folk-etymological alteration of a word from a Semitic source such as Arabic دَقَل (daqal, “variety of date palm”) or Hebrew דֶּקֶל (deqel, “date palm”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 229. `oec` · order 198 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ϝοῖκος / οἶκος` · coreImage 家宅·居所 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [οἶκος](https://en.wiktionary.org/wiki/%CE%BF%E1%BC%B6%CE%BA%CE%BF%CF%82) · [ϝοῖκος](https://en.wiktionary.org/wiki/%CF%9D%CE%BF%E1%BF%96%CE%BA%CE%BF%CF%82)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 οἶκος
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [οἶκος](https://en.wiktionary.org/wiki/%CE%BF%E1%BC%B6%CE%BA%CE%BF%CF%82)
> From ϝοῖκος (woîkos), from Proto-Hellenic *wóikos, from Proto-Indo-European *wóyḱos (“settlement”).[1] Cognates include Mycenaean Greek 𐀺𐀒 (wo-ko /⁠wojkos⁠/, “home”), Latin vīcus (whence English wick (“village”)), Proto-Slavic *vьsь (“village”), Sanskrit विश् (víś) and वे॒श (veśá), Gothic 𐍅𐌴𐌹𐌷𐍃 (weihs, “village”), and Albanian vis.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 230. `loc` · order 199 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `locus / locare` · coreImage 地点·场所 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [locus](https://en.wiktionary.org/wiki/locus) · [loquor](https://en.wiktionary.org/wiki/loquor) · [locare](https://en.wiktionary.org/wiki/locare)
- **机器说明** Latin 部分为屈折形，词源指向 locor / locō；Latin 部分为屈折形，词源指向 loquor / locō；Latin 部分为屈折形，词源指向 locus
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [locus](https://en.wiktionary.org/wiki/locus)
> Etymology tree
>
> Proto-Indo-European *stel-der.?
> Proto-Italic *s(t)lokos
> Old Latin stlocus
> Latin locus
>
> Inherited from Old Latin stlocus, from Proto-Italic *s(t)lokos, possibly from Proto-Indo-European *stel- (“to put, place, locate”). However, De Vaan is skeptical of this derivation due to the suffix *-okos not being attested in any other word, and leaves the origin open.[1]
- **Latin · Etymology** · 来自 [loquor](https://en.wiktionary.org/wiki/loquor)
> De Vaan suggests a derivation from Proto-Italic *tlokʷōr, from Proto-Indo-European *tlokʷ-, from Proto-Indo-European *telkʷ-.[1] The perfect participle locūtus was probably formed in analogy to the type represented by solūtus, which exists beside the perfect form soluī and the base verb solvō.[1][2]
>
> For cognates, compare Sanskrit तर्क (tarka, “conjecture”), Old Church Slavonic тлъкъ (tlŭkŭ, “interpreter”) and Old Irish do·tluchethar (“to ask”), ad·tluchedar (“to thank”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 231. `cephal` · order 200 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κεφαλή` · coreImage 头·脑壳 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [κεφαλή](https://en.wiktionary.org/wiki/%CE%BA%CE%B5%CF%86%CE%B1%CE%BB%CE%AE)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κεφαλή](https://en.wiktionary.org/wiki/%CE%BA%CE%B5%CF%86%CE%B1%CE%BB%CE%AE)
> From Proto-Hellenic *kʰepʰəlā́, from Proto-Indo-European *gʰebʰ-l̥ (“head”) +‎ *-éh₂ (“nominal suffix”).[1] Compare κεβλή (keblḗ). False cognate of Sanskrit क॒पाल॑ (kapā́la).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 232. `oste` · order 201 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὀστέον / ὀστοῦν` · coreImage 骨骼·骨架 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [ὀστέον](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CF%84%CE%AD%CE%BF%CE%BD) · [ὀστοῦν](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CF%84%CE%BF%E1%BF%A6%CE%BD)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 ὀστέον
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὀστέον](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CF%84%CE%AD%CE%BF%CE%BD)
> From Proto-Indo-European *h₃ésth₁. Cognates include Latin os, Sanskrit अस्थि (ásthi), Old Armenian ոսկր (oskr), and Albanian asht.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 233. `jung` · order 202 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `iungo / junctus` · coreImage 连接·接合 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [iungo](https://en.wiktionary.org/wiki/iungo) · [junctus](https://en.wiktionary.org/wiki/junctus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [iungo](https://en.wiktionary.org/wiki/iungo)
> From Proto-Italic *jungō, from Proto-Indo-European *yu-né-g-ti ~ *yu-n-g-én-ti, from the root *yewg-.[1] The perfect stem must have been innovated, potentially as a replacement for an original PIE root aorist. The participle might have emerged from an earlier pre-form *yugtós, which would then have been modified by the introduction of the nasal from the root, thus becoming *iung-tos. The subsequent lengthening of the u-vowel is a regular phonological development. Compare Latin sānctus.[2]
- **Latin · Etymology** · 来自 [junctus](https://en.wiktionary.org/wiki/junctus)
> Perfect passive participle of jungō.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 234. `dent` · order 203 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `dens / dentis` · coreImage 牙齿·咬合 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [dens](https://en.wiktionary.org/wiki/dens) · [dentio](https://en.wiktionary.org/wiki/dentio) · [dentis](https://en.wiktionary.org/wiki/dentis)
- **机器说明** Latin 部分为屈折形，词源指向 dēns / dentiō
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [dens](https://en.wiktionary.org/wiki/dens)
> Derived from Proto-Italic *dents, from Proto-Indo-European *h₃dónts. Cognates include Ancient Greek ὀδούς (odoús), Sanskrit दत् (dát), Lithuanian danti̇̀s, Old English tōþ (English tooth), and Armenian ատամ (atam).
- **Latin · Etymology 1** · 来自 [dentio](https://en.wiktionary.org/wiki/dentio)
> Etymology tree
>
> Proto-Indo-European *h₃ed-
>
> Proto-Indo-European *-ónts
>
> Proto-Indo-European *h₃dónts
> Proto-Italic *dents
> Latin dens
>
> Proto-Indo-European *-yétider.
> Latin -io
>
> Latin dentiō
>
> From dens (“tooth”) + -io (forming verbs).
- **Latin · Etymology 2** · 来自 [dentio](https://en.wiktionary.org/wiki/dentio)
> Etymology tree
>
> Proto-Indo-European *h₃ed-
>
> Proto-Indo-European *-ónts
>
> Proto-Indo-European *h₃dónts
> Proto-Italic *dents
> Latin dens
>
> Proto-Indo-European *-ōder.
>
> Proto-Indo-European *-Hōder.?
>
> Latin -ō
> Latin -io
>
> Latin dentiō
>
> From dens (“tooth”) + -io (forming abstract nouns).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 235. `neur` · order 204 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `νεῦρον` · coreImage 神经·筋腱 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [νεῦρον](https://en.wiktionary.org/wiki/%CE%BD%CE%B5%E1%BF%A6%CF%81%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [νεῦρον](https://en.wiktionary.org/wiki/%CE%BD%CE%B5%E1%BF%A6%CF%81%CE%BF%CE%BD)
> From Proto-Indo-European *snḗh₁wr̥ (“band, sinew”). Cognate with Latin nervus, English sinew, Sanskrit स्नावन् (snā́van, “tendon, muscle, sinew”), Old Armenian նեարդ (neard), and Avestan 𐬯𐬥𐬁𐬎𐬎𐬀𐬭𐬆 (snāuuarə).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 236. `poli` · order 205 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `πόλις / πολίτης / πολιτικός` · coreImage 城邦·都市 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [πόλις](https://en.wiktionary.org/wiki/%CF%80%CF%8C%CE%BB%CE%B9%CF%82) · [πολίτης](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%AF%CF%84%CE%B7%CF%82) · [πολιτικός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：polis(城) 与 polios(灰) 异源
- **Ancient Greek · Etymology** · 来自 [πόλις](https://en.wiktionary.org/wiki/%CF%80%CF%8C%CE%BB%CE%B9%CF%82)
> From Proto-Hellenic *ptólis, from Proto-Indo-European *tpólHis, from *tpelH- (“fortification; city”).[1] The early form πτόλις (ptólis) shows metathesis tp > pt because Ancient Greek stop clusters always end in a coronal. Cognate with Sanskrit पुर॑ (púra, “fortress, city, dwelling”) and Lithuanian pili̇̀s (“stronghold”). Irregular accent on genitive πόλεως (póleōs) is due to a quantitative metathesis from older πόληος (pólēos); genitive plural imitates genitive singular.
- **Ancient Greek · Etymology** · 来自 [πολίτης](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%AF%CF%84%CE%B7%CF%82)
> From πόλις (pólis, “city”) +‎ -της (-tēs). The ῑ from the stem of πόλις led to the backformation -ῑ́της (-ī́tēs), whence the reanalysis πολ-ῑ́της (pol-ī́tēs).
- **Ancient Greek · Etymology** · 来自 [πολιτικός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CF%8C%CF%82)
> From πολῑ́της (polī́tēs, “citizen”) +‎ -ῐκός (-ĭkós, adjective suffix).
- **同形互指** poli(πολιός 灰白·斑白) —— 见 poli-gray
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 237. `poli-gray` · order 205 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `πολιός / πολιότης` · coreImage 灰白·斑白 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [πολιός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 polis(城) 异源
- **Ancient Greek · Etymology** · 来自 [πολιός](https://en.wiktionary.org/wiki/%CF%80%CE%BF%CE%BB%CE%B9%CF%8C%CF%82)
> From Proto-Hellenic *pol͏̌l͏̌ós, from Proto-Indo-European *pol-yós, from the root *pelH- (“pale, gray”).
>
> Cognate with Latin palleō (“to be pale, fade”), Proto-Slavic *polvъ (“pale, fallow”), Lithuanian pal̃vas, Proto-Germanic *falwaz (“pale, gray, fallow”).
- **同形互指** poli(πόλις 城邦·都市) —— 见 poli
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 238. `cor` · order 206 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cor / cordis` · coreImage 心脏·心 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [cor](https://en.wiktionary.org/wiki/cor) · [cordis](https://en.wiktionary.org/wiki/cordis)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [cor](https://en.wiktionary.org/wiki/cor)
> Inherited from Proto-Italic *kord, from Proto-Indo-European *ḱḗr ~ *ḱr̥d- (“heart”).[1] Cognate with Ancient Greek κῆρ (kêr), κᾰρδῐ́ᾱ (kărdĭ́ā), Gothic 𐌷𐌰𐌹𐍂𐍄𐍉 (hairtō), Old English heorte (English heart), Sanskrit हृद॑य (hṛ́daya), Hittite 𒆠𒅕 (kir), Old Church Slavonic срьдьце (srĭdĭce).
- **Latin · Etymology 2** · 来自 [cor](https://en.wiktionary.org/wiki/cor)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA|cōr}}
  
  ====Adverb====
  {{la-adv|cōr|-}}
  
  # {{alt form of|la|cūr|from=OL.|t=[[why]]; for what [[reason]]; [[wherefore]]; to what [[purpose]]; from what [[motive]]}}
  ```
- **Latin · Etymology 1** · 来自 [cordis](https://en.wiktionary.org/wiki/cordis)
  ```wikitext
  ====Pronunciation====
  * {{la-IPA}}
  
  ====Noun====
  {{head|la|noun form}}
  
  # {{infl of|la|cor||gen|s}}
  ```
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 239. `styl` · order 207 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `στῦλος / στυλόω` · coreImage 石柱·支柱 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [στῦλος](https://en.wiktionary.org/wiki/%CF%83%CF%84%E1%BF%A6%CE%BB%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [στῦλος](https://en.wiktionary.org/wiki/%CF%83%CF%84%E1%BF%A6%CE%BB%CE%BF%CF%82)
> Perhaps from some extension, likely *sth₂-u-lo-s, of Proto-Indo-European *steh₂- (“to stand”); compare στῡ́ω (stū́ō, “to make stiff”). See also Proto-Indo-Iranian *stʰuHnáH (“column, pillar”),[1] Albanian shtyllë, Lithuanian stulpas (“pillar”), Russian столб (stolb), Bulgarian стълб (stălb). Despite superficial phonetic and semantic similarities, unrelated to Latin stilus (“stake, stylus”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 240. `cyt` · order 208 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κύτος` · coreImage 细胞·腔 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [κύτος](https://en.wiktionary.org/wiki/%CE%BA%CF%8D%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κύτος](https://en.wiktionary.org/wiki/%CE%BA%CF%8D%CF%84%CE%BF%CF%82)
> Uncertain. According to Beekes, derived from Proto-Indo-European *(s)kewH- (“cover, skin”) (via a form *(s)kHu-t-); related to σκῦτος (skûtos, “hide, leather”), Latin cutis (“skin”), and English hide,[1] but the presumed laryngeal metathesis is problematic. Alternatively from *kew- ~ *ḱew- (“hollow”), but this is also reconstructed as *ḱewh₁-. (Can this(+) etymology be sourced?) In view of the formal problems and the word's semantic category, a substrate origin is possible.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 241. `ot` · order 209 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `οὖς` · coreImage 耳朵·听 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [οὖς](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [οὖς](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%82)
> From Proto-Indo-European *h₂ṓws (“ear”), the oblique stem being from a lengthened form *h₂ows-n̥t- (for which compare Old Armenian ունկն (unkn)). Cognate with Old English ēare (English ear), Latin auris, Old Church Slavonic оухо (uxo) and Old Irish áu.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 242. `teg` · order 210 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `tego / tectus` · coreImage 遮盖·屋顶 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [tego](https://en.wiktionary.org/wiki/tego) · [tectus](https://en.wiktionary.org/wiki/tectus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [tego](https://en.wiktionary.org/wiki/tego)
> Etymology tree
>
> Proto-Indo-European *(s)teg-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *(s)tégeti
> Proto-Italic *tegō
> Latin tegō
>
> Inherited from Proto-Italic *tegō (“to cover”), from Proto-Indo-European *(s)tégeti (“to cover”), from *(s)teg- (“to cover”) + *-eti.[1] Cognate with Ancient Greek τέγος (tégos, “roof; covered room”), English deck, English thatch.
- **Latin · Etymology** · 来自 [tectus](https://en.wiktionary.org/wiki/tectus)
> Perfect passive participle of tegō (“cover; shelter”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 243. `later` · order 211 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `latus / lateris` · coreImage 侧身·旁侧 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [latus](https://en.wiktionary.org/wiki/latus) · [fero](https://en.wiktionary.org/wiki/fero) · [later](https://en.wiktionary.org/wiki/later) · [lateris](https://en.wiktionary.org/wiki/lateris)
- **机器说明** Latin 部分为屈折形，词源指向 latus#Etymology_3 / later；Latin 部分为屈折形，词源指向 ferō
- **既有疑问** 待 B 核验：latus 兼有「宽阔/侧面」两义，此处取侧面
- **Latin · Etymology 1** · 来自 [latus](https://en.wiktionary.org/wiki/latus)
> Earlier *tlātus, from Proto-Italic *tlātos, from Proto-Indo-European *tl̥h₂tós, from the root *telh₂-.
>
> Compare Ancient Greek τλάντος (tlántos, “bearing, suffering”), τολμέω (tolméō, “to carry, bear”), τελαμών (telamṓn, “broad strap for bearing something”), Ἄτλας (Átlas, “the 'Bearer' of Heaven”), Lithuanian tiltas (“bridge”), Sanskrit तुला (tulā, “balance”), तुलयति (tulayati, “lifts up, weighs”), Latin tollō (“to bear, support”), tulī (“bore”), tolerō (“bear, endure”), tellūs (“bearing earth”), Old English þolian (“to endure”) (English thole), Old Armenian թողում (tʻołum, “to allow”), Persian ترازو (tarâzu, “balance, scales”).
- **Latin · Etymology 2** · 来自 [latus](https://en.wiktionary.org/wiki/latus)
> Uncertain. Historically, the term has been compared to Ancient Greek στέλλω (stéllō, “to make ready”) and Old Church Slavonic стьлати (stĭlati, “to spread, stretch”), on which basis a root *stelH- had been reconstructed. According to this theory, the Latin term could be derived from *stl̥Htós. However, the root of the aforementioned cognate is now largely reconstructed as *stel-, which could not produce the Latin term. De Vaan suggests a possible comparison to Old Irish con·slá (“to depart”), in which case the Latin word would have developed semantically from "going apart, spreading" to "wide." This theory does require a slightly irregularly development of the initial *slā- to Latin *stlā-, whence finally lā-. However, a similar sound change may be attested in līs.[1]
- **Latin · Etymology 3** · 来自 [latus](https://en.wiktionary.org/wiki/latus)
> Uncertain. Some indicate Proto-Indo-European *pleth₂- (“flat”) or *stelh₃- (“broad”), in which latter case it would be related with etymology 2 above; cf. also later m.
- **Latin · Etymology 1** · 来自 [fero](https://en.wiktionary.org/wiki/fero)
> A suppletive paradigm consisting of two different roots.
>
> The present stem is from Proto-Italic *ferō, from Proto-Indo-European *bʰéreti (“to bear, carry”), from the root *bʰer-.[1] Cognates include Sanskrit भरति (bhárati), Persian بار (bâr), Old Armenian բերեմ (berem), Ancient Greek φέρω (phérō), Old English beran (English bear).
>
> The perfect stem, originally of tollō, is from Proto-Italic *tetolai, from Proto-Indo-European *tetólh₂e (“to be holding up”), from the root *telh₂-. The stem of lātus has the same root, reduced from Proto-Italic *tlātos, from Proto-Indo-European *tl̥h₂tós.[1] It is cognate with English thole (“to endure”), German dulden (“to endure”).
>
> False cognate of Old English ferian (whence English ferry).
- **Latin · Etymology 2** · 来自 [fero](https://en.wiktionary.org/wiki/fero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [later](https://en.wiktionary.org/wiki/later)
> Uncertain.
>
> Perhaps cognate to latus, lateris n (“side, flank”), itself of uncertain origin, but perhaps related to lateō, from *leh₂- (“to be concealed”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 244. `carn` · order 212 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `caro / carnis` · coreImage 肉身·血肉 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [caro](https://en.wiktionary.org/wiki/caro) · [carnis](https://en.wiktionary.org/wiki/carnis)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [caro](https://en.wiktionary.org/wiki/caro)
> From Proto-Italic *karō, from Proto-Indo-European *(s)ker-. Cognate with Dutch scheren, German scheren, Danish skære, Norwegian skjære, Swedish skära; and (from Indo-European) with Ancient Greek κείρω (keírō, “to cut off”), English shear, Albanian harr (“to cut, to mow”), Lithuanian ski̇̀rti (“to separate”), Welsh ysgar (“separate”). See also sharp.
- **Latin · Etymology 2** · 来自 [caro](https://en.wiktionary.org/wiki/caro)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 3** · 来自 [caro](https://en.wiktionary.org/wiki/caro)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [carnis](https://en.wiktionary.org/wiki/carnis)
> An old nominative form of caro.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 245. `soci` · order 213 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `socius / socio` · coreImage 同伴·结社 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [socius](https://en.wiktionary.org/wiki/socius) · [socio](https://en.wiktionary.org/wiki/socio)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [socius](https://en.wiktionary.org/wiki/socius)
> Etymology tree
>
> Proto-Indo-European *sekʷ-
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *sokʷéh₂
>
> Proto-Indo-European *-ṓy
>
> Proto-Indo-European *sokʷh₂ṓy
>
> Proto-Indo-European *-is
> Proto-Indo-European *-yós
>
> Proto-Indo-European *sokʷyós
> Proto-Italic *sokjos
> Latin sokios
> Latin socius
>
> From Archaic Latin sokios, from Proto-Italic *sokjos, from Proto-Indo-European *sokʷ-(h₂)-y-ós (“follower, companion”) (identical to Proto-Germanic *sagjaz), perhaps thematicized from collective *sokʷ-h₂-ṓy (compare Sanskrit सखि (sákhi, “companion”)), ultimately from the root *sekʷ- (“to follow”).[1][2] Compare Faliscan socia (“girlfriend, companion”).
- **Latin · Etymology 1** · 来自 [socio](https://en.wiktionary.org/wiki/socio)
> Etymology tree
>
> Proto-Indo-European *sekʷ-
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *sokʷéh₂
>
> Proto-Indo-European *-ṓy
>
> Proto-Indo-European *sokʷh₂ṓy
>
> Proto-Indo-European *-is
> Proto-Indo-European *-yós
>
> Proto-Indo-European *sokʷyós
> Proto-Italic *sokjos
> Latin sokios
> Latin socius
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin sociō
>
> From socius + -ō.
- **Latin · Etymology 2** · 来自 [socio](https://en.wiktionary.org/wiki/socio)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 246. `corn` · order 214 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `cornū` · coreImage 牛角·号角 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [cornu](https://en.wiktionary.org/wiki/cornu)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [cornu](https://en.wiktionary.org/wiki/cornu)
> Inherited from Proto-Italic *kornū.[1] Cognate with English horn, hirn; Ancient Greek κρᾱνῐ́ον (krānĭ́on, “skull”), κέρᾰς (kérăs, “horn”); Sanskrit शृङ्ग॑ (śṛ́ṅga, “horn; tusk”). See also cerebrum (“brain”), cervus (“deer”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 247. `nephr` · order 215 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `νεφρός` · coreImage 肾脏 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [νεφρός](https://en.wiktionary.org/wiki/%CE%BD%CE%B5%CF%86%CF%81%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [νεφρός](https://en.wiktionary.org/wiki/%CE%BD%CE%B5%CF%86%CF%81%CF%8C%CF%82)
> From Proto-Hellenic *nekʷʰrós, from Proto-Indo-European *negʷʰrós. Cognates include Latin nefrōnes and Proto-Germanic *neurô.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 248. `stich` · order 216 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `στείχω / στίχος` · coreImage 行列·诗行 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [στείχω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%B5%CE%AF%CF%87%CF%89) · [στίχος](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AF%CF%87%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [στείχω](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%B5%CE%AF%CF%87%CF%89)
> Etymology tree
>
> Proto-Indo-European *steygʰ-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *stéygʰeti
> Proto-Hellenic *stéikʰō
> Ancient Greek στείχω
>
> Inherited from Proto-Hellenic *stéikʰō (“to walk, go”), from Proto-Indo-European *stéygʰeti.[1] Cognates include Proto-Germanic *stīganą (“ascend, climb up”) (> German steigen). For o-grade *stóygʰ-, see στοῖχος (stoîkhos, “row”); for zero-grade *stigʰ-, see στίχος (stíkhos, “row of soldiers; verse”).[2]
- **Ancient Greek · Etymology** · 来自 [στίχος](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%AF%CF%87%CE%BF%CF%82)
> From στείχω (steíkhō, “walk, march, go or come, march in line or order”), from Proto-Indo-European *steygʰ- (“to walk”).
>
> Cognate with German steigen, English sty, stair, stile and possibly Latin vestīgō. See also στοῖχος (stoîkhos, “row in an ascending series, column”), στόχος (stókhos, “pillar of brick”), and στίξ (stíx, “row, line, rank, file (of soldiers)”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 249. `ser` · order 217 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sero / sertus` · coreImage 连缀·串接 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [sero](https://en.wiktionary.org/wiki/sero) · [sertus](https://en.wiktionary.org/wiki/sertus)
- **既有疑问** 待 B 核验：与 ser-sow 或为同动词(serere)异义项
- **Latin · Etymology 1** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> From Proto-Italic *sizō, from Proto-Indo-European *sí-sh₁-e-ti, i-reduplicated thematic present of *seh₁- (“to sow”).[1]
- **Latin · Etymology 2** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> From Proto-Italic *serō, from Proto-Indo-European *sér-e-ti. thematic root present of *ser- (“to bind, put together, to line up”). Cognate with Ancient Greek εἴρω (eírō, “to tie”), Old Lithuanian sėris (“filament”), Old English sierċe (“shirt, coat of mail”, whence sark), and Sanskrit सरत् (sarat, “thread”).[2]
- **Latin · Etymology 3** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> Proto-Indo-European *-eh₂
> Proto-Italic *-ā
> Latin -a
>
> Latin sera
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin serō
>
> From sera (“bar for fastening doors”) + -ō. Related to the "entwine" sense of Etymology 2.[3]
- **Latin · Etymology 4** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *seh₁-
>
> Proto-Indo-European *-rós
>
> Proto-Italic *sēros
> Latin sērus
>
> Proto-Indo-European *-(e)-od
> Proto-Italic *-ōd
> Latin -ō
>
> Latin sero
>
> From sērus (“late”) + -ō (adverbial suffix).[4]
- **Latin · Etymology 5** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 6** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology** · 来自 [sertus](https://en.wiktionary.org/wiki/sertus)
> Perfect passive participle of serō (“to join or bind together; to interweave; to entwine”).
- **同形互指** ser(sero 播种·植栽) —— 见 ser-sow ｜ ser(sērus 迟晚·滞后) —— 见 ser-late ｜ ser(σήρ 蚕丝·绸) —— 见 ser-silk ｜ ser(serum 乳清·浆水) —— 见 ser-whey
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 250. `ser-late` · order 217 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sērus` · coreImage 迟晚·滞后 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [serus](https://en.wiktionary.org/wiki/serus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [serus](https://en.wiktionary.org/wiki/serus)
> From Proto-Italic *sēros, from Proto-Indo-European *seh₁- (“to be long, lasting, slow”). Cognate with Old Irish sír, Welsh hwyr. See also sērius.[1]
- **同形互指** ser(sero 连缀·串接) —— 见 ser ｜ ser(sero 播种·植栽) —— 见 ser-sow ｜ ser(σήρ 蚕丝·绸) —— 见 ser-silk ｜ ser(serum 乳清·浆水) —— 见 ser-whey
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 251. `ser-silk` · order 217 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `σήρ / σηρικός` · coreImage 蚕丝·绸 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [σήρ](https://en.wiktionary.org/wiki/%CF%83%CE%AE%CF%81) · [σηρικός](https://en.wiktionary.org/wiki/%CF%83%CE%B7%CF%81%CE%B9%CE%BA%CF%8C%CF%82)
- **既有疑问** 待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源
- **Ancient Greek · Etymology** · 来自 [σήρ](https://en.wiktionary.org/wiki/%CF%83%CE%AE%CF%81)
> Uncertain, but possibly ultimately from Old Chinese 絲 (*sə, “silk”).
- **Ancient Greek · Etymology** · 来自 [σηρικός](https://en.wiktionary.org/wiki/%CF%83%CE%B7%CF%81%CE%B9%CE%BA%CF%8C%CF%82)
> From σήρ (sḗr, “silkworm”) +‎ -ῐκός (-ĭkós, “-ic”), possibly ultimately from the Old Chinese word for silk.
- **同形互指** ser(sero 连缀·串接) —— 见 ser ｜ ser(sero 播种·植栽) —— 见 ser-sow ｜ ser(sērus 迟晚·滞后) —— 见 ser-late ｜ ser(serum 乳清·浆水) —— 见 ser-whey
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 252. `ser-sow` · order 217 · 出生·起源 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `sero / satus` · coreImage 播种·植栽 · family `birth-origin`
- **抓取** 已取到主语言词源 · 来源 [sero](https://en.wiktionary.org/wiki/sero) · [satus](https://en.wiktionary.org/wiki/satus)
- **既有疑问** 待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义
- **Latin · Etymology 1** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> From Proto-Italic *sizō, from Proto-Indo-European *sí-sh₁-e-ti, i-reduplicated thematic present of *seh₁- (“to sow”).[1]
- **Latin · Etymology 2** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> From Proto-Italic *serō, from Proto-Indo-European *sér-e-ti. thematic root present of *ser- (“to bind, put together, to line up”). Cognate with Ancient Greek εἴρω (eírō, “to tie”), Old Lithuanian sėris (“filament”), Old English sierċe (“shirt, coat of mail”, whence sark), and Sanskrit सरत् (sarat, “thread”).[2]
- **Latin · Etymology 3** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *séreti
> Proto-Italic *serō
> Latin serō
>
> Proto-Indo-European *-eh₂
> Proto-Italic *-ā
> Latin -a
>
> Latin sera
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin serō
>
> From sera (“bar for fastening doors”) + -ō. Related to the "entwine" sense of Etymology 2.[3]
- **Latin · Etymology 4** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> Etymology tree
>
> Proto-Indo-European *seh₁-
>
> Proto-Indo-European *-rós
>
> Proto-Italic *sēros
> Latin sērus
>
> Proto-Indo-European *-(e)-od
> Proto-Italic *-ōd
> Latin -ō
>
> Latin sero
>
> From sērus (“late”) + -ō (adverbial suffix).[4]
- **Latin · Etymology 5** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 6** · 来自 [sero](https://en.wiktionary.org/wiki/sero)
> See the etymology of the corresponding lemma form.
- **Latin · Etymology 1** · 来自 [satus](https://en.wiktionary.org/wiki/satus)
> Etymology tree
>
> Latin serō
>
> Proto-Indo-European *-tus
> Proto-Italic *-tus
> Latin -tus
>
> Latin satus
>
> From serō + -tus (action noun).
- **Latin · Etymology 2** · 来自 [satus](https://en.wiktionary.org/wiki/satus)
> Perfect passive participle of serō (“to sow, plant”).
- **同形互指** ser(sero 连缀·串接) —— 见 ser ｜ ser(sērus 迟晚·滞后) —— 见 ser-late ｜ ser(σήρ 蚕丝·绸) —— 见 ser-silk ｜ ser(serum 乳清·浆水) —— 见 ser-whey
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 253. `ser-whey` · order 217 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `serum` · coreImage 乳清·浆水 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [serum](https://en.wiktionary.org/wiki/serum)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [serum](https://en.wiktionary.org/wiki/serum)
> Etymology tree
>
> Proto-Indo-European *ser-
>
> Proto-Indo-European *-om
>
> Proto-Indo-European *sérom
> Proto-Italic *serom
> Latin serum
>
> From Proto-Italic *serom (“liquid”), from Proto-Indo-European *sér-o- (“flowing, liquid”), from *ser- (“to flow, run”); cognate with Sanskrit सर (sará, “flowing”), सार (sā́ra, “curd, cream”), सारण (sāraṇa, “flowing, buttermilk”), and Ancient Greek ὀρός (orós, “whey, curd, semen”).[1]
- **Latin · Etymology 2** · 来自 [serum](https://en.wiktionary.org/wiki/serum)
> See the etymology of the corresponding lemma form.
- **同形互指** ser(sero 连缀·串接) —— 见 ser ｜ ser(sero 播种·植栽) —— 见 ser-sow ｜ ser(sērus 迟晚·滞后) —— 见 ser-late ｜ ser(σήρ 蚕丝·绸) —— 见 ser-silk
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 254. `zyg` · order 218 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ζεύγνυμι / ζεῦγμα / ζυγωτός` · coreImage 轭·配对 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [ζεύγνυμι](https://en.wiktionary.org/wiki/%CE%B6%CE%B5%CF%8D%CE%B3%CE%BD%CF%85%CE%BC%CE%B9) · [ζεῦγμα](https://en.wiktionary.org/wiki/%CE%B6%CE%B5%E1%BF%A6%CE%B3%CE%BC%CE%B1) · [ζυγωτός](https://en.wiktionary.org/wiki/%CE%B6%CF%85%CE%B3%CF%89%CF%84%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ζεύγνυμι](https://en.wiktionary.org/wiki/%CE%B6%CE%B5%CF%8D%CE%B3%CE%BD%CF%85%CE%BC%CE%B9)
> A nu-stem root present from Proto-Indo-European *yewg-. Compare δείκνῡμι (deíknūmi, “to show”). Cognate with Latin iungō, Sanskrit युनक्ति (yunákti).
- **Ancient Greek · Etymology** · 来自 [ζεῦγμα](https://en.wiktionary.org/wiki/%CE%B6%CE%B5%E1%BF%A6%CE%B3%CE%BC%CE%B1)
> From ζεύγνῡμι (zeúgnūmi, “to join”) +‎ -μα (-ma).
- **Ancient Greek · Etymology** · 来自 [ζυγωτός](https://en.wiktionary.org/wiki/%CE%B6%CF%85%CE%B3%CF%89%CF%84%CF%8C%CF%82)
> From ζυγόω (zugóō) +‎ -τός (-tós).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 255. `nod` · order 219 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `nodus` · coreImage 绳结·纠结 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [nodus](https://en.wiktionary.org/wiki/nodus)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [nodus](https://en.wiktionary.org/wiki/nodus)
> Uncertain.[1] Per De Vaan, potentially a loanword; it is possibly related to nassa (“fish-trap made of wickerwork”) and necto (“to bind”).[1]
>
> One theory derives it from Proto-Indo-European *gned- (“to bind”) and makes it cognate to Proto-Germanic *knuttô (“knot”) (whence Modern English knot).
>
> Another theory derives it from Proto-Indo-European *ned- (“to turn, twist, knot”), whence English net and possibly nettle, Avestan 𐬥𐬀𐬯𐬐𐬀- (naska-, “bundle”), Old Irish nascaid (“to bind”).
>
> Compare Old Norse hnúðr (“stake, knot, knob, block”), Gothic 𐌷𐌽𐌿𐌸𐍉 (hnuþō, “stake”), Ancient Greek κνύθος (knúthos, “small thorn”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 256. `odont` · order 220 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὀδούς` · coreImage 牙齿·齿列 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [ὀδούς](https://en.wiktionary.org/wiki/%E1%BD%80%CE%B4%CE%BF%CF%8D%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὀδούς](https://en.wiktionary.org/wiki/%E1%BD%80%CE%B4%CE%BF%CF%8D%CF%82)
> From Proto-Hellenic *odónts, from Proto-Indo-European *h₃dónts (“tooth”).[1] Cognates include Sanskrit दत् (dát), Latin dēns and Old English tōþ (English tooth).
>
> Its use as the name for the second vertebra is as a consequence of its shape.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 257. `gastr` · order 221 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γαστήρ` · coreImage 胃·腹腔 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [γαστήρ](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CF%83%CF%84%CE%AE%CF%81)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γαστήρ](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%CF%83%CF%84%CE%AE%CF%81)
> Traditionally derived from a dissimilation of an unattested earlier *γρᾰστήρ (*grăstḗr, “devourer”), from γρᾰ́ω (grắō, “to gnaw, eat”) +‎ -τήρ (-tḗr, agent noun suffix). If so, Sanskrit ग्रस्तर् (grastar, “(astronomy) eclipser (originally "devourer")”) would be an exact cognate; for a semantic parallel to the Sanskrit term, compare Chinese 蝕 / 蚀 (shí, “to corrode, eclipse”), which is derived from 食 (shí, “to eat”).
>
> However, Beekes is skeptical of the semantics (it is somewhat of a stretch to consider the belly as an "eater"), and tentatively prefers a derivation from *gnt-tēr, with *-tt- > -st-, comparing γέντα (génta, “intestines”) (which itself is of unclear origin).[1] According to van Beek, Beekes's reservations are unfounded, for the word is typically used to refer to an especially gluttonous stomach. Furthermore, the preservation of hysterokinetic inflection is a trait found only in archaic, inherited words, such as πατήρ (patḗr).[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 258. `top` · order 222 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `τόπος` · coreImage 地点·场所 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [τόπος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CF%80%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [τόπος](https://en.wiktionary.org/wiki/%CF%84%CF%8C%CF%80%CE%BF%CF%82)
> Seemingly an inherited term, though the broad semantic range of the word makes ascertaining further origin and cognates difficult:[1]
>
> If from Proto-Indo-European *top-o-s:
> From Proto-Indo-European *tep- (“to hit, stick, smear”), and cognate with Proto-Slavic *teti (“to beat”), Lithuanian tèpti (“to smear, grease”). The sense development would be "to smear" > "stain, spot" > "spot, place"; for a semantic parallel, compare English spot, German Flecken (“village”). This derivation appears to be favored by Beekes.
>
> Per Meier-Brugger, from Proto-Indo-European *tep- (“to be hot”), with sense development "hot place, hearth" > "any place".
>
> If from Proto-Indo-European *tokʷ-o-s:
> From Proto-Indo-European *tekʷ- (“to run, flow”). This is semantically difficult.
>
> Others have suggested Pre-Greek origin; note similarities to Albanian tokë (“floor, earth”), with a potential proto-form *tò-kʷV- or *tòw-kʷV-.. For examples of a similar correspondence in sounds, compare darkë (“supper, feast”) vs. δόρπον (dórpon, “supper, dinner; evening”), bajgë (“dung”) vs. βολβός (bolbós, “bulb”), and so on. See also Hittite 𒋼𒂊𒃷 (tēkan), [script needed] (tagnās). (Can this(+) etymology be sourced?)
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 259. `cruc` · order 223 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `crux / crucis` · coreImage 十字·交叉 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [crux](https://en.wiktionary.org/wiki/crux) · [crucis](https://en.wiktionary.org/wiki/crucis)
- **机器说明** Latin 部分为屈折形，词源指向 crux
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [crux](https://en.wiktionary.org/wiki/crux)
> Etymology tree
>
> Proto-Indo-European *krewk-
>
> Proto-Indo-European *-s
>
> Proto-Indo-European *kréwk-s ~ *kruk-és?
>
> substratebor.?
>
> Proto-Italic *kruk(i)s
> Latin crux
>
> Inherited from Proto-Italic *kruks or *krukis (it is uncertain whether the original form was an i-stem or a root noun), of unclear origin. Pokorny connected Proto-Indo-European *(s)ker- (“to turn, to bend”), with ad hoc extensions in *-ew- and *-k-; compare Latin circus (“circle”) and curvus (“curve”).[1] This explanation suffers morphological and semantic problems. A modern, reduced form of this hypothesis connects only Irish crúach (“heap, hill”), Gaulish *krouka (“summit”), Proto-Brythonic *krʉg (“small hill; pillar”), Old Norse hrúga (“heap, pile”), and Proto-Germanic *hraukaz (“heap, pile”) and *hrugjaz (“back, spine, ridge”), pointing to Proto-Indo-European *krewk- (“back, spine, ridge; heap, hill ?”), a nominal root, albeit with a limited distribution and somewhat shaky semantics. Alternatively, a loanword from an unidentified or substrate language.[2] More at Proto-Germanic *hraukaz.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 260. `cardi` · order 224 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `καρδιά` · coreImage 心脏·心 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [καρδία](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CE%B4%CE%AF%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [καρδία](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CE%B4%CE%AF%CE%B1)
> From Proto-Hellenic *kərdíyā, from Proto-Indo-European *ḱr̥díyeh₂, from *ḱérd (“heart”). Cognate with Sanskrit हृद॑य (hṛ́daya), Latin cor, Old Armenian սիրտ (sirt), Old Church Slavonic срьдьце (srĭdĭce), Old English heorte (whence English heart).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 261. `stere` · order 225 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `στερεός` · coreImage 坚实·立体 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [στερεός](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%B5%CF%81%CE%B5%CF%8C%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [στερεός](https://en.wiktionary.org/wiki/%CF%83%CF%84%CE%B5%CF%81%CE%B5%CF%8C%CF%82)
> From Proto-Indo-European *ster- (“strong; steady”), the same root of Old English starian (“to stare”), Proto-Germanic *staraz (“stiff”), Tocharian B ścīre (“hard; harsh (of words)”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 262. `ur` · order 226 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `οὐρέω / οὖρον / οὔρησις` · coreImage 排尿·尿 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [οὐρέω](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%90%CF%81%CE%AD%CF%89) · [οὖρον](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%81%CE%BF%CE%BD) · [οὔρησις](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%94%CF%81%CE%B7%CF%83%CE%B9%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [οὐρέω](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%90%CF%81%CE%AD%CF%89)
> From Proto-Hellenic *eworhéyō, from Proto-Indo-European *h₁wors-éye-ti (“to make it rain”), from *h₁wers-.[1]
- **Ancient Greek · Etymology 1** · 来自 [οὖρον](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%81%CE%BF%CE%BD)
> From οὐρέω (ouréō, “to urinate”). Not related to Latin ūrīna.[1]
- **Ancient Greek · Etymology 2** · 来自 [οὖρον](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%81%CE%BF%CE%BD)
> Perhaps formed from οὖρος (oûros, “furrow, frontier”), itself from ὄρος (óros, “mountain, district, sector”).
>
> Also compare Sanskrit वरस् (váras, “expanse, space, range, breadth, room”), अउरव (aürava, “space, width, dimension, extension”).
- **Ancient Greek · Etymology 3** · 来自 [οὖρον](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%96%CF%81%CE%BF%CE%BD)
> See the etymology of the corresponding lemma form.
- **Ancient Greek · Etymology** · 来自 [οὔρησις](https://en.wiktionary.org/wiki/%CE%BF%E1%BD%94%CF%81%CE%B7%CF%83%CE%B9%CF%82)
> From οὐρέω (ouréō, “to urinate”) +‎ -σῐς (-sĭs, action noun suffix), from οὖρον (oûron, “urine”) +‎ -έω (-éō, verbal suffix).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 263. `gnath` · order 227 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γνάθος / γναθμός` · coreImage 颌骨·颚 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [γνάθος](https://en.wiktionary.org/wiki/%CE%B3%CE%BD%CE%AC%CE%B8%CE%BF%CF%82)
- **既有疑问** 待 B 核验：例词多为分类学名
- **Ancient Greek · Etymology** · 来自 [γνάθος](https://en.wiktionary.org/wiki/%CE%B3%CE%BD%CE%AC%CE%B8%CE%BF%CF%82)
> Probably from Proto-Indo-European *ǵn̥h₂dʰ-os, from a root *ǵneh₂dʰ- related to *ǵénu- (“jaw, cheek, chin”), despite (as Beekes objects) not yielding *γνᾱθος (*gnāthos) as may be expected. Cognate with Lithuanian žándas (“cheek”) and English chin.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 264. `dem` · order 228 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `δῆμος` · coreImage 民众·人口 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
- **既有疑问** 待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源
- **Ancient Greek · Etymology 1** · 来自 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
> Together with Mycenaean Greek 𐀅𐀗 (da-mo), traceable back to Proto-Hellenic *dā́mos, inherited from Proto-Indo-European *déh₂mos (“part, division”), from *deh₂- (“to share, divide”) + *-mos.[1] Equivalent to δαίομαι (daíomai) +‎ -μος (-mos).
- **Ancient Greek · Etymology 2** · 来自 [δῆμος](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%86%CE%BC%CE%BF%CF%82)
> —
> —
> — This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.
> Particularly: “Rare example of a word that doesn't appear to be covered by Beekes. LSJ appears to consider it equivalent to Etymology 1.[2]”
> —
- **同形互指** dem(δέμω 建造·筑成) —— 见 dem-build
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 265. `dem-build` · order 228 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `δέμω / δῶμα / δομή` · coreImage 建造·筑成 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [δέμω](https://en.wiktionary.org/wiki/%CE%B4%CE%AD%CE%BC%CF%89) · [δῶμα](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%B6%CE%BC%CE%B1)
- **既有疑问** 待 B 核验：与 dem-people(dēmos) 异源
- **Ancient Greek · Etymology** · 来自 [δέμω](https://en.wiktionary.org/wiki/%CE%B4%CE%AD%CE%BC%CF%89)
> From Proto-Hellenic *démō, per Beekes, ultimately from Proto-Indo-European *dem-h₁-, an extension of the root *dem- (“to build”). Cognate with Mycenaean Greek 𐀆𐀕𐀃𐀳 (de-me-o-te).
- **Ancient Greek · Etymology** · 来自 [δῶμα](https://en.wiktionary.org/wiki/%CE%B4%E1%BF%B6%CE%BC%CE%B1)
> Reanalyzed as a -μᾰ-stem from Epic δῶ (dô), from Proto-Indo-European *dṓm (“home; house”).[1] Compare δόμος (dómos), δεσπότης (despótēs).
- **同形互指** dem(δῆμος 民众·人口) —— 见 dem
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 266. `dors` · order 229 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `dorsum` · coreImage 背脊·背面 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [dorsum](https://en.wiktionary.org/wiki/dorsum)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [dorsum](https://en.wiktionary.org/wiki/dorsum)
> Etymology tree
>
> Proto-Italic *dorsom
>
> Proto-Indo-European *de
>
> Proto-Indo-European *-h₁
>
> Proto-Indo-European *déh₁
> Proto-Italic *dē
> Latin dē
> Latin dē-
>
> Proto-Indo-European *wert-
>
> Proto-Indo-European *-eti
> Proto-Indo-European *-etor
>
> Proto-Indo-European *wértetor
> Proto-Italic *wertō
> Latin vertōder.
> Latin vorsum
>
> Latin deorsumder.?
>
> Latin dorsum
>
> From Proto-Italic *dorsom, probably derived from deorsum (“downwards”) < *dēvorsum, with a semantic shift from "turned away from" > "back". Ramat notes that the two terms' contemporaneous use suggests that one was not a phonetic development of the other;[1] however, De Vaan explains this as a case of lexical differentiation in the written and by extension spoken forms.[2] A potential connection with a Proto-Celtic *dros-man, giving Old Irish druimm (“back, ridge”), is unclear.
- **Latin · Etymology 2** · 来自 [dorsum](https://en.wiktionary.org/wiki/dorsum)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 267. `lamin` · order 230 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lāmina` · coreImage 薄层·层片 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [lamina](https://en.wiktionary.org/wiki/lamina)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [lamina](https://en.wiktionary.org/wiki/lamina)
> Uncertain; possibly from Proto-Indo-European *stelh₃- (“broad, to broaden”).[1] See lātus, latus.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 268. `mont` · order 231 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `mons / montis` · coreImage 山峦·峰 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [mons](https://en.wiktionary.org/wiki/mons) · [montis](https://en.wiktionary.org/wiki/montis)
- **机器说明** Latin 部分为屈折形，词源指向 mōns
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [mons](https://en.wiktionary.org/wiki/mons)
> Etymology tree
>
> Proto-Indo-European *men-
>
> Proto-Indo-European *-tós
>
> Proto-Indo-European *-is
>
> Proto-Indo-European *-tis
>
> Proto-Indo-European *móntis
> Proto-Italic *monts
> Latin mōns
>
> From Proto-Italic *monts, from Proto-Indo-European *món-tis, from the root *men- (“to stand out, to tower”).[1] Compare Proto-Celtic *moniyos.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 269. `phos` · order 232 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `φῶς / φωτός` · coreImage 光·照亮 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [φῶς](https://en.wiktionary.org/wiki/%CF%86%E1%BF%B6%CF%82) · [φώς](https://en.wiktionary.org/wiki/%CF%86%CF%8E%CF%82) · [φωτός](https://en.wiktionary.org/wiki/%CF%86%CF%89%CF%84%CF%8C%CF%82)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 φῶς / φώς
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [φῶς](https://en.wiktionary.org/wiki/%CF%86%E1%BF%B6%CF%82)
> Contracted from φάος (pháos). After the contraction, the original s-stem was changed into a t-stem φωτ- (phōt-), following ἔρως (érōs), stem ἐρωτ- (erōt-) and χρώς (khrṓs), stem χρωτ- (khrōt-).[1]
- **Ancient Greek · Etymology** · 来自 [φώς](https://en.wiktionary.org/wiki/%CF%86%CF%8E%CF%82)
> Inherited from Proto-Hellenic *pʰṓs, probably from Proto-Indo-European *bʰeh₂- (“to shine”).
>
> According to Brugmann-Delbrück[1], from either *bʰeh₂-os (originally s-stem, see φάος (pháos)) or *bʰoh₂-ts. Compare Phrygian βας (bas, “god Bas”), from *bʰeh₂-ts.[2][3]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 270. `hydr` · order 233 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὕδωρ / ὕδρα` · coreImage 水·洪流 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ὕδωρ](https://en.wiktionary.org/wiki/%E1%BD%95%CE%B4%CF%89%CF%81) · [ὕδρα](https://en.wiktionary.org/wiki/%E1%BD%95%CE%B4%CF%81%CE%B1)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὕδωρ](https://en.wiktionary.org/wiki/%E1%BD%95%CE%B4%CF%89%CF%81)
> From Proto-Hellenic *údōr, from Proto-Indo-European *wódr̥ (genitive *wednós (“of water”)), with ω (ō) from the plural), from the root *wed- (whence also ῡ̔́ω (hū́ō, “to water, to let rain, to rain”)).
>
> Cognates include Latin unda, Sanskrit उ॒दन्॑ (udán), Hittite 𒉿𒀀𒋻 (wa-a-tar /⁠wātar⁠/), Old Armenian գետ (get, “river”), Gothic 𐍅𐌰𐍄𐍉 (watō), Old Church Slavonic вода (voda), Old English wæter (English water), and Albanian ujë.
- **Ancient Greek · Etymology** · 来自 [ὕδρα](https://en.wiktionary.org/wiki/%E1%BD%95%CE%B4%CF%81%CE%B1)
> Etymology tree
>
> Proto-Indo-European *wed-
>
> Proto-Indo-European *-rós
>
> Proto-Indo-European *udrós
> Proto-Indo-European *udréh₂
> Proto-Hellenic *údrā
> Ancient Greek ὕδρα
>
> From Proto-Hellenic *údrā, from Proto-Indo-European *udréh₂, the feminine form of *udrós, from the root *wed-. See also Mycenaean Greek 𐀄𐀈𐀫 (u-do-ro). Cognate with English otter and Sanskrit उद्र (udrá), Czech vydra, Russian вы́дра (výdra), Lithuanian ūdra, Latin lutra.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 271. `cal` · order 234 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `caleo / calor` · coreImage 灼热·暖 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [caleo](https://en.wiktionary.org/wiki/caleo) · [calor](https://en.wiktionary.org/wiki/calor)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [caleo](https://en.wiktionary.org/wiki/caleo)
> Etymology tree
>
> Proto-Indo-European *ḱleh₁-
>
> Proto-Indo-European *-éh₁ti
>
> Proto-Indo-European *ḱl̥h₁éh₁yeti
> Proto-Italic *kalēō
> Latin caleō
>
> Inherited from Proto-Italic *kalēō, from Proto-Indo-European *ḱleh₁- (“to be hot”). Compare Proto-Indo-Iranian *ćarHáts, whence Sanskrit शरद् (śarad, “autumn”) and Persian سال (sâl, “year”), as well as Latvian silts (“warm”) and Welsh clyd (“id”).[1]
- **Latin · Etymology** · 来自 [calor](https://en.wiktionary.org/wiki/calor)
> From caleō (“to be warm, hot”) + -or.
- **同形互指** cal(calo 呼唤·召集) —— 见 cal-call ｜ cal(καλός 美丽·华美) —— 见 cal-beautiful
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 272. `cal-beautiful` · order 234 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `καλός / κάλλος / κάλλιστος` · coreImage 美丽·华美 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [καλός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BB%CF%8C%CF%82) · [κάλλος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%BF%CF%82) · [κάλλιστος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%B9%CF%83%CF%84%CE%BF%CF%82)
- **既有疑问** 待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源
- **Ancient Greek · Etymology** · 来自 [καλός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CE%BB%CF%8C%CF%82)
> From Proto-Hellenic *kalwós, probably from Proto-Indo-European *kal-wo-s, formed from *kal- (“beautiful”).[1]
>
> Cognate with Sanskrit कल्य (kalya), Sanskrit क॒ल्याण॑ (kalyā́ṇa), Albanian kolmë. Note also Proto-Germanic *haliþaz (“hero”).
- **Ancient Greek · Etymology** · 来自 [κάλλος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%BF%CF%82)
> From κᾰλός (kălós, “good, beautiful, noble”).
- **Ancient Greek · Etymology** · 来自 [κάλλιστος](https://en.wiktionary.org/wiki/%CE%BA%CE%AC%CE%BB%CE%BB%CE%B9%CF%83%CF%84%CE%BF%CF%82)
> From κᾱ̆λός (kā̆lós) +‎ -ιστος (-istos).
- **同形互指** cal(caleo 灼热·暖) —— 见 cal ｜ cal(calo 呼唤·召集) —— 见 cal-call
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 273. `cal-call` · order 234 · 说·称呼 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `calo` · coreImage 呼唤·召集 · family `speech-naming`
- **抓取** 已取到主语言词源 · 来源 [calo](https://en.wiktionary.org/wiki/calo)
- **既有疑问** 待 B 核验
- **Latin · Etymology 1** · 来自 [calo](https://en.wiktionary.org/wiki/calo)
> From Proto-Italic *kalō, from Proto-Indo-European *kelh₁- (“to call, shout”).[1]
>
> Cognate with Latin clāmō, clārus, classis, concilium, Ancient Greek καλέω (kaléō), Old English hlōwan (“to make a loud noise, roar, bellow”) (whence English low (“to moo”)). Another possible cognate is Proto-Slavic *kolkolъ (“bell”).
- **Latin · Etymology 2** · 来自 [calo](https://en.wiktionary.org/wiki/calo)
> Unknown.[1] One possibility is a substrate.
- **Latin · Etymology 3** · 来自 [calo](https://en.wiktionary.org/wiki/calo)
> See the etymology of the corresponding lemma form.
- **同形互指** cal(caleo 灼热·暖) —— 见 cal ｜ cal(καλός 美丽·华美) —— 见 cal-beautiful
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 274. `col` · order 235 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `colo / cultus` · coreImage 耕作·栖居 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [colo](https://en.wiktionary.org/wiki/colo) · [cultus](https://en.wiktionary.org/wiki/cultus)
- **既有疑问** 待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源
- **Latin · Etymology 1** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Proto-Indo-European *kʷelh₁-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *kʷélh₁eti
> Proto-Italic *kʷelō
> Latin colō
>
> From Proto-Italic *kʷelō, from Proto-Indo-European *kʷelh₁- (“to move, to turn (around), to revolve around, and therefore to sojourn, to dwell”).[1] The same root also gave in-quil-īnus (“inhabitant”) and anculus (“servant”).
>
> Cognates include Ancient Greek πέλω (pélō), πόλος (pólos), τέλλω (téllō), τέλος (télos), τῆλε (têle), πάλαι (pálai), κύκλος (kúklos), Sanskrit चरति (cárati), English wheel, Russian колесо́ (kolesó).
- **Latin · Etymology 2** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Latin cōlum
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin cōlō
>
> From cōlum (“colander, strainer”) + -ō.
- **Latin · Etymology 2** · 来自 [cultus](https://en.wiktionary.org/wiki/cultus)
> cultus on Latin Wikipedia
- **同形互指** col(colare 过滤·滤清) —— 见 col-strain
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 275. `col-strain` · order 235 · 变化·状态 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `colare / cōlum` · coreImage 过滤·滤清 · family `change-state`
- **抓取** 已取到主语言词源 · 来源 [colo](https://en.wiktionary.org/wiki/colo) · [colum](https://en.wiktionary.org/wiki/colum) · [colare](https://en.wiktionary.org/wiki/colare)
- **机器说明** Latin 部分为屈折形，词源指向 colō / cōlō
- **既有疑问** 待 B 核验：与 col-cultivate(colere) 是否同源
- **Latin · Etymology 1** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Proto-Indo-European *kʷelh₁-
>
> Proto-Indo-European *-eti
>
> Proto-Indo-European *kʷélh₁eti
> Proto-Italic *kʷelō
> Latin colō
>
> From Proto-Italic *kʷelō, from Proto-Indo-European *kʷelh₁- (“to move, to turn (around), to revolve around, and therefore to sojourn, to dwell”).[1] The same root also gave in-quil-īnus (“inhabitant”) and anculus (“servant”).
>
> Cognates include Ancient Greek πέλω (pélō), πόλος (pólos), τέλλω (téllō), τέλος (télos), τῆλε (têle), πάλαι (pálai), κύκλος (kúklos), Sanskrit चरति (cárati), English wheel, Russian колесо́ (kolesó).
- **Latin · Etymology 2** · 来自 [colo](https://en.wiktionary.org/wiki/colo)
> Etymology tree
>
> Latin cōlum
>
> Proto-Indo-European *-h₂
> Proto-Indo-European *-éh₂
>
> Proto-Indo-European *-yéti
>
> Proto-Indo-European *-eh₂yéti
>
> Proto-Indo-European *-h₂tiinflu.
>
> Proto-Italic *-ājō
> Proto-Italic *-āō
> Latin -ō
>
> Latin cōlō
>
> From cōlum (“colander, strainer”) + -ō.
- **Latin · Etymology 1** · 来自 [colum](https://en.wiktionary.org/wiki/colum)
> Perhaps related to quālus/quālum (“wicker basket”). No widely agreeable etymology has been suggested for either word, but compare Sanskrit चालन (cālana, “sieve, strainer”). De Vaan finds a connection with the root of quatiō (“to shake, brandish”) conceivable.[1][2]
- **Latin · Etymology 2** · 来自 [colum](https://en.wiktionary.org/wiki/colum)
> Variant form of cōlon, from κῶλον (kôlon).
- **同形互指** col(colo 耕作·栖居) —— 见 col
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 276. `lumin` · order 236 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lumen / luminis / luminare` · coreImage 光亮·照明 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [lumen](https://en.wiktionary.org/wiki/lumen) · [luminare](https://en.wiktionary.org/wiki/luminare) · [luminis](https://en.wiktionary.org/wiki/luminis)
- **机器说明** Latin 部分为屈折形，词源指向 lūmen
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [lumen](https://en.wiktionary.org/wiki/lumen)
> Etymology tree
>
> Proto-Indo-European *lewk-
>
> Proto-Indo-European *-s-
>
> Proto-Indo-European *-mn̥
>
> Proto-Indo-European *léwksmn̥
> Proto-Italic *louksmən
> Latin lūmen
>
> From Proto-Italic *louksmən, from Proto-Indo-European *léwk-s-mn̥, derived from the root *lewk- (“bright”).[1] By surface analysis, lū(x) +‎ -men.
- **Latin · Etymology 1** · 来自 [luminare](https://en.wiktionary.org/wiki/luminare)
> Etymology tree
>
> Proto-Indo-European *lewk-
>
> Proto-Indo-European *-s-
>
> Proto-Indo-European *-mn̥
>
> Proto-Indo-European *léwksmn̥
> Proto-Italic *louksmən
> Latin lūmen
>
> Proto-Indo-European *h₂el-
>
> Proto-Indo-European *-is
>
> Proto-Indo-European *h₂élisder.?
> Proto-Italic *-ālis
> Latin -ālis
> Latin -āris
>
> Latin lūmināre
>
> From lūmen (“light”) + -āris.
- **Latin · Etymology 2** · 来自 [luminare](https://en.wiktionary.org/wiki/luminare)
> See the etymology of the corresponding lemma form.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 277. `therm` · order 237 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `θέρω / θέρμη / θερμός` · coreImage 温热·暖流 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [θέρω](https://en.wiktionary.org/wiki/%CE%B8%CE%AD%CF%81%CF%89) · [θερμός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%81%CE%BC%CF%8C%CF%82) · [θέρμη](https://en.wiktionary.org/wiki/%CE%B8%CE%AD%CF%81%CE%BC%CE%B7)
- **机器说明** Ancient Greek 部分存在但无 Etymology 章节
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [θέρω](https://en.wiktionary.org/wiki/%CE%B8%CE%AD%CF%81%CF%89)
> From Proto-Hellenic *kʷʰérō, from Proto-Indo-European *gʷʰéreti, from the root *gʷʰer-.[1][2]
- **Ancient Greek · Etymology 1** · 来自 [θερμός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%81%CE%BC%CF%8C%CF%82)
> Etymology tree
>
> Proto-Indo-European *gʷʰer-
>
> Proto-Indo-European *-mos
>
> Proto-Indo-European *gʷʰermos
> Proto-Hellenic *kʷʰermós
> Ancient Greek θερμός
>
> From Proto-Hellenic *kʷʰermós, from Proto-Indo-European *gʷʰer-mo-s (“warm”), from the root *gʷʰer-.[1]
>
> Cognates include Albanian zjarr, Persian گرم (garm), Sanskrit घर्म (gharma), Old Armenian ջերմ (ǰerm), Latin formus, and Old English wearm (English warm).
- **Ancient Greek · Etymology 2** · 来自 [θερμός](https://en.wiktionary.org/wiki/%CE%B8%CE%B5%CF%81%CE%BC%CF%8C%CF%82)
> From Akkadian 𒋻𒄷 (TAR.MUŠ8 /⁠tarmuš⁠/), from Sumerian 𒋻𒄷 (TAR.MUŠ8 /⁠tarmuš⁠/). Cognate to Coptic ⲑⲁⲣⲙⲟⲩⲥ (tharmous), Aramaic תורמוסא / ܬܘܪܡܣܐ (tūrmūsā, “lupine”), Arabic تُرْمُس (turmus). (Can this(+) etymology be sourced?)
>
> An alternative theory by Stromberg (favored by Beekes) considers the word a nominalization of Etymology 1, with regular accent shift.[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 278. `nuc` · order 238 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `nux / nucis` · coreImage 果核·坚果 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [nux](https://en.wiktionary.org/wiki/nux) · [nucis](https://en.wiktionary.org/wiki/nucis)
- **机器说明** Latin 部分为屈折形，词源指向 nux
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [nux](https://en.wiktionary.org/wiki/nux)
> From Proto-Italic *knuks, from a root *knu- also found in Proto-Celtic *knūs (source of Irish cnó) and Proto-Germanic *hnuts (source of English nut). Based on the form of the nouns and the restriction of the root to Germanic, Celtic and Italic, it has been argued to be of non-Indo-European origin. De Vaan suggests that it is related to nūgae (“trifles”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 279. `ge` · order 239 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `γῆ / γαῖα / γεω-` · coreImage 大地·土地 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [γῆ](https://en.wiktionary.org/wiki/%CE%B3%E1%BF%86) · [γαῖα](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%E1%BF%96%CE%B1) · [γεω-](https://en.wiktionary.org/wiki/%CE%B3%CE%B5%CF%89-)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [γῆ](https://en.wiktionary.org/wiki/%CE%B3%E1%BF%86)
> Contraction of γαῖᾰ (gaîă), from Proto-Hellenic *gaya, from a pre-Indo-European Pre-Greek substrate. The names Δημήτηρ (Dēmḗtēr) and Ποσειδῶν (Poseidôn), and also Mycenaean Greek 𐀁𐀚𐀯𐀅𐀃𐀚 (e-ne-si-da-o-ne, “earthshaking (epithet of Poseidon)”), point to an alternative form *δᾶ (*dâ).[1]
- **Ancient Greek · Etymology** · 来自 [γαῖα](https://en.wiktionary.org/wiki/%CE%B3%CE%B1%E1%BF%96%CE%B1)
> Probably related to γῆ (gê, “earth”).[1]
- **Ancient Greek · Etymology** · 来自 [γεω-](https://en.wiktionary.org/wiki/%CE%B3%CE%B5%CF%89-)
> From γῆ (gê) +‎ -ο- (-o-), with quantitative metathesis.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 280. `lith` · order 240 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `λίθος` · coreImage 石头·岩 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [λίθος](https://en.wiktionary.org/wiki/%CE%BB%CE%AF%CE%B8%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [λίθος](https://en.wiktionary.org/wiki/%CE%BB%CE%AF%CE%B8%CE%BF%CF%82)
> Unknown.[1] Has been compared to λεῖος (leîos, “smooth”), λῑτός (lītós, “simple; plain”), Latin laedō (“to strike; to hurt”), Lithuanian slidùs (“slippery; slick”), (Can this(+) etymology be sourced?) Proto-Balto-Slavic *ledús (“ice”).[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 281. `zo` · order 241 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ζῶ / ζῷον` · coreImage 动物·生灵 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ζῶ](https://en.wiktionary.org/wiki/%CE%B6%E1%BF%B6) · [ζῷον](https://en.wiktionary.org/wiki/%CE%B6%E1%BF%B7%CE%BF%CE%BD)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ζῶ](https://en.wiktionary.org/wiki/%CE%B6%E1%BF%B6)
> Contracted from ζώω (zṓō), from Proto-Hellenic *d͏̌ṓwō, from *gʷyṓwō, from Proto-Indo-European *gʷyéh₃woh₂. Doublet of βῐόω (bĭóō).[1]
- **Ancient Greek · Etymology** · 来自 [ζῷον](https://en.wiktionary.org/wiki/%CE%B6%E1%BF%B7%CE%BF%CE%BD)
> Etymology tree
>
> Proto-Indo-European *gʷeyh₃-
> Proto-Indo-European *gʷyéh₃-w-os
> Proto-Hellenic *d͏̌ōwós
> Ancient Greek ζωός (zōós)
> Ancient Greek ζώς (zṓs)
>
> Proto-Indo-European *-is
> Proto-Indo-European *-yom
> Proto-Hellenic *-yon
> Ancient Greek -ῐον (-ĭon)
>
> Ancient Greek ζώῐ̈ον (zṓĭ̈on)
> Ancient Greek ζῷον
>
> From earlier ζώῐ̈ον (zṓĭ̈on), from ζώς (zṓs, “living”, contracted from ζωός (zōós)) +‎ -ῐον (-ĭon, diminutive suffix).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 282. `carp` · order 242 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `καρπός` · coreImage 果实·收成 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
- **既有疑问** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **Ancient Greek · Etymology 1** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> From Proto-Hellenic *kərpós or *karpós, from Proto-Indo-European *kerp- (“pluck, harvest”), though debated whether via inheritance or borrowing from a different Indo-European branch due to the problematic α (a) in the Greek form.[1] Compare Proto-Germanic *harbistaz (“harvest, autumn”), Proto-Slavic *čerpti (“to scoop, draw”) and Latin carpō (“to pick”), as well as Ancient Greek κείρω (keírō, “to cut off”). More at Etymology 2 below.
>
> Cognate with Mycenaean Greek 𐀏𐀡 (ka-po).
- **Ancient Greek · Etymology 2** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> Uncertain. Perhaps from a Proto-Indo-European *kʷerp- (“to turn”), and related to Proto-Germanic *hwerbaną (“to turn”) (whence English wharf). Other theories take the origin to be the same as that of Etymology 1.[3]
- **同形互指** carp(καρπός 手腕·腕) —— 见 carp-wrist
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 283. `carp-wrist` · order 242 · 结构·身体 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `καρπός` · coreImage 手腕·腕 · family `structure-body`
- **抓取** 已取到主语言词源 · 来源 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
- **既有疑问** 待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词
- **Ancient Greek · Etymology 1** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> From Proto-Hellenic *kərpós or *karpós, from Proto-Indo-European *kerp- (“pluck, harvest”), though debated whether via inheritance or borrowing from a different Indo-European branch due to the problematic α (a) in the Greek form.[1] Compare Proto-Germanic *harbistaz (“harvest, autumn”), Proto-Slavic *čerpti (“to scoop, draw”) and Latin carpō (“to pick”), as well as Ancient Greek κείρω (keírō, “to cut off”). More at Etymology 2 below.
>
> Cognate with Mycenaean Greek 𐀏𐀡 (ka-po).
- **Ancient Greek · Etymology 2** · 来自 [καρπός](https://en.wiktionary.org/wiki/%CE%BA%CE%B1%CF%81%CF%80%CF%8C%CF%82)
> Uncertain. Perhaps from a Proto-Indo-European *kʷerp- (“to turn”), and related to Proto-Germanic *hwerbaną (“to turn”) (whence English wharf). Other theories take the origin to be the same as that of Etymology 1.[3]
- **同形互指** carp(καρπός 果实·收成) —— 见 carp
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 284. `gran` · order 243 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `grānum` · coreImage 谷粒·颗粒 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [granum](https://en.wiktionary.org/wiki/granum)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [granum](https://en.wiktionary.org/wiki/granum)
> Etymology tree
>
> Proto-Indo-European *ǵerh₂-
>
> Proto-Indo-European *-nós
>
> Proto-Indo-European *ǵr̥h₂nósnom.
> Proto-Indo-European *ǵr̥h₂nóm
> Proto-Italic *grānom
> Latin grānum
>
> Inherited from Proto-Italic *grānom,[1] from Proto-Indo-European *ǵr̥h₂nóm.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 285. `heli` · order 244 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἥλιος` · coreImage 太阳·日光 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ἥλιος](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%BB%CE%B9%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἥλιος](https://en.wiktionary.org/wiki/%E1%BC%A5%CE%BB%CE%B9%CE%BF%CF%82)
> From Proto-Hellenic *hāwélios, from a pre-Hellenic or later Proto-Indo-European *sāwélios, from Proto-Indo-European *sóh₂wl̥.[1] Cognate with Old Church Slavonic слъньце (slŭnĭce), Latin sol, Sanskrit सूर॑ (sū́ra), सूर्य॑ (sū́rya), स्व॑र् (svàr), Avestan 𐬵𐬎𐬎𐬀𐬭 (huuar), Persian خور (xwar).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 286. `anth` · order 245 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ἀνθέω / ἄνθος / ἄνθησις` · coreImage 花朵·绽放 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ἀνθέω](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BD%CE%B8%CE%AD%CF%89) · [ἄνθος](https://en.wiktionary.org/wiki/%E1%BC%84%CE%BD%CE%B8%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ἀνθέω](https://en.wiktionary.org/wiki/%E1%BC%80%CE%BD%CE%B8%CE%AD%CF%89)
> From ᾰ̓́νθος (ắnthos) +‎ -έω (-éō).
- **Ancient Greek · Etymology 1** · 来自 [ἄνθος](https://en.wiktionary.org/wiki/%E1%BC%84%CE%BD%CE%B8%CE%BF%CF%82)
> From Proto-Hellenic *ántʰos, from Proto-Indo-European *h₂éndʰos. Cognate with Vedic Sanskrit अन्धस् (ándhas, “Soma, grass, herb”), Albanian endë, Old Armenian անդ (and, “field”), possibly Old Frisian åndul.[1]
- **Ancient Greek · Etymology 2** · 来自 [ἄνθος](https://en.wiktionary.org/wiki/%E1%BC%84%CE%BD%CE%B8%CE%BF%CF%82)
> —
> —
> — This etymology is missing or incomplete. Please add to it, or discuss it at the Etymology scriptorium.
> Particularly: “Not mentioned by Beekes. Vague resemblance to Proto-Indo-European *h₂énh₂ts (“duck”), though formally impossible to connect to this form. Semantic extension of the "flower" sense of Etymology 1?”
> —
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 287. `cry` · order 246 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κρύος` · coreImage 严寒·冰冻 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [κρύος](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%8D%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κρύος](https://en.wiktionary.org/wiki/%CE%BA%CF%81%CF%8D%CE%BF%CF%82)
> Uncertain. Traditionally derived from Proto-Indo-European *krews- (“to freeze, harden”) and cognate with Latin crusta, but according to Beekes, the word could alternatively derive from Proto-Indo-European *krewh₂-mo-s (“wound blood”) based on the derivative κρυμός (krumós, “frost”) (though this theory is semantically less convincing). For the former case, compare Tocharian B kuraś, krośce (“cold”), Latvian kruvesis, perhaps Ukrainian крига (kryha, “ice”) and Old English hruse (“surface”); for the latter, compare Avestan 𐬑𐬭𐬏𐬨𐬀 (xrūma, “horrible”). See also κρύσταλλος (krústallos, “ice; rock crystal”) (which Beekes considers Pre-Greek).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 288. `greg` · order 247 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `grex / gregis` · coreImage 畜群·聚集 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [grex](https://en.wiktionary.org/wiki/grex) · [gregis](https://en.wiktionary.org/wiki/gregis)
- **机器说明** Latin 部分为屈折形，词源指向 grex
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [grex](https://en.wiktionary.org/wiki/grex)
> Uncertain.
>
> De Vaan 2008 reconstructs Proto-Italic *gʷregs and Proto-Indo-European *gʷreg- (“group, herd”), and assumes it is cognate to Khotanese [script needed] (haṃ-grīs, “to gather, assemble”).[1] A variant form of the same root, *g(ʷ)reg(ʷ)-, may possibly be the source of Ancient Greek γάργαρα (gárgara, “heaps, lots (of people, etc.)”) and Lithuanian gùrguolė (“mass; crowd”) and gurgulỹs (“chaos; confusion”).[2][1] In contrast, Beekes views the Greek and Lithuanian terms as independent onomatopoeic formations, not cognates of each other.[3]
>
> Matasović 2009 alternatively reconstructs Proto-Indo-European *greg- (“group, herd”), suggesting this comes from Proto-Indo-European *ger- or Proto-Indo-European *h₂ger- (“gather”).[4] This reconstruction is based on treating grex and γάργαρα (gárgara) as cognates to Welsh gre (“herd”) and Old Irish graig (“horses”), from Proto-Celtic *gregi-:[4] this cannot be inherited from a root starting with *gʷr-, since that would yield Proto-Celtic *br- (as in Proto-Celtic *brātus). However, it is debated whether the Celtic terms are cognate to[4] or borrowed from Latin grex.[1][2] Schrijver considers a connection with *h₂ger- doubtful but not compl
> …（截断；完整引文见来源页）
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 289. `osm` · order 248 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὀσμή / ὄσμησις` · coreImage 气味·嗅 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ὀσμή](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CE%BC%CE%AE)
- **既有疑问** 待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源
- **Ancient Greek · Etymology** · 来自 [ὀσμή](https://en.wiktionary.org/wiki/%E1%BD%80%CF%83%CE%BC%CE%AE)
> From ὄζω (ózō, “to smell”) +‎ -μή (-mḗ).[1]
- **同形互指** osm(ὠσμός 推压·冲击) —— 见 osm-push
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 290. `osm-push` · order 248 · 运动·力量 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὠσμός` · coreImage 推压·冲击 · family `movement-force`
- **抓取** 已取到主语言词源 · 来源 [ὠσμός](https://en.wiktionary.org/wiki/%E1%BD%A0%CF%83%CE%BC%CF%8C%CF%82)
- **既有疑问** 待 B 核验：与 osm-odor(ὀσμή) 异源
- **Ancient Greek · Etymology** · 来自 [ὠσμός](https://en.wiktionary.org/wiki/%E1%BD%A0%CF%83%CE%BC%CF%8C%CF%82)
> From ὠθέω (ōthéō, “to push”) +‎ -μός (-mós).
- **同形互指** osm(ὀσμή 气味·嗅) —— 见 osm
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 291. `my` · order 249 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μῦς, μυός (mûs, muós), μυών` · coreImage 老鼠·鼠 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [μῦς](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%A6%CF%82) · [μυών](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8E%CE%BD) · [μυός](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8C%CF%82)
- **机器说明** Ancient Greek 部分为屈折形，词源指向 μῦς
- **既有疑问** 待 B 核验：与 my-shut(Greek muō) 异源
- **Ancient Greek · Etymology** · 来自 [μῦς](https://en.wiktionary.org/wiki/%CE%BC%E1%BF%A6%CF%82)
> From Proto-Hellenic *mū́s, from Proto-Indo-European *múHs (“mouse”). Cognates include Latin mūs, Sanskrit मूष् (mū́ṣ), Old Armenian մուկն (mukn) and Old English mūs (English mouse).[1]
- **Ancient Greek · Etymology** · 来自 [μυών](https://en.wiktionary.org/wiki/%CE%BC%CF%85%CF%8E%CE%BD)
> From μῦς (mûs) +‎ -ών (-ṓn).
- **同形互指** my(μύω 闭眼·眯合) —— 见 my-shut
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 292. `my-shut` · order 249 · 看·出现 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μύω / μύσις` · coreImage 闭眼·眯合 · family `sight-appearance`
- **抓取** 已取到主语言词源 · 来源 [μύω](https://en.wiktionary.org/wiki/%CE%BC%CF%8D%CF%89)
- **既有疑问** 待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源
- **Ancient Greek · Etymology** · 来自 [μύω](https://en.wiktionary.org/wiki/%CE%BC%CF%8D%CF%89)
> From Proto-Indo-European *mewH-ye-, from *mewH- (“to shut”); cognate with Latin mutus, Sanskrit मूक (mū́ka, “mute”). Alternatively, from Proto-Indo-European *mews-ye-, from *mews- (“to shut”), and cognate with Palaic [script needed] (muš-, “to satiate oneself”), though this is semantically unconvincing.[1]
- **同形互指** my(my 老鼠·鼠) —— 见 my
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 293. `lun` · order 250 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lūna` · coreImage 月亮·月光 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [luna](https://en.wiktionary.org/wiki/luna)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [luna](https://en.wiktionary.org/wiki/luna)
> From Proto-Italic *louksnā, from Proto-Indo-European *lówksneh₂, which is derived from Proto-Indo-European *lewk-. By surface analysis, lūx +‎ -na.
>
> Cognates include Proto-Slavic *luna.
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 294. `magnet` · order 251 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μάγνης` · coreImage 磁石·吸引 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [μάγνης](https://en.wiktionary.org/wiki/%CE%BC%CE%AC%CE%B3%CE%BD%CE%B7%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μάγνης](https://en.wiktionary.org/wiki/%CE%BC%CE%AC%CE%B3%CE%BD%CE%B7%CF%82)
> From Μάγνης (Mágnēs).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 295. `ophi` · order 252 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `ὄφις` · coreImage 蛇·蜿蜒 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [ὄφις](https://en.wiktionary.org/wiki/%E1%BD%84%CF%86%CE%B9%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [ὄφις](https://en.wiktionary.org/wiki/%E1%BD%84%CF%86%CE%B9%CF%82)
> From Proto-Hellenic *ókʷʰis, from Proto-Indo-European *h₁ógʷʰis (“snake”). Cognates include Sanskrit अहि॑ (áhi), Avestan 𐬀𐬲𐬌 (aži), Old Armenian իժ (iž), and English ask (“eft; newt; lizard”).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 296. `lapid` · order 253 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `lapis / lapidis` · coreImage 石头·宝石 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [lapis](https://en.wiktionary.org/wiki/lapis) · [lapidis](https://en.wiktionary.org/wiki/lapidis)
- **机器说明** Latin 部分为屈折形，词源指向 lapis
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [lapis](https://en.wiktionary.org/wiki/lapis)
> From Proto-Italic *lapets. May be connected with Ancient Greek λέπας (lépas, “bare rock, crag”), either from Proto-Indo-European *lep- (“to peel”) (compare secō, saxum; rumpō, rupēs) or, more likely, a Mediterranean substrate language.[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 297. `pan` · order 254 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `pānis` · coreImage 面包·食粮 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [panis](https://en.wiktionary.org/wiki/panis)
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [panis](https://en.wiktionary.org/wiki/panis)
> Of uncertain origin. Usually explained as a derivation of Proto-Indo-European *peh₂- (“to graze”), via earlier Proto-Italic *pāstnis (compare pāstillus (“cake, pastille”) and supine pāstum). However, compare pānus, pānicum (“ear of millet”).[1]
>
> pānēs (loaves)
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 298. `copr` · order 255 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `κόπρος` · coreImage 粪肥·腐殖 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [κόπρος](https://en.wiktionary.org/wiki/%CE%BA%CF%8C%CF%80%CF%81%CE%BF%CF%82)
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [κόπρος](https://en.wiktionary.org/wiki/%CE%BA%CF%8C%CF%80%CF%81%CE%BF%CF%82)
> From Proto-Indo-European *ḱókʷ-ro-s, thematicized from *ḱókʷr̥ (“excrement”). Cognates include Old Irish cechar (“quagmire, slough, bog”), Sanskrit शकृत् (śakṛt, “dung”), and Lithuanian šiknà (“arse”), ši̇̀kti (“defecate”).[1]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 299. `hort` · order 256 · 自然 · 扩容

- **草稿断言** sourceLang `Latin` · originForm `hortus / horti` · coreImage 园圃·庭园 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [hortus](https://en.wiktionary.org/wiki/hortus) · [horti](https://en.wiktionary.org/wiki/horti)
- **机器说明** Latin 部分为屈折形，词源指向 hortus
- **既有疑问** 待 B 核验
- **Latin · Etymology** · 来自 [hortus](https://en.wiktionary.org/wiki/hortus)
> From Proto-Italic *hortos, from Proto-Indo-European *ǵʰórtos.[1] Cognate with Oscan 𐌇𐌞𐌓𐌆 (húrz), Ancient Greek χόρτος (khórtos).
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

### 300. `metall` · order 257 · 自然 · 扩容

- **草稿断言** sourceLang `Ancient Greek` · originForm `μέταλλον / μεταλλικός` · coreImage 矿藏·金属 · family `nature`
- **抓取** 已取到主语言词源 · 来源 [μέταλλον](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%84%CE%B1%CE%BB%CE%BB%CE%BF%CE%BD) · [μεταλλικός](https://en.wiktionary.org/wiki/%CE%BC%CE%B5%CF%84%CE%B1%CE%BB%CE%BB%CE%B9%CE%BA%CF%8C%CF%82)
- **机器说明** Greek 部分存在但无 Etymology 章节
- **既有疑问** 待 B 核验
- **Ancient Greek · Etymology** · 来自 [μέταλλον](https://en.wiktionary.org/wiki/%CE%BC%CE%AD%CF%84%CE%B1%CE%BB%CE%BB%CE%BF%CE%BD)
> Likely from Pre-Greek because of the presence of -αλλ- (-all-).[1]
>
> Traditionally explained by grammarians as a deverbal from μετᾰλλᾰ́ω (metăllắō, “to seek out”), as if from μέτ- (mét-, “next”) +‎ ᾰ̓́λλος (ắllos, “another”) +‎ -ᾰ́ω (-ắō), but Frisk finds the semantic connection very tenuous, and points out that the verb could simply be a later derivation.[2]
- **同形互指** —
- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________

---

*由 `scripts/render-root-evidence.ts` 生成；引文抽取自 `scripts/fetch-root-etymology.ts` 的页面缓存。*
