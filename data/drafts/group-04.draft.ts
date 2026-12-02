import type { DraftGroup } from '../../scripts/draft-types';

/**
 * D15 M4 wave-1 组草稿 group-02：voc（呼唤·声音）· nom（命名 nōmen）·
 * nom-law（法则·秩序 νόμος）· ora（嘴·恳求）· loq（说话 loquī）——
 * M4 wave-1 台账切片（25 词，5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125）：本文件是**第一步草稿**（ai 语义），机械字段
 * （IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由组装器按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance
 * 不得出现在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 同形异义分家（本组最易错，按 coreImage 严格分流）：
 *  - nom 与 nom-law 共享 order 19 且同写 nom，但异源：nom 只收拉丁
 *    nōmen「名字」族（nominate/nominal/nomenclature/ignominy/misnomer）；
 *    nom-law 只收希腊 νόμος「法则」族（autonomy/antinomy/anomie/taxonomy/
 *    nomothetic）——νόμος 义词绝不写入 nom，nōmen 义词绝不写入 nom-law，
 *    两族互不作 cognates（见 RootDefinition.homographs）。
 *  - loq 池 0（冻结拼写 loq 无候选行命中），5 词全部 Claude 依 originForm
 *    loquī 补：现在时词干 loqu-(eloquent/loquacious) 与分词词干 locūt-
 *    (elocution/circumlocution/interlocutor) 两形并存，分解一律回指同一
 *    originForm loquī（stemVariant: 'participle' 标记 locūt- 变体）。
 *  - ora 本批 5 词均落在 ōrāre「恳求·讲话」一支；冻结根中 ōs(嘴) 与
 *    ōrāre 的派生关系仍待核验（RootDefinition.verificationNote）。
 *
 * cognates 硬边界：仅限已落盘词表（batch1 15 + spect 5 + 组批次 50 = 70 词）
 * surface + 本组 25 词 surface。本组 5 根在已落盘表中均无同根词，故各词
 * cognates 取本根组内其余 4 词，不跨根、不越池。
 *
 * provenance 诚实标注：surface/pos/cefr 沿用 M4 wave-1 台账（Claude 估计，
 * ai-draft）；gloss / 例句 / 搭配 / 助记 / 解析 / 记忆为 Claude 教学语义起草；
 * frequencyRank / difficulty 按词频常识估填，**无权威源**。
 */

/** voc 根 5 词（本根同根对照池；顺序 = 台账顺序） */
const VOC_COGNATES = ['advocate', 'equivocal', 'evocative', 'revocation', 'vociferous'] as const;
/** nom（nōmen 命名）根 5 词——不含 nom-law 的 νόμος 族 */
const NOM_COGNATES = ['nominate', 'nominal', 'nomenclature', 'ignominy', 'misnomer'] as const;
/** nom-law（νόμος 法则）根 5 词——不含 nom 的 nōmen 族 */
const NOM_LAW_COGNATES = ['autonomy', 'antinomy', 'anomie', 'taxonomy', 'nomothetic'] as const;
/** ora（ōrāre 恳求·讲话）根 5 词 */
const ORA_COGNATES = ['oracle', 'oration', 'orator', 'inexorable', 'oratory'] as const;
/** loq（loquī 说话）根 5 词 */
const LOQ_COGNATES = ['eloquent', 'loquacious', 'elocution', 'circumlocution', 'interlocutor'] as const;

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-04',
  drafts: [
    // ───────────────────────── voc（order 18，召唤·发声） ─────────────────────────
    {
      rootId: 'voc',
      words: [
        {
          surface: 'advocate',
          pos: 'v',
          cefr: 'B2',
          gloss: '提倡，拥护；为……辩护',
          decomposition: [
            { form: 'ad', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '向·朝向' },
            {
              form: 'voc',
              lemma: 'vocāre',
              type: 'root',
              lang: 'latin',
              coreImage: '召唤·发声',
            },
            { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
          ],
          morphemeGloss:
            'ad-(向) + voc(召唤) + -ate(动词)：把人朝某个主张召唤过去、站到它一边 → 提倡、拥护、为……辩护',
          mnemonic:
            'ad(朝向) + voc(召唤)：别人喊「谁来支持这个提案」，你举手走过去站到提案一边——advocate 提倡、拥护',
          examples: [
            {
              en: 'Public health experts advocate a simpler reporting system for small rural clinics.',
              zh: '公共卫生专家提倡为小型乡村诊所采用更简便的报告制度。',
            },
          ],
          collocations: ['advocate a ban on', 'advocate for the residents', 'openly advocate'],
          synonyms: ['champion', 'support', 'endorse'],
          antonyms: ['oppose', 'denounce'],
          cognates: VOC_COGNATES.filter((s) => s !== 'advocate'),
          irregularities: [
            'root-teaching-required：advocate 是 voc 的 B2 高频教学锚点——ad-(向) + voc(召唤) 本义「为某主张把人召唤过来」，现代义「提倡、拥护」直接保留 vocāre 的召唤意象，学生从「谁来支持」的场景即可反推 voc。',
            'advocate 兼具动词与名词两词性（动词「提倡」、名词「提倡者」）；台账冻结为 v，教学按动词义展开，名词义留作扩展。',
          ],
          frequencyRank: 6000,
          difficulty: 1,
        },
        {
          surface: 'equivocal',
          pos: 'adj',
          cefr: 'C1',
          gloss: '模棱两可的，含糊其辞的',
          decomposition: [
            {
              form: 'equi',
              lemma: 'aequi-',
              type: 'prefix',
              lang: 'latin',
              coreImage: '相等·两边',
            },
            {
              form: 'voc',
              lemma: 'vox, vocis',
              type: 'root',
              lang: 'latin',
              coreImage: '召唤·发声',
            },
            { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '……的' },
          ],
          morphemeGloss:
            'equi-(相等) + voc(声音，vox) + -al(……的)：两种解释的声音一样大、分不出哪边更响 → 模棱两可的、含糊其辞的',
          mnemonic:
            'equi(相等) + voc(声音)：正反两方说话一样大声，听不出倾向——the minister gave an equivocal answer 闪烁其词的回答',
          examples: [
            {
              en: 'The regulator gave an equivocal answer that left both investors and campaigners unsatisfied.',
              zh: '监管机构给出了模棱两可的答复，投资者与倡导者双方都不满意。',
            },
          ],
          collocations: [
            'an equivocal reply',
            'equivocal about the terms',
            'remain equivocal',
          ],
          synonyms: ['ambiguous', 'vague', 'noncommittal'],
          antonyms: ['unequivocal', 'explicit'],
          cognates: VOC_COGNATES.filter((s) => s !== 'equivocal'),
          irregularities: [
            '词根链：equi-(相等) + voc(声音，vox, vocis)，字面「两种解释的声音一样大」= 哪边都说得通 → 模棱两可；voc 在此回指 originForm 的 vox, vocis 一支。',
            '词尾待核：-al 与拉丁 aequivocus 的对应关系（-ālis 还是希腊 -φωνος 的拉丁化形态）存疑，待证据层 Wiktionary 引文核验后再定；不影响 voc 词根归属。',
          ],
          frequencyRank: 15000,
          difficulty: 2,
        },
        {
          surface: 'evocative',
          pos: 'adj',
          cefr: 'C1',
          gloss: '唤起……的，引发回忆或情感的',
          decomposition: [
            { form: 'e', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出' },
            {
              form: 'voc',
              lemma: 'vocāre',
              type: 'root',
              lang: 'latin',
              coreImage: '召唤·发声',
            },
            {
              form: 'ative',
              lemma: '-ātīvus',
              type: 'suffix',
              lang: 'latin',
              coreImage: '具有……性质的',
            },
          ],
          morphemeGloss:
            'e-(向外) + voc(召唤) + -ative(具有……性质的)：能把回忆或情感从心里召唤出来的 → 唤起……的、引发联想的',
          mnemonic:
            'e(出来) + voc(召唤)：一段旋律把尘封的记忆从心里「召唤」出来——an evocative photograph 令人睹物思人的照片',
          examples: [
            {
              en: 'The smell of wet pine was so evocative that it carried her straight back to childhood.',
              zh: '湿润松木的气味如此勾人回忆，让她瞬间回到了童年。',
            },
          ],
          collocations: ['an evocative image', 'evocative of childhood', 'quietly evocative'],
          synonyms: ['poignant', 'expressive', 'reminiscent'],
          cognates: VOC_COGNATES.filter((s) => s !== 'evocative'),
          irregularities: [
            '词根链：e-(= ex- 向外) + voc(召唤) + -ative，ēvocāre「唤出来」→ 能把回忆、情感召唤出来的；voc 回指 originForm vocāre 一支。',
          ],
          frequencyRank: 14000,
          difficulty: 2,
        },
        {
          surface: 'revocation',
          pos: 'n',
          cefr: 'C1',
          gloss: '撤销，废除（法令、许可、资格）',
          decomposition: [
            { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·反' },
            {
              form: 'voc',
              lemma: 'vocāre',
              type: 'root',
              lang: 'latin',
              coreImage: '召唤·发声',
            },
            {
              form: 'ation',
              lemma: '-ātiō',
              type: 'suffix',
              lang: 'latin',
              coreImage: '行为·结果名词',
            },
          ],
          morphemeGloss:
            're-(回、反) + voc(召唤) + -ation(行为·结果名词)：把已发出的许可或资格「召回来」的行为 → 撤销、废除',
          mnemonic:
            're(收回) + voc(召唤)：把已经给出去的执照「召回来」——the revocation of a license 吊销执照',
          examples: [
            {
              en: 'The ministry announced the immediate revocation of the clinic operating license.',
              zh: '该部宣布立即吊销这家诊所的执业许可。',
            },
          ],
          collocations: [
            'the revocation of a license',
            'face revocation',
            'threaten revocation',
          ],
          synonyms: ['withdrawal', 'cancellation', 'annulment'],
          antonyms: ['issuance', 'grant'],
          cognates: VOC_COGNATES.filter((s) => s !== 'revocation'),
          irregularities: [
            '词根链：re-(回、反) + voc(召唤) + -ation(-ātiō 行为名词)，revocāre「召回来」→ 把许可或资格收回；与已落盘 rescission(切回去) 近义但词根不同——一个用 voc 召回，一个用 scind 切回。',
          ],
          frequencyRank: 16000,
          difficulty: 2,
        },
        {
          surface: 'vociferous',
          pos: 'adj',
          cefr: 'C1',
          gloss: '喧嚷的，大声疾呼的',
          decomposition: [
            {
              form: 'voc',
              lemma: 'vox, vocis',
              type: 'root',
              lang: 'latin',
              coreImage: '召唤·发声',
            },
            {
              form: 'ifer',
              lemma: '-ferre',
              type: 'suffix',
              lang: 'latin',
              coreImage: '携带·发出',
            },
            {
              form: 'ous',
              lemma: '-osus',
              type: 'suffix',
              lang: 'latin',
              coreImage: '充满……的',
            },
          ],
          morphemeGloss:
            'voc(声音) + -ifer(-ferre 携带、发出) + -ous(充满……的)：不断把声音送出去、充满呼喊的 → 喧嚷的、大声疾呼的',
          mnemonic:
            'voc(声音) + fer(带出去)：把嗓门一路带出赛场的球迷——vociferous protest 高声抗议',
          examples: [
            {
              en: 'The committee faced vociferous objections whenever it proposed shortening the public comment period.',
              zh: '委员会每次提议缩短公众评论期，都会遭到高声反对。',
            },
          ],
          collocations: ['vociferous opposition', 'a vociferous critic', 'grow vociferous'],
          synonyms: ['loud', 'clamorous', 'outspoken'],
          antonyms: ['quiet', 'taciturn'],
          cognates: VOC_COGNATES.filter((s) => s !== 'vociferous'),
          irregularities: [
            '词根链：voc(声音) + -ifer(-ferre 携带、发出) + -ous(-osus 充满……的)，vociferārī「把声音带出去」→ 喧嚷的；-ifer 与 lucifer(光的携带者)、conifer(结球果的) 同后缀，可并列对照。',
          ],
          frequencyRank: 15500,
          difficulty: 2,
        },
      ],
      cloze: [
        {
          wordId: 'advocate',
          sentence:
            "The coalition hired a lawyer to _____ the residents' cause before the planning committee.",
        },
        {
          wordId: 'equivocal',
          sentence:
            "Because the minister's reply was deliberately _____, reporters could not tell whether the policy had been abandoned.",
        },
        {
          wordId: 'evocative',
          sentence:
            "The documentary's _____ use of old factory recordings brought the town's industrial past back to life.",
        },
        {
          wordId: 'revocation',
          sentence:
            'News of the license _____ reached passengers who had already booked seats for the holiday season.',
        },
        {
          wordId: 'vociferous',
          sentence:
            'The _____ objections from the balcony forced the chair to suspend the meeting for ten minutes.',
        },
      ],
      clozeNotes: [
        {
          wordId: 'advocate',
          translation: '该联盟聘请了一名律师，在规划委员会面前为居民的诉求辩护。',
          explanation:
            "to _____ the residents' cause 要填动词原形，hired a lawyer 与 before the planning committee 把场景限定为在正式程序中替某一方说话。advocate 由 ad-(向) + voc(召唤) + -ate(动词) 构成，字面「把人召唤到某个主张一边」，即提倡、拥护、为……辩护。defend(辩护) 可接 cause，但没有 voc 词根的「公开站台」语域，也不是本题词根目标；oppose(反对) 与 cause 的支持方向相反，故选 advocate。",
        },
        {
          wordId: 'equivocal',
          translation: '因为部长的答复故意含糊其辞，记者们无法判断该政策是否已被放弃。',
          explanation:
            'was deliberately _____ 要填形容词作表语，could not tell whether... 说明答复没有给出明确方向。equivocal 由 equi-(相等) + voc(声音) + -al(……的) 构成，字面「两种解释的声音一样大」，即模棱两可的。vague(模糊的) 侧重信息不足，equivocal 侧重两种读法都说得通、且常暗示有意回避；explicit(明确的) 与 deliberately 和 could not tell 的语境相反，故选 equivocal。',
        },
        {
          wordId: 'evocative',
          translation: '这部纪录片对旧工厂录音的唤起性运用，让小镇的工业往事重获生命。',
          explanation:
            "_____ use of old factory recordings 要填形容词修饰 use，brought the town's industrial past back to life 说明这种运用能把过去重新唤醒。evocative 由 e-(向外) + voc(召唤) + -ative(具有……性质的) 构成，即能唤起回忆或情感的。nostalgic(怀旧的) 描述情感本身而非「引发」这一功能，historical(历史的) 只说明题材、不保证唤起效果，poignant(令人心酸的) 限定了情绪方向，故选 evocative。",
        },
        {
          wordId: 'revocation',
          translation: '该航空公司执照被撤销的消息，传到了已经预订了假期航班的乘客耳中。',
          explanation:
            "the airline's license _____ 要填名词作所有格后的中心语，reached passengers who had already booked seats 说明这是一条影响已购票旅客的行政消息。revocation 由 re-(回、反) + voc(召唤) + -ation(行为名词) 构成，字面「把许可召回来」，即撤销、吊销。renewal(续期) 与 booked seats 的负面语境相反；suspension(暂停) 不等于彻底收回；approval(批准) 方向相反，故选 revocation。",
        },
        {
          wordId: 'vociferous',
          translation: '来自楼座的喧嚷反对，迫使会议主席宣布休会十分钟。',
          explanation:
            'The _____ objections 要填形容词修饰 objections，forced the chair to suspend the meeting 说明反对声大到足以打断议事。vociferous 由 voc(声音) + -ifer(-ferre 携带、发出) + -ous(充满……的) 构成，即不断把声音送出去、喧嚷的。outspoken(直言的) 评价态度而非音量，fierce(激烈的) 不含发声义，polite(礼貌的) 与 forced to suspend 的结果矛盾，故选 vociferous。',
        },
      ],
      rootMemory: {
        senses: [
          {
            sense: '召唤·站队',
            gloss: '把人或注意力召唤到某个主张一边',
            hook: 'ad(向) + voc(召唤)：喊一声就站过去的 advocate；e(出) + voc(召唤)：把回忆召唤出来的 evocative',
            words: ['advocate', 'evocative'],
          },
          {
            sense: '声音·表态',
            gloss: '声音的大小、方向与含义是否清楚',
            hook: 'equi(相等) + voc(声音)：两边声音一样大 → equivocal 模棱两可；voc(声音) + fer(发出) → vociferous 喧嚷',
            words: ['equivocal', 'vociferous'],
          },
          {
            sense: '召回来·撤销',
            gloss: '把已发出的许可或资格反向召唤回来',
            hook: 're(回) + voc(召唤)：revocation 把执照召回来 = 撤销',
            words: ['revocation'],
          },
        ],
        memoryHook:
          'vocāre「召唤」/ vox「声音」：voc 家族都在处理「把声音送出去或收回来」——送出去是 advocate 与 vociferous，收回来是 revocation，两边一样响是 equivocal，把记忆唤出来是 evocative。',
        analogies: [
          '与 ora(嘴·恳求) 对比：voc 强调「发出与召回声音」这一动作方向，ora 强调用嘴恳求、演说与神谕；advocate 是把主张召唤出来，orator 是把话说得让全场屏息。',
          '与 loq(说话) 对比：voc 带有「召唤、发声」的力度与方向，loq 只描述说话这一行为本身；vociferous 是喊出来的声音，loquacious 是停不下来的话。',
        ],
      },
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note:
          '本根 5 词语义草稿（voc，M4 wave-1 台账切片）：surface/pos/cefr 沿用台账；拆解/例句/搭配/助记/解析/记忆为 Claude 起草；frequencyRank/difficulty 为估填，无权威源',
      },
    },

    // ───────────────────────── nom（order 19，命名 nōmen） ─────────────────────────
    {
      rootId: 'nom',
      words: [
        {
          surface: 'nominate',
          pos: 'v',
          cefr: 'B2',
          gloss: '提名，任命',
          decomposition: [
            {
              form: 'nom',
              lemma: 'nōmen',
              type: 'root',
              lang: 'latin',
              coreImage: '命名',
            },
            { form: 'in', lemma: '-in-', type: 'suffix', lang: 'latin', coreImage: '词干连接' },
            { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
          ],
          morphemeGloss:
            'nom-(名字，nōmen) + -in-(词干连接) + -ate(-āre 动词化)：给某人一个名字、把他放进名单 → 提名，任命',
          mnemonic:
            'nom(名字) + -ate：把名字写进候选名单——会上「我 nominate 张三」就是把他的名字提出来',
          examples: [
            {
              en: 'The board will nominate two independent directors at the monthly meeting.',
              zh: '董事会将在月度会议上提名两名独立董事。',
            },
          ],
          collocations: ['nominate a candidate', 'be nominated for', 'nominate as chair'],
          synonyms: ['propose', 'designate', 'appoint'],
          cognates: NOM_COGNATES.filter((s) => s !== 'nominate'),
          irregularities: [
            'root-teaching-required：nominate 是 nom「命名」根的 B2 动词锚点——把 nōmen(名字) 直接动词化为「给出名字」，学生能一眼从 nominate 看到 nom，再迁移到 nominal / nomenclature；台账 origin 为 claude-fallback，池 27 被 νόμος 法则行占满、可用 0 词。',
            'nōmen 的词干为 nōmin-，故 nominate 中出现连接成分 -in-；-ate 对应拉丁 -āre 动词后缀，不承载独立词义。',
          ],
          frequencyRank: 5000,
          difficulty: 1,
        },
        {
          surface: 'nominal',
          pos: 'adj',
          cefr: 'B2',
          gloss: '名义上的，有名无实的',
          decomposition: [
            {
              form: 'nom',
              lemma: 'nōmen',
              type: 'root',
              lang: 'latin',
              coreImage: '命名',
            },
            { form: 'in', lemma: '-in-', type: 'suffix', lang: 'latin', coreImage: '词干连接' },
            { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '……的' },
          ],
          morphemeGloss:
            'nom-(名字) + -in-(词干连接) + -al(-ālis ……的)：只在名字层面成立的 → 名义上的、有名无实的',
          mnemonic:
            'nom(名字) + -inal：账单上写着 1 元，条款却另有实际价格——nominal fee 只是名义上的收费',
          examples: [
            {
              en: 'The union accepted a nominal wage increase while pressing for shorter shifts.',
              zh: '工会接受了名义上的小幅加薪，同时继续争取缩短班次。',
            },
          ],
          collocations: ['a nominal fee', 'nominal head of state', 'a nominal wage'],
          synonyms: ['token', 'symbolic', 'in name only'],
          antonyms: ['substantial', 'actual'],
          cognates: NOM_COGNATES.filter((s) => s !== 'nominal'),
          irregularities: [
            'root-teaching-required：nominal 是 nom 的 B2 形容词锚点——「只有名字、没有实质」直接来自 nōmen(名字)，把 nominate 的「给名字」翻转成「只剩名字」，同一抓手两向使用；台账 origin 为 claude-fallback，池可用 0 词（法则义行归 nom-law）。',
            'nominal 在政治语境指「名义元首」、在费用语境指「象征性」，两义共用「只有名字」这一词根义，不拆成两词。',
          ],
          frequencyRank: 7000,
          difficulty: 1,
        },
        {
          surface: 'nomenclature',
          pos: 'n',
          cefr: 'C1',
          gloss: '术语命名法；专门命名体系',
          decomposition: [
            {
              form: 'nom',
              lemma: 'nōmen',
              type: 'root',
              lang: 'latin',
              coreImage: '命名',
            },
            {
              form: 'en',
              lemma: '-en',
              type: 'suffix',
              lang: 'latin',
              coreImage: 'nōmen 的词尾',
            },
            {
              form: 'clature',
              lemma: '-clātūra',
              type: 'suffix',
              lang: 'latin',
              coreImage: '宣告·分类体系',
            },
          ],
          morphemeGloss:
            'nom-(名字，nōmen) + -en(nōmen 的词尾) + -clature(-clātūra，源自 calāre 宣告)：把名字宣告出来并整理成体系 → 术语命名法、命名体系',
          mnemonic:
            'nom(名字) + clature(体系)：化学家给每个新元素安一个名字，整张元素周期表就是一套 nomenclature',
          examples: [
            {
              en: 'The proposed nomenclature for the new materials caused a dispute between the two laboratories.',
              zh: '新命名法提案在两家实验室之间引发了争议。',
            },
          ],
          collocations: [
            'chemical nomenclature',
            'the nomenclature of',
            'standardize the nomenclature',
          ],
          synonyms: ['naming system', 'terminology'],
          cognates: NOM_COGNATES.filter((s) => s !== 'nomenclature'),
          irregularities: [
            '词根链：nomenclatura = nomen(名字) + calāre(宣告、召唤) + -ūra(结果名词)，其中 calāre 与 vocāre 同属「呼喊」意象但不同根，勿并入 voc；nom 回指 originForm nōmen。',
            '切分待核：-en 词尾与 -clature 的边界、以及 -clātūra 的确切来源，待证据层 Wiktionary 引文核验；台账 origin 为 claude-fallback，池可用 0 词。',
          ],
          frequencyRank: 13000,
          difficulty: 2,
        },
        {
          surface: 'ignominy',
          pos: 'n',
          cefr: 'C1',
          gloss: '耻辱，声名狼藉',
          decomposition: [
            {
              form: 'ig',
              lemma: 'in-',
              type: 'prefix',
              lang: 'latin',
              coreImage: '不·无',
              polysemy: 'negation',
            },
            {
              form: 'nom',
              lemma: 'nōmen',
              type: 'root',
              lang: 'latin',
              coreImage: '命名',
            },
            { form: 'iny', lemma: '-ia', type: 'suffix', lang: 'latin', coreImage: '状态名词' },
          ],
          morphemeGloss:
            'ig-(= in- 不) + nom(名字) + -iny(-ia 状态名词)：没有好名声的状态 → 耻辱、声名狼藉',
          mnemonic:
            'ig(不) + nom(名字)：名字前面被画了一道「不」——当众出丑就是 ignominy；与 ignoble(卑劣的) 共用这道「不」',
          examples: [
            {
              en: 'The inspector faced public ignominy after audit files revealed years of falsified reports.',
              zh: '审计文件暴露出多年伪造报告后，这名检查员当众蒙羞。',
            },
          ],
          collocations: ['face ignominy', 'public ignominy', 'sink into ignominy'],
          synonyms: ['disgrace', 'shame', 'dishonor'],
          antonyms: ['honor', 'esteem'],
          cognates: NOM_COGNATES.filter((s) => s !== 'ignominy'),
          irregularities: [
            '词根链：ig-(= in- 不) + nom(名字) + -iny(-ia 状态名词)，ignōminia「没有好名声」→ 耻辱；nom 回指 originForm nōmen。',
            '前缀形态待核：in- 在 nōmen 前写作 ig-（n→g 的来源存疑，或与旧词干有关），拼写细节待证据层核验；教学暂以「不 + 名字 = 没好名声」锚定，不改词根归属。',
          ],
          frequencyRank: 15000,
          difficulty: 2,
        },
        {
          surface: 'misnomer',
          pos: 'n',
          cefr: 'C1',
          gloss: '误称；用词不当',
          decomposition: [
            {
              form: 'mis',
              lemma: 'mes-（错误）',
              type: 'prefix',
              lang: 'french',
              coreImage: '错误',
            },
            {
              form: 'nom',
              lemma: 'nōmen',
              type: 'root',
              lang: 'latin',
              coreImage: '命名',
            },
            { form: 'er', lemma: '-er', type: 'suffix', lang: 'other', coreImage: '名词化' },
          ],
          morphemeGloss:
            'mis-(错误) + nom(名字) + -er(名词化)：一个起错了的名字 → 误称，用词不当',
          mnemonic:
            'mis(错) + nom(名)：把「无糖」标在含糖饮料上，名字和事实对不上——misnomer 误称',
          examples: [
            {
              en: 'Calling the software a free tool is a misnomer once the mandatory subscription is included.',
              zh: '一旦算上强制订阅费，把这款软件称作免费工具就是误称。',
            },
          ],
          collocations: [
            'something of a misnomer',
            'the term is a misnomer',
            'widely regarded as a misnomer',
          ],
          synonyms: ['misnaming', 'inaccuracy'],
          cognates: NOM_COGNATES.filter((s) => s !== 'misnomer'),
          irregularities: [
            '词根链：mis-(错误) + nom(名字) + -er(名词化)：mesnommer「起错名字」→ 误称；nom 回指 originForm nōmen。',
            '借词路径：misnomer 经古法语 mesnommer(mes- 错误 + nommer 命名 < nōmen) 于 14 世纪进入英语，末尾 -er 是法语动词词尾的残留，教学按名词化后缀处理，细节待证据层核验。',
          ],
          frequencyRank: 14500,
          difficulty: 2,
        },
      ],
      cloze: [
        {
          wordId: 'nominate',
          sentence:
            'The party leaders will _____ a career diplomat to serve as the next ambassador to the region.',
        },
        {
          wordId: 'nominal',
          sentence:
            'For a _____ fee, the museum lets teachers bring an entire class into the archive for an afternoon.',
        },
        {
          wordId: 'nomenclature',
          sentence:
            'The working group spent two meetings agreeing on the _____ before it could begin classifying the samples.',
        },
        {
          wordId: 'ignominy',
          sentence:
            "The general's public _____ was sealed when the tribunal stripped him of his rank and pension.",
        },
        {
          wordId: 'misnomer',
          sentence:
            "Calling the device a 'smart' lock is a _____: it cannot connect to any network.",
        },
      ],
      clozeNotes: [
        {
          wordId: 'nominate',
          translation: '党领导人将提名一名职业外交官出任该地区下一任大使。',
          explanation:
            'will _____ a career diplomat 要填动词原形并与 to serve as 搭配，场景是选定某人担任职务。nominate 由 nom(名字，nōmen) + -in-(词干连接) + -ate(-āre 动词化) 构成，字面「给出名字」，即提名、任命。appoint(任命) 指直接任用、不经提名环节，与 will 和 the next ambassador 的选拔语境不符；elect(选举) 需要投票主体，句中是党领导层的提名行为，故选 nominate。',
        },
        {
          wordId: 'nominal',
          translation: '凭一笔名义费用，博物馆允许教师在一个下午带整个班级进入档案室。',
          explanation:
            'For a _____ fee 要填形容词修饰 fee，lets teachers bring an entire class into the archive 提供了低价开放的语境。nominal 由 nom(名字) + -in-(词干连接) + -al(-ālis) 构成，字面「只有名字的」，即名义上的、象征性的；a nominal fee 是固定搭配。cheap(便宜的) 只说价格低，不含「名义收费、实际近乎免费」的构词线索；small(小的) 同样缺少词根抓手；huge(巨大的) 与开放语境矛盾，故选 nominal。',
        },
        {
          wordId: 'nomenclature',
          translation: '工作小组花了两次会议就命名法达成一致，之后才开始对样本进行分类。',
          explanation:
            'agreeing on the _____ before it could begin classifying the samples 要填名词，classifying the samples 说明这份「约定」是给事物定名的规则体系。nomenclature 由 nom(名字) + -en(nōmen 的词尾) + -clature(-clātūra，含 calāre 宣告) 构成，指术语命名法、命名体系。terminology(术语) 指已有术语的集合，不强调「定名规则」；classification(分类) 与空后 begin classifying 重复且不是命名行为；inventory(清单) 只是罗列，故选 nomenclature。',
        },
        {
          wordId: 'ignominy',
          translation: '当军事法庭剥夺了他的军衔与养老金，这位将军当众蒙羞的命运就此定局。',
          explanation:
            "The general's public _____ was sealed 要填名词作所有格后的中心语，the tribunal stripped him of his rank and pension 说明这是名誉层面的彻底剥夺。ignominy 由 ig-(in- 不) + nom(名字) + -iny(-ia 状态名词) 构成，字面「没有好名声」，即耻辱、声名狼藉。shame(羞耻) 侧重内心感受，ignominy 侧重公开的、被社会认定的坏名声，与 public 和 tribunal 的语境更贴合；disgrace 同义但本题考 nom 词根，故选 ignominy。",
        },
        {
          wordId: 'misnomer',
          translation: '把这款设备称作“智能”锁是误称：它根本无法接入任何网络。',
          explanation:
            'is a _____ 要填可数名词单数，冒号后 it cannot connect to any network 说明前面的称呼与事实不符。misnomer 由 mis-(错误) + nom(名字) + -er(名词化) 构成，字面「起错的名字」，即误称、用词不当。mistake(错误) 范围过宽、不专指名称；lie(谎言) 暗示故意欺骗，句中没有主观恶意线索；nickname(绰号) 是另一套称呼体系，故选 misnomer。',
        },
      ],
      rootMemory: {
        senses: [
          {
            sense: '给名字·提名',
            gloss: '把名字赋予人或事物',
            hook: 'nom(名字) 动词化：nominate 把名字放进候选名单',
            words: ['nominate'],
          },
          {
            sense: '只有名字·名义',
            gloss: '停留在名字层面而缺少实质',
            hook: 'nominal 把名字留下、把实质拿走：名义工资、名义元首',
            words: ['nominal'],
          },
          {
            sense: '命名成体系',
            gloss: '给整个领域建立统一的命名规则',
            hook: 'nomenclature 把单个名字扩成一张可核对的命名表',
            words: ['nomenclature'],
          },
          {
            sense: '名字的正与误',
            gloss: '没有好名字是耻辱，起错名字是误称',
            hook: 'ig-(不) + nom → ignominy 没好名声；mis-(错) + nom → misnomer 起错名',
            words: ['ignominy', 'misnomer'],
          },
        ],
        memoryHook:
          'nōmen「名字」：nom 词族都在摆弄名字——把名字给出去(nominate)、只剩名字(nominal)、把命名做成体系(nomenclature)、名字被抹黑(ignominy)或起错(misnomer)。',
        analogies: [
          '与 nom-law(法则·秩序) 同形异义：nominate / nominal 的 nom 源自拉丁 nōmen「名字」，autonomy / anomie 的 nom 源自希腊 νόμος「法则」——同写 nom，一个在名单上，一个在法典里，本组按 coreImage 严格分流。',
          '与 ver(真实) 对比：nom 处理「叫什么名字」，ver 处理「说的是不是真的」；misnomer 是名字用错，verify 才是真伪核验。',
        ],
      },
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note:
          '本根 5 词语义草稿（nom，M4 wave-1 台账切片）：surface/pos/cefr 沿用台账；拆解/例句/搭配/助记/解析/记忆为 Claude 起草；frequencyRank/difficulty 为估填，无权威源',
      },
    },

    // ───────────────────── nom-law（order 19，法则·秩序 νόμος） ─────────────────────
    {
      rootId: 'nom-law',
      words: [
        {
          surface: 'autonomy',
          pos: 'n',
          cefr: 'B2',
          gloss: '自治；自主权',
          decomposition: [
            {
              form: 'auto',
              lemma: 'auto-',
              type: 'prefix',
              lang: 'greek',
              coreImage: '自己',
            },
            {
              form: 'nom',
              lemma: 'νόμος（nomos）',
              type: 'root',
              lang: 'greek',
              coreImage: '法则·秩序',
            },
            { form: 'y', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '状态名词' },
          ],
          morphemeGloss:
            'auto-(自己) + nom(法则，νόμος) + -y(-ία 状态名词)：自己给自己立法的状态 → 自治，自主权',
          mnemonic:
            'auto(自己) + nom(法则)：规则由自己定，不看别人脸色——regional autonomy 地方自治',
          examples: [
            {
              en: 'The reforms gave each region greater autonomy over how it spends its transport budget.',
              zh: '改革赋予每个地区更大的自主权，可自行决定交通预算的支出。',
            },
          ],
          collocations: [
            'regional autonomy',
            'greater autonomy over',
            'protect national autonomy',
          ],
          synonyms: ['self-rule', 'independence', 'self-governance'],
          cognates: NOM_LAW_COGNATES.filter((s) => s !== 'autonomy'),
          irregularities: [
            'root-teaching-required：autonomy 是 nom-law 的 B2 入口词——auto-(自己) + nom(法则) 字面「自己立法」，把希腊 νόμος 直接落到「自治」这一日常制度上，学生从 autonomy 一个词即可建立 nom = 法则 的抓手。',
            '同形异义分家：autonomy 的 nom- 源自希腊 νόμος「法则」，与拉丁 nōmen「名字」的 nominate / nominal 同写 nom 但异源——本组已按 coreImage 严格分流，两族互不作 cognates。',
          ],
          frequencyRank: 5500,
          difficulty: 1,
        },
        {
          surface: 'antinomy',
          pos: 'n',
          cefr: 'C1',
          gloss: '二律背反；两种对立原则的冲突',
          decomposition: [
            {
              form: 'anti',
              lemma: 'anti-',
              type: 'prefix',
              lang: 'greek',
              coreImage: '反·对立',
            },
            {
              form: 'nom',
              lemma: 'νόμος（nomos）',
              type: 'root',
              lang: 'greek',
              coreImage: '法则·秩序',
            },
            { form: 'y', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '状态名词' },
          ],
          morphemeGloss:
            'anti-(对立) + nom(法则，νόμος) + -y(-ία 状态名词)：两条法则彼此对立的状态 → 二律背反，原则冲突',
          mnemonic:
            'anti(反) + nom(法则)：两条都叫「法则」的东西互相反对——Kant 的 antinomy 二律背反',
          examples: [
            {
              en: 'The ruling left the court in an antinomy between two constitutional rights that could not both be upheld.',
              zh: '这项裁决使法院陷入两种无法同时维护的宪法权利之间的二律背反。',
            },
          ],
          collocations: ['a legal antinomy', 'the antinomy of', 'face an antinomy'],
          synonyms: ['contradiction', 'paradox', 'conflict of principles'],
          cognates: NOM_LAW_COGNATES.filter((s) => s !== 'antinomy'),
          irregularities: [
            '词根链：anti-(对立) + nom(法则，νόμος) + -y(-ία 状态名词)，antinomia「两条法则相互反对」→ 二律背反；nom 回指 originForm νόμος。',
            '术语义：antinomy 专指两条同样有效的原则彼此排斥（康德哲学的 technical term），不是一般的 contradiction；与 anatomy(解剖) 仅拼写后半相似，词源无关。',
          ],
          frequencyRank: 16000,
          difficulty: 2,
        },
        {
          surface: 'anomie',
          pos: 'n',
          cefr: 'C1',
          gloss: '失范；社会规范缺失的状态',
          decomposition: [
            {
              form: 'a',
              lemma: 'a-',
              type: 'prefix',
              lang: 'greek',
              coreImage: '无·没有',
            },
            {
              form: 'nom',
              lemma: 'νόμος（nomos）',
              type: 'root',
              lang: 'greek',
              coreImage: '法则·秩序',
            },
            { form: 'ie', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '状态名词' },
          ],
          morphemeGloss:
            'a-(无) + nom(法则，νόμος) + -ie(-ία 状态名词)：没有法则约束的状态 → 失范，规范缺失',
          mnemonic:
            'a(没有) + nom(法则)：社区里谁都不守规矩的那种真空——anomie 失范；与 anarchy(无政府) 只差一个抓手',
          examples: [
            {
              en: 'Researchers blamed the spread of petty crime on the anomie that followed the collapse of local industry.',
              zh: '研究者把小偷小摸的蔓延归咎于本地工业崩溃后出现的失范状态。',
            },
          ],
          collocations: ['social anomie', 'a state of anomie', 'the anomie of'],
          synonyms: ['normlessness', 'social disorganization'],
          cognates: NOM_LAW_COGNATES.filter((s) => s !== 'anomie'),
          irregularities: [
            '词根链：a-(无) + nom(法则) + -ie(-ία 状态名词)，anomia「没有法则」→ 失范；nom 回指 originForm νόμος。',
            '借词与辨析：anomie 经法语 anomie 借自希腊 ἀνομία，是涂尔干社会学术语，指规范失效后的迷茫状态；anomie 与 anomaly 都以 a- 开头，但 anomie 的 -nom- 是 νόμος 法则，anomaly 的 -omal- 来自 ὁμαλός 平均，词源不同、勿合并。',
          ],
          frequencyRank: 16500,
          difficulty: 2,
        },
        {
          surface: 'taxonomy',
          pos: 'n',
          cefr: 'C1',
          gloss: '分类法；分类体系',
          decomposition: [
            {
              form: 'taxo',
              lemma: 'taxis（安排）',
              type: 'prefix',
              lang: 'greek',
              coreImage: '安排·分类',
            },
            {
              form: 'nom',
              lemma: 'νόμος（nomos）',
              type: 'root',
              lang: 'greek',
              coreImage: '法则·秩序',
            },
            { form: 'y', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '状态名词' },
          ],
          morphemeGloss:
            'taxo-(安排，taxis) + nom(法则，νόμος) + -y(-ία)：把事物按法则安排出来的体系 → 分类法，分类体系',
          mnemonic:
            'taxo(安排) + nom(法则)：博物学家给万物排队立规矩——taxonomy 分类法；图书馆按这套规则上架',
          examples: [
            {
              en: 'The new taxonomy for cloud services forced every vendor to rewrite its product documentation.',
              zh: '新的云服务分类法迫使每家供应商重写产品文档。',
            },
          ],
          collocations: ['a biological taxonomy', 'the taxonomy of', 'build a taxonomy'],
          synonyms: ['classification system', 'classification scheme'],
          cognates: NOM_LAW_COGNATES.filter((s) => s !== 'taxonomy'),
          irregularities: [
            '词根链：taxo-(安排，希腊 τάξις taxis) + nom(法则，νόμος) + -y(-ία)，「把事物按法则安排出来的体系」→ 分类法；nom 回指 originForm νόμος。',
            '切分待核：taxo- 是名词性黏着成分（教学按 prefix 位置标注，非严格前缀）；ταξινομία 的 -νομία 一说源自 νέμω「管理」而非 νόμος「法则」，确切来源待证据层 Wiktionary 引文核验——若确认走 νέμω，须按 mismatch 纪律记录、不静默改写。',
          ],
          frequencyRank: 11000,
          difficulty: 2,
        },
        {
          surface: 'nomothetic',
          pos: 'adj',
          cefr: 'C2',
          gloss: '立法的，制定法则的',
          decomposition: [
            {
              form: 'nom',
              lemma: 'νόμος（nomos）',
              type: 'root',
              lang: 'greek',
              coreImage: '法则·秩序',
            },
            { form: 'o', lemma: '-o-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
            {
              form: 'thet',
              lemma: '-tithenai（放置）',
              type: 'suffix',
              lang: 'greek',
              coreImage: '制定·放置',
            },
            { form: 'ic', lemma: '-ikos', type: 'suffix', lang: 'greek', coreImage: '……的' },
          ],
          morphemeGloss:
            'nom-(法则，νόμος) + -o-(连接元音) + -thet(放置，tithenai) + -ic(-ikos ……的)：把法则放置下来的 → 立法的，制定法则的',
          mnemonic:
            'nom(法则) + thet(放置)：把条文一条条「放」上法典——nomothetic commission 立法委员会',
          examples: [
            {
              en: 'Legal theorists praise the code for its nomothetic approach to regulating emerging technology.',
              zh: '法学家称赞这部法典在监管新兴技术上采取了立法式的思路。',
            },
          ],
          collocations: ['a nomothetic science', 'nomothetic approach', 'nomothetic legislation'],
          synonyms: ['legislative', 'law-making', 'rule-establishing'],
          cognates: NOM_LAW_COGNATES.filter((s) => s !== 'nomothetic'),
          irregularities: [
            '词根链：nom(法则，νόμος) + -o-(连接元音) + -thet(-τετος，源自 τίθημι tithenai 放置) + -ic(-ikos)，「把法则放置下来的」→ 立法的、制定法则的；nom 回指 originForm νόμος。',
            '成分对照：-thet- 与 -thesis(论点、放置) 同出 τίθημι；C2 学术词，主要见于法学与社会科学方法论文本。',
          ],
          frequencyRank: 30000,
          difficulty: 3,
        },
      ],
      cloze: [
        {
          wordId: 'autonomy',
          sentence:
            'The new statute grants each hospital limited _____ over how it allocates its annual nursing budget.',
        },
        {
          wordId: 'antinomy',
          sentence:
            'Philosophers have long debated the _____ between free will and the claim that every event has a cause.',
        },
        {
          wordId: 'anomie',
          sentence:
            'Sociologists linked the rise in vandalism to the _____ that followed the factory closures.',
        },
        {
          wordId: 'taxonomy',
          sentence:
            "The biologist's _____ placed the newly discovered fern in a genus that had never been described.",
        },
        {
          wordId: 'nomothetic',
          sentence:
            'Legal theorists describe the code as _____ because it lays down general rules rather than case-by-case judgments.',
        },
      ],
      clozeNotes: [
        {
          wordId: 'autonomy',
          translation: '新法令赋予每家医院在如何分配年度护理预算上更大的自主权。',
          explanation:
            'grants each hospital limited _____ over how it allocates... 要填名词，over how it allocates its budget 说明这项权利关乎医院自行决策。autonomy 由 auto-(自己) + nom(法则，νόμος) + -y(-ία) 构成，字面「自己立法」，即自治、自主权；limited autonomy over 是常见搭配。authority(权力) 需指明权力来源且不强调自我治理；freedom(自由) 与 limited 和 budget allocation 的制度语境不搭；independence(独立) 通常指脱离上级机构，与 grants(授予) 矛盾，故选 autonomy。',
        },
        {
          wordId: 'antinomy',
          translation: '哲学家们长期争论自由意志与“每个事件都有因”这一主张之间的二律背反。',
          explanation:
            'the _____ between free will and the claim that... 要填名词，between A and B 结构要求一个表示「两种原则彼此冲突」的词。antinomy 由 anti-(对立) + nom(法则) + -y(-ία) 构成，字面「两条法则相互反对」，即二律背反。contradiction(矛盾) 可搭配但太泛、不含「两条同样有效的原则」这一哲学技术义；conflict(冲突) 常指利益或力量对抗；debate(争论) 是人的行为而非原则关系，故选 antinomy。',
        },
        {
          wordId: 'anomie',
          translation: '社会学家把纵火案的增多归咎于工厂倒闭后出现的失范状态。',
          explanation:
            'linked the rise in vandalism to the _____ that followed the factory closures 要填名词，that followed... 说明它是一种由社会结构崩塌引发的状态。anomie 由 a-(无) + nom(法则) + -ie(-ία) 构成，字面「没有法则」，即失范、社会规范缺失。anarchy(无政府状态) 指政治权力真空，不描述个体的规范迷失；chaos(混乱) 描述场面而非社会学状态；crime(犯罪) 与空后 the rise in vandalism 重复，故选 anomie。',
        },
        {
          wordId: 'taxonomy',
          translation: '这位生物学家的分类法，把新发现的蕨类放进了从未被描述过的属。',
          explanation:
            "The biologist's _____ placed the newly discovered fern in a genus 要填名词作主语，placed... in a genus 说明它是一套决定物种归属的分类体系。taxonomy 由 taxo-(安排，taxis) + nom(法则，νόμος) + -y(-ία) 构成，指分类法、分类体系。classification(分类行为) 不能被「这位生物学家的」领属并「放置」物种；inventory(清单) 只罗列不决定归属；nomenclature(命名法) 关乎名称而非物种层级，故选 taxonomy。",
        },
        {
          wordId: 'nomothetic',
          translation: '法学家称赞这部法典具有立法式特征，因为它规定一般规则而非逐案裁量。',
          explanation:
            'describe the code as _____ because it lays down general rules 要填形容词作 as 的补语，because 从句给出「制定一般规则」的定义。nomothetic 由 nom(法则) + -o-(连接) + -thet(放置) + -ic(-ikos) 构成，字面「把法则放置下来的」，即立法的、制定法则的。descriptive(描述性的) 与 lays down general rules 的规范性相反；specific(具体的) 恰好与 general rules 矛盾；legal(法律的) 只说明归属、不含「创制规则」这一构词义，故选 nomothetic。',
        },
      ],
      rootMemory: {
        senses: [
          {
            sense: '自治·自己立法',
            gloss: '主体为自己制定并遵守规则',
            hook: 'auto(自己) + nom(法则)：自己给自己立规矩 → autonomy',
            words: ['autonomy'],
          },
          {
            sense: '法则冲突·规范缺失',
            gloss: '法则彼此对立，或法则整体失效',
            hook: 'anti(反) + nom → antinomy 两条法则打架；a(无) + nom → anomie 根本没有法则',
            words: ['antinomy', 'anomie'],
          },
          {
            sense: '分类与立法的技术用法',
            gloss: '把法则义延伸到学科建制：分类的法则、制定法则的行为',
            hook: 'taxo(安排) + nom → taxonomy 分类法；nom + thet(放置) → nomothetic 立法的',
            words: ['taxonomy', 'nomothetic'],
          },
        ],
        memoryHook:
          'νόμος「法则·秩序」：nom-law 问的都是「规矩从哪来、还管不管用」——自己立(autonomy)、互相反(antinomy)、根本没立(anomie)、给万物立(taxonomy)、正在立(nomothetic)。',
        analogies: [
          '与 nom(nōmen 名字) 同形异义：autonomy / taxonomy 的 nom 源自希腊 νόμος「法则」，nominate / nominal 的 nom 源自拉丁 nōmen「名字」——同写 nom，法典与名单两处分家，本组按 coreImage 严格分流、两族互不作 cognates。',
          '与 orth(直·正) 对比：orth 处理规范本身是否正确，nom-law 处理规范是否存在与如何制定；orthographic 是写法正确，nomothetic 是立法行为。',
        ],
      },
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note:
          '本根 5 词语义草稿（nom-law，M4 wave-1 台账切片，与 nom 同形异义分流）：surface/pos/cefr 沿用台账；拆解/例句/搭配/助记/解析/记忆为 Claude 起草；frequencyRank/difficulty 为估填，无权威源',
      },
    },

    // ───────────────────────── ora（order 20，嘴·恳求） ─────────────────────────
    {
      rootId: 'ora',
      words: [
        {
          surface: 'oracle',
          pos: 'n',
          cefr: 'C1',
          gloss: '神谕；预言者；权威信息来源',
          decomposition: [
            {
              form: 'or',
              lemma: 'ōrāre',
              type: 'root',
              lang: 'latin',
              coreImage: '嘴·恳求',
            },
            {
              form: 'acle',
              lemma: '-āculum',
              type: 'suffix',
              lang: 'latin',
              coreImage: '结果·处所名词',
            },
          ],
          morphemeGloss:
            'or-(恳求、讲话) + -acle(-āculum 结果名词)：神接受恳求后给出的宣示 → 神谕；也指发布神谕的人或机构',
          mnemonic:
            'or(恳求)：向神发问得到的答复——Delphi 的 oracle 一句判词改写整座城的命运',
          examples: [
            {
              en: 'The consulting firm presents its quarterly forecast as an oracle for small investors.',
              zh: '这家咨询公司把自己每季度的预测当作小投资者的权威信源。',
            },
          ],
          collocations: ['consult the oracle', 'an oracle of', 'the Delphic oracle'],
          synonyms: ['prophet', 'seer', 'authoritative source'],
          cognates: ORA_COGNATES.filter((s) => s !== 'oracle'),
          irregularities: [
            '词根链：or-(恳求、讲话，ōrāre) + -acle(-āculum 结果·处所名词)，ōrāculum「神接受恳求后的宣示」→ 神谕；or 回指 originForm ōrāre 一支。',
            '冻结根待核：RootDefinition.verificationNote 记载 ōs(嘴) 与 ōrāre(恳求) 的派生关系需核验；本词按 ōrāre 支线起草，证据层核验前不主张 ōs 一支。',
          ],
          frequencyRank: 9500,
          difficulty: 2,
        },
        {
          surface: 'oration',
          pos: 'n',
          cefr: 'C1',
          gloss: '演说，正式演讲',
          decomposition: [
            {
              form: 'or',
              lemma: 'ōrāre',
              type: 'root',
              lang: 'latin',
              coreImage: '嘴·恳求',
            },
            {
              form: 'ation',
              lemma: '-ātiō',
              type: 'suffix',
              lang: 'latin',
              coreImage: '行为·结果名词',
            },
          ],
          morphemeGloss:
            'or-(讲话、恳求) + -ation(-ātiō 行为·结果名词)：一次被组织起来的正式讲话 → 演说',
          mnemonic:
            'or(用嘴恳求 / 陈说) + ation：毕业典礼上那段排练过的长篇讲话就是 an oration',
          examples: [
            {
              en: 'The retiring professor closed the ceremony with an oration on the duty of teaching.',
              zh: '荣休教授以一篇关于教学之责的演说为典礼收尾。',
            },
          ],
          collocations: ['deliver an oration', 'a formal oration', 'funeral oration'],
          synonyms: ['speech', 'address', 'harangue'],
          cognates: ORA_COGNATES.filter((s) => s !== 'oration'),
          irregularities: [
            '词根链：or-(讲话、恳求) + -ation(-ātiō 行为·结果名词)，ōrātiō「被组织起来的正式讲话」→ 演说；or 回指 originForm ōrāre。',
            '语域提示：oration 指经过准备、在典礼 / 葬礼 / 国会等正式场合发表的长篇讲话，不用于日常对话。',
          ],
          frequencyRank: 14000,
          difficulty: 2,
        },
        {
          surface: 'orator',
          pos: 'n',
          cefr: 'C1',
          gloss: '演说家，善于公开演讲的人',
          decomposition: [
            {
              form: 'or',
              lemma: 'ōrāre',
              type: 'root',
              lang: 'latin',
              coreImage: '嘴·恳求',
            },
            {
              form: 'ator',
              lemma: '-ātor',
              type: 'suffix',
              lang: 'latin',
              coreImage: '施动者名词',
            },
          ],
          morphemeGloss:
            'or-(讲话) + -ator(-ātor 施动者)：把话讲得有力的人 → 演说家',
          mnemonic:
            'or(讲) + ator(人)：站在台上让全场安静的那个人——orator 演说家；oratory 是他的技艺',
          examples: [
            {
              en: 'Even as a student, she was an orator who could hold a lecture hall without notes.',
              zh: '即使在学生时代，她就是一位不用讲稿也能镇住全场的演说家。',
            },
          ],
          collocations: ['a gifted orator', 'become an orator', 'the party orator'],
          synonyms: ['public speaker', 'rhetorician', 'speechmaker'],
          cognates: ORA_COGNATES.filter((s) => s !== 'orator'),
          irregularities: [
            '词根链：or-(讲话) + -ator(-ātor 施动者名词)，ōrātor「把话讲得有力的人」→ 演说家；or 回指 originForm ōrāre。',
            '构词对照：orator 与 actor / narrator 同为施动者名词，但 orator 专指公共演说者，不含表演义；oratory 是其技艺的名词化。',
          ],
          frequencyRank: 13500,
          difficulty: 2,
        },
        {
          surface: 'inexorable',
          pos: 'adj',
          cefr: 'C1',
          gloss: '不可动摇的，无动于衷的；无情的',
          decomposition: [
            {
              form: 'in',
              lemma: 'in-',
              type: 'prefix',
              lang: 'latin',
              coreImage: '不·无',
              polysemy: 'negation',
            },
            { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出' },
            {
              form: 'or',
              lemma: 'ōrāre',
              type: 'root',
              lang: 'latin',
              coreImage: '嘴·恳求',
            },
            {
              form: 'able',
              lemma: '-ābilis',
              type: 'suffix',
              lang: 'latin',
              coreImage: '可被……的',
            },
          ],
          morphemeGloss:
            'in-(不) + ex-(向外、发出) + or(恳求) + -able(-ābilis 可被……的)：恳求发不出去、怎么求都不为所动的 → 不可动摇的，无动于衷的',
          mnemonic:
            'or(恳求)：客户求了三轮，合规官始终 in(不) + ex-or-able——恳求出不去，inexorable 拒绝通融',
          examples: [
            {
              en: 'The glacier advanced with an inexorable slowness that no protest meeting could slow.',
              zh: '冰川以不可阻挡的缓慢速度推进，任何抗议集会都无法让它放慢。',
            },
          ],
          collocations: ['inexorable pressure', 'the inexorable rise of', 'remain inexorable'],
          synonyms: ['unyielding', 'relentless', 'immovable'],
          antonyms: ['yielding', 'amenable'],
          cognates: ORA_COGNATES.filter((s) => s !== 'inexorable'),
          irregularities: [
            '词根链：in-(不) + ex-(向外、发出) + or(恳求) + -able(-ābilis 可被……的)，inexorābilis「恳求无法使其软化的」→ 不可动摇的、无情的；or 回指 originForm ōrāre。',
            '形态提示：ex- + or(恳求) 构成「把恳求说出去」，in- 把这条路封死；in- 在此是否定（polysemy: negation），与 in-「进入」分流。',
          ],
          frequencyRank: 12500,
          difficulty: 2,
        },
        {
          surface: 'oratory',
          pos: 'n',
          cefr: 'C1',
          gloss: '演说术，雄辩（的技巧）',
          decomposition: [
            {
              form: 'or',
              lemma: 'ōrāre',
              type: 'root',
              lang: 'latin',
              coreImage: '嘴·恳求',
            },
            {
              form: 'atory',
              lemma: '-ātōrium',
              type: 'suffix',
              lang: 'latin',
              coreImage: '术·场所名词',
            },
          ],
          morphemeGloss:
            'or-(讲话) + -atory(-ātōrium，与演说有关的术)：讲话的技艺 → 演说术，雄辩',
          mnemonic:
            'or(讲) + atory：把 orator(演说家) 的能力名词化——oratory 演说术；poetry 之于 poet 同理',
          examples: [
            {
              en: 'The candidate relied on fiery oratory, yet won few votes in the northern districts.',
              zh: '这名候选人靠的是激昂的演说术，却在北部选区所得选票寥寥。',
            },
          ],
          collocations: ['gifted oratory', 'a piece of oratory', 'political oratory'],
          synonyms: ['eloquence', 'rhetoric', 'public speaking'],
          cognates: ORA_COGNATES.filter((s) => s !== 'oratory'),
          irregularities: [
            '词根链：or-(讲话) + -atory(-ātōrium / -ātōria)，「讲话的技艺」→ 演说术、雄辩；or 回指 originForm ōrāre。',
            '一词两义：oratory 的「演说术」(ōrātōria，与讲话相关) 与「小礼拜堂」(ōrātōrium，与祈祷相关) 同出 ōrāre；台账冻结为 C1 学术义「演说术」，礼拜堂义留作扩展。',
          ],
          frequencyRank: 14500,
          difficulty: 2,
        },
      ],
      cloze: [
        {
          wordId: 'oracle',
          sentence:
            'The villagers travelled to the shrine hoping the _____ would name the source of the failed harvest.',
        },
        {
          wordId: 'oration',
          sentence:
            "At the mayor's funeral, the youngest councillor delivered a moving _____ about her years of public service.",
        },
        {
          wordId: 'orator',
          sentence:
            'The young _____ won the national speaking contest even though she had never addressed an audience of that size.',
        },
        {
          wordId: 'inexorable',
          sentence:
            "Despite weeks of lobbying, the regulator's _____ commitment to the new safety standard never wavered.",
        },
        {
          wordId: 'oratory',
          sentence:
            'His _____ could move a rally in three languages, but his private letters were painfully terse.',
        },
      ],
      clozeNotes: [
        {
          wordId: 'oracle',
          translation: '村民们前往神殿，希望神谕能指出庄稼歉收的根源。',
          explanation:
            'hoping the _____ would name the source of the failed harvest 要填名词作 would 的主语，travelled to the shrine 提供求神问卜的场景。oracle 由 or-(恳求、讲话，ōrāre) + -acle(-āculum 结果名词) 构成，指神接受恳求后给出的宣示，即神谕。prophet(先知) 是发布预言的人而非那道宣示本身，且 shrine 场景指向机构性的神示；priest(祭司) 是主持仪式的人；prediction(预测) 是普通人的推测，不具神示语域，故选 oracle。',
        },
        {
          wordId: 'oration',
          translation: '在市长的葬礼上，最年轻的一位市议员发表了感人至深的演说，追忆她多年的公共服务。',
          explanation:
            "delivered a moving _____ about her years of public service 要填可数名词单数，At the mayor's funeral 与 delivered 提供正式悼词场合。oration 由 or-(讲话、恳求) + -ation(-ātiō 行为名词) 构成，指经过准备的正式长篇讲话，即演说。eulogy(悼词) 语义上也可，但本题考 ora 词根且 eulogy 不回指 ōrāre；speech(讲话) 过泛、缺仪式性；memory(回忆) 不能与 delivered 搭配，故选 oration。",
        },
        {
          wordId: 'orator',
          translation: '这位年轻的演说家赢得了全国演讲比赛，尽管她从未面对过规模如此庞大的听众。',
          explanation:
            'The young _____ won the national speaking contest 要填名词作主语，even though she had never addressed an audience of that size 说明她是一位公开演讲者。orator 由 or-(讲话) + -ator(-ātor 施动者) 构成，即演说家。speaker(发言人) 中性、不评价演讲能力，与 won the contest 的褒义语境不符；debater(辩手) 指辩论赛参与者，与独立演讲的 speaking contest 形式不同；reader(朗读者) 只是读稿，故选 orator。',
        },
        {
          wordId: 'inexorable',
          translation: '尽管游说了数周，监管机构对新安全标准不可动摇的承诺从未动摇。',
          explanation:
            "the regulator's _____ commitment to the new safety standard 要填形容词修饰 commitment，Despite weeks of lobbying 与 never wavered 说明承诺不因外部压力改变。inexorable 由 in-(不) + ex-(向外) + or(恳求) + -able(可被……的) 构成，字面「恳求无法使其软化的」，即不可动摇的、无情的。unbreakable(不可打破的) 侧重无法被破坏而非拒绝劝说；firm(坚定的) 是常用近义但不含 ora 词根的「求不动」意象；strict(严格的) 描述标准本身而非承诺，故选 inexorable。",
        },
        {
          wordId: 'oratory',
          translation: '他的演说术能让三种语言的听众动容，但他私下写的信却简短得令人心疼。',
          explanation:
            'His _____ could move a rally in three languages 要填名词作主语，but his private letters were painfully terse 形成「台上善辩、台下寡言」的对比。oratory 由 or-(讲话) + -atory(-ātōrium) 构成，指演说的技艺，即演说术、雄辩。eloquence(雄辩) 同义但本题考 ora 词根且不回指 ōrāre；rhetoric(修辞) 可含「花言巧语」的贬义，与 could move 的褒义结果不完全吻合；performance(表演) 不构成技艺义，故选 oratory。',
        },
      ],
      rootMemory: {
        senses: [
          {
            sense: '恳求·神谕',
            gloss: '向神发问，得到超出人力的答复',
            hook: 'or(恳求)：问神一句，得一个改写命运的判词 → oracle',
            words: ['oracle'],
          },
          {
            sense: '讲话·演说',
            gloss: '在正式场合把话说得完整、有力、动听',
            hook: 'or(讲话) 把三种形态串起来：讲出来的是 oration，会讲的人是 orator，讲的技艺是 oratory',
            words: ['oration', 'orator', 'oratory'],
          },
          {
            sense: '恳求不动',
            gloss: '再恳求也无法使其改变',
            hook: 'in(不) + ex-or-able：恳求被封死 → inexorable 不可动摇',
            words: ['inexorable'],
          },
        ],
        memoryHook:
          'ōrāre「恳求·讲话」：ora 家族从「用嘴向神求一句话」开始——求来的答复是 oracle，求着求着说出口的正式讲话是 oration / orator / oratory，谁也求不动的是 inexorable。',
        analogies: [
          '与 voc(召唤·声音) 对比：voc 强调声音的发出与召回，ora 强调用嘴恳求与发表正式讲话；advocate 把主张召唤出来，orator 把话讲得让全场屏息。',
          '与 loq(说话) 对比：loq 只描述说话行为本身，ora 自带「恳求、仪式性演说」的庄重色彩；loquacious 是话多，oratory 是话讲得好。',
        ],
      },
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note:
          '本根 5 词语义草稿（ora，M4 wave-1 台账切片）：surface/pos/cefr 沿用台账；拆解/例句/搭配/助记/解析/记忆为 Claude 起草；frequencyRank/difficulty 为估填，无权威源',
      },
    },

    // ───────────────────────── loq（order 21，说话 loquī） ─────────────────────────
    {
      rootId: 'loq',
      words: [
        {
          surface: 'eloquent',
          pos: 'adj',
          cefr: 'B2',
          gloss: '雄辩的，有说服力的；清楚表达的',
          decomposition: [
            { form: 'e', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出' },
            {
              form: 'loqu',
              lemma: 'loquī',
              type: 'root',
              lang: 'latin',
              coreImage: '健谈',
            },
            {
              form: 'ent',
              lemma: '-ēns',
              type: 'suffix',
              lang: 'latin',
              coreImage: '处于……状态的',
            },
          ],
          morphemeGloss:
            'e-(向外) + loqu(说话，现在时词干) + -ent(-ēns 处于……状态的)：能把想法顺利说出口且说得有力的 → 雄辩的，有说服力的',
          mnemonic:
            'e(说出来) + loqu(说)：话从嘴里顺畅流出、还打动人——an eloquent plea 一番雄辩的恳求',
          examples: [
            {
              en: 'The survivor gave an eloquent account of the evacuation that silenced the hearing room.',
              zh: '幸存者对撤离过程作了雄辩的陈述，令听证室一片肃静。',
            },
          ],
          collocations: ['an eloquent speech', 'eloquent about the risks', 'remain eloquent'],
          synonyms: ['articulate', 'persuasive', 'fluent'],
          cognates: LOQ_COGNATES.filter((s) => s !== 'eloquent'),
          irregularities: [
            'root-teaching-required：eloquent 是 loq 的 B2 高频教学锚点——e-(出) + loqu(说话) + -ent 字面「把话说出来」，学生从「说得清楚有力」即可锁定 loqu = 说话，再迁移到 elocution / circumlocution 的 loc- 变体；台账 origin 为 claude-fallback，冻结拼写 loq 池 0 命中。',
            '两词干主线：eloquent 的 loqu- 是 loquī 的现在时词干；同根 elocution / circumlocution / interlocutor 用分词词干 locūt-（stemVariant: participle）——同根两词干并存，分解一律回指同一 originForm loquī。',
          ],
          frequencyRank: 6500,
          difficulty: 1,
        },
        {
          surface: 'loquacious',
          pos: 'adj',
          cefr: 'C1',
          gloss: '健谈的，话多的',
          decomposition: [
            {
              form: 'loqu',
              lemma: 'loquī',
              type: 'root',
              lang: 'latin',
              coreImage: '健谈',
            },
            {
              form: 'acious',
              lemma: '-āx',
              type: 'suffix',
              lang: 'latin',
              coreImage: '倾向于……的',
            },
          ],
          morphemeGloss:
            'loqu(说话，现在时词干) + -acious(-āx 倾向于……的)：有不停说话倾向的 → 健谈的，话多的',
          mnemonic:
            'loqu(说) + acious(好…的)：loquacious 的人不是说得精彩，而是停不下来——a loquacious seatmate 话痨邻座',
          examples: [
            {
              en: 'Our loquacious neighbour described the storm from first cloud to final power cut.',
              zh: '我们这位健谈的邻居把那场风暴从第一片乌云讲到最终停电。',
            },
          ],
          collocations: [
            'a loquacious guide',
            'grow loquacious',
            'loquacious about everything',
          ],
          synonyms: ['talkative', 'garrulous', 'chatty'],
          antonyms: ['taciturn', 'reserved'],
          cognates: LOQ_COGNATES.filter((s) => s !== 'loquacious'),
          irregularities: [
            '词根链：loqu(说话，现在时词干) + -acious(-āx 倾向于……的)，loquāx「有不停说话倾向的」→ 健谈的、话多的；loqu 回指 originForm loquī。',
            '后缀对照：-acious 源自拉丁 -āx，与 audacious < audāx、pertinacious < pertināx 同后缀；现代英语中已与 -ous 混同，教学按 loqu + acious 拆。',
          ],
          frequencyRank: 13000,
          difficulty: 2,
        },
        {
          surface: 'elocution',
          pos: 'n',
          cefr: 'C1',
          gloss: '演说技巧，口才（尤指发音与措辞的训练）',
          decomposition: [
            { form: 'e', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出' },
            {
              form: 'loc',
              lemma: 'loquī',
              type: 'root',
              lang: 'latin',
              coreImage: '健谈',
              stemVariant: 'participle',
            },
            {
              form: 'ution',
              lemma: '-ūtiō',
              type: 'suffix',
              lang: 'latin',
              coreImage: '行为·结果名词',
            },
          ],
          morphemeGloss:
            'e-(向外) + loc(说话，loquī 的分词词干 locūt-) + -ution(-ūtiō 行为·结果名词)：把话说出去的技巧 → 演说技巧，口才',
          mnemonic:
            'loc(说，loquī 的变体)：播音员每天练的绕口令，练的就是 elocution——把每个音送出去都说清楚',
          examples: [
            {
              en: 'The actor trained in classical elocution before performing the history plays.',
              zh: '这名演员在出演历史剧之前接受了古典演说技巧训练。',
            },
          ],
          collocations: ['elocution lessons', 'a teacher of elocution', 'practice elocution'],
          synonyms: ['articulacy', 'diction', 'public-speaking skill'],
          cognates: LOQ_COGNATES.filter((s) => s !== 'elocution'),
          irregularities: [
            '词根链：e-(向外) + loc(说话，loquī 的分词词干 locūt-) + -ution(-ūtiō 行为·结果名词)，ēlocūtiō「把话说出去的技巧」→ 演说技巧、口才；loc 回指 originForm loquī（stemVariant: participle）。',
            '形态提示：loc- 是 loquor → locūtus sum 的分词词干缩略，与 eloquent 的 loqu- 同根两形；与 evolution 仅词尾相似，词源无关。',
          ],
          frequencyRank: 15500,
          difficulty: 2,
        },
        {
          surface: 'circumlocution',
          pos: 'n',
          cefr: 'C1',
          gloss: '迂回说法，拐弯抹角的表达',
          decomposition: [
            {
              form: 'circum',
              lemma: 'circum-',
              type: 'prefix',
              lang: 'latin',
              coreImage: '围绕·四周',
            },
            {
              form: 'loc',
              lemma: 'loquī',
              type: 'root',
              lang: 'latin',
              coreImage: '健谈',
              stemVariant: 'participle',
            },
            {
              form: 'ution',
              lemma: '-ūtiō',
              type: 'suffix',
              lang: 'latin',
              coreImage: '行为·结果名词',
            },
          ],
          morphemeGloss:
            'circum-(围绕) + loc(说话，分词词干 locūt-) + -ution(-ūtiō 行为·结果名词)：绕着说而不直说 → 迂回说法，拐弯抹角',
          mnemonic:
            'circum(绕圈) + loc(说)：把一句「不行」绕成三段外交辞令——circumlocution 迂回说法',
          examples: [
            {
              en: 'Years of circumlocution about staffing levels could not hide the actual cuts.',
              zh: '围绕人员编制多年来的迂回说辞，终究掩盖不了实际的裁员。',
            },
          ],
          collocations: [
            'a masterpiece of circumlocution',
            'resort to circumlocution',
            'avoid circumlocution',
          ],
          synonyms: ['euphemism', 'indirectness', 'periphrasis'],
          antonyms: ['directness', 'bluntness'],
          cognates: LOQ_COGNATES.filter((s) => s !== 'circumlocution'),
          irregularities: [
            '词根链：circum-(围绕) + loc(说话，分词词干 locūt-) + -ution(-ūtiō)，circumlocūtiō「绕着说」→ 迂回说法、拐弯抹角；loc 回指 originForm loquī（stemVariant: participle）。',
            '语义辨析：circumlocution 常含「故意绕开直说」的批评色彩，与 paraphrase(换说法把意思说清) 不同；与 euphemism(委婉语) 的区别在于动机是回避而非软化。',
          ],
          frequencyRank: 17000,
          difficulty: 2,
        },
        {
          surface: 'interlocutor',
          pos: 'n',
          cefr: 'C1',
          gloss: '对话者，交谈者；谈判对手',
          decomposition: [
            {
              form: 'inter',
              lemma: 'inter-',
              type: 'prefix',
              lang: 'latin',
              coreImage: '在……之间',
            },
            {
              form: 'locut',
              lemma: 'loquī',
              type: 'root',
              lang: 'latin',
              coreImage: '健谈',
              stemVariant: 'participle',
            },
            {
              form: 'or',
              lemma: '-or',
              type: 'suffix',
              lang: 'latin',
              coreImage: '施动者名词',
            },
          ],
          morphemeGloss:
            'inter-(在……之间) + locut(说话，分词词干 locūt-) + -or(施动者)：在双方之间说话的人 → 对话者，交谈者',
          mnemonic:
            'inter(之间) + locut(说)：谈判桌上替两边传话的那个人——interlocutor 对话者',
          examples: [
            {
              en: 'The mediator recorded every concession made by each interlocutor during the closed session.',
              zh: '调解员记录了闭门会议中每位对话者作出的每一项让步。',
            },
          ],
          collocations: [
            'the principal interlocutor',
            'a willing interlocutor',
            'treat each interlocutor',
          ],
          synonyms: ['conversation partner', 'counterpart', 'negotiating partner'],
          cognates: LOQ_COGNATES.filter((s) => s !== 'interlocutor'),
          irregularities: [
            '词根链：inter-(在……之间) + locut(说话，分词词干 locūt-) + -or(-or 施动者名词)，interlocūtor「在双方之间说话的人」→ 对话者、交谈者；locut 回指 originForm loquī（stemVariant: participle）。',
            '语用提示：interlocutor 既可指日常对话者，也可指谈判中代表某一方发言的人；-or 为施动者后缀，与 orator 的 -ator 同族。',
          ],
          frequencyRank: 16500,
          difficulty: 2,
        },
      ],
      cloze: [
        {
          wordId: 'eloquent',
          sentence:
            "The survivor's _____ account of the evacuation persuaded the committee to reopen the inquiry.",
        },
        {
          wordId: 'loquacious',
          sentence:
            'Our _____ taxi driver narrated the entire history of the district before we reached the hotel.',
        },
        {
          wordId: 'elocution',
          sentence:
            'Weeks of _____ coaching helped the nervous witness speak slowly enough for the jury to follow.',
        },
        {
          wordId: 'circumlocution',
          sentence:
            "The spokesperson's constant _____ about 'stakeholder alignment' made it impossible to learn whether the deal had been signed.",
        },
        {
          wordId: 'interlocutor',
          sentence:
            'The interviewer chose a question that would force each _____ to reveal how they actually made decisions.',
        },
      ],
      clozeNotes: [
        {
          wordId: 'eloquent',
          translation: '幸存者对撤离过程所作的雄辩陈述，说服委员会重新开启调查。',
          explanation:
            "The survivor's _____ account of the evacuation 要填形容词修饰 account，persuaded the committee to reopen the inquiry 说明这段陈述有说服力。eloquent 由 e-(向外) + loqu(说话) + -ent(-ēns) 构成，字面「把话说出来且说得有力」，即雄辩的、有说服力的。articulate(表达清晰的) 强调清楚、不含打动他人的力度；moving(感人的) 只说情感效果，与 persuaded 的论证效力不完全对应；detailed(详细的) 描述信息量，故选 eloquent。",
        },
        {
          wordId: 'loquacious',
          translation: '我们这位话多的出租车司机，一路把整个街区的历史讲到了酒店。',
          explanation:
            'Our _____ taxi driver narrated the entire history of the district 要填形容词修饰 taxi driver，before we reached the hotel 说明一路都在讲。loquacious 由 loqu(说话) + -acious(-āx 倾向于……的) 构成，即健谈的、话多的。talkative(爱说话的) 是常用近义但不含 loqu 词根，也不是本题考查目标；friendly(友好的) 描述态度而非话语量；noisy(吵闹的) 指音量、不指叙述内容，故选 loquacious。',
        },
        {
          wordId: 'elocution',
          translation: '数周的口才训练，帮助紧张的证人放慢语速，让陪审团能听懂。',
          explanation:
            'Weeks of _____ coaching helped the nervous witness speak slowly enough for the jury to follow 要填名词作 of 的宾语，speak slowly enough 说明训练内容是发音与表达方式。elocution 由 e-(向外) + loc(说话，loquī 的分词词干 locūt-) + -ution(-ūtiō) 构成，指演说技巧、口才训练。eloquence(雄辩) 是结果而非可被 coaching 的技能科目；grammar(语法) 与 speak slowly 的发音语境不符；vocabulary(词汇量) 不解决语速问题，故选 elocution。',
        },
        {
          wordId: 'circumlocution',
          translation: '发言人不断用“利益相关方对齐”来迂回绕说，让人根本无法知道交易是否已经签署。',
          explanation:
            "The spokesperson's constant _____ about 'stakeholder alignment' 要填名词作所有格后的中心语，made it impossible to learn whether the deal had been signed 说明这种说法在回避直接回答。circumlocution 由 circum-(围绕) + loc(说话，分词词干 locūt-) + -ution(-ūtiō) 构成，即迂回说法、拐弯抹角。euphemism(委婉语) 用于软化刺耳表达，句中动机是回避而非软化；hesitation(犹豫) 描述说话状态而非绕圈子的表达方式；terminology(术语) 中性、不含回避义，故选 circumlocution。",
        },
        {
          wordId: 'interlocutor',
          translation: '采访者选择了一个问题，迫使每位对话者暴露出他们真正的决策方式。',
          explanation:
            'would force each _____ to reveal how they actually made decisions 要填名词作 force 的宾语，The interviewer chose a question 与 they 揭示这是访谈中的问答双方。interlocutor 由 inter-(在……之间) + locut(说话，分词词干 locūt-) + -or(人) 构成，即对话者、交谈者。listener(听众) 不参与回答，observer(观察者) 不发言，spokesperson(发言人) 代表机构而非被问的一方，故选 interlocutor。',
        },
      ],
      rootMemory: {
        senses: [
          {
            sense: '把话说出来·雄辩',
            gloss: 'e-(出) + loqu(说)：话顺利出口且有说服力',
            hook: 'eloquent 是 loqu 现在时词干的入口——说得清楚有力',
            words: ['eloquent'],
          },
          {
            sense: '话的量与方式',
            gloss: '话多，或绕着说',
            hook: 'loquacious 是停不下来（现在时词干 loqu-）；circumlocution 是绕着说（分词词干 loc-）→ 一个比量，一个比方式',
            words: ['loquacious', 'circumlocution'],
          },
          {
            sense: '说话的技艺与角色',
            gloss: '训练出来的口才，以及对话中的位置',
            hook: 'elocution 练怎么说（发音措辞），interlocutor 练跟谁说（对话位置）',
            words: ['elocution', 'interlocutor'],
          },
        ],
        memoryHook:
          'loquī「说话」：loq 词族是同一句话的四种状态——说得有力(eloquent)、说得太多(loquacious)、绕着说(circumlocution)、在两方之间说(interlocutor)，而 elocution 教你怎么把话说好。',
        analogies: [
          '与 ora(嘴·恳求) 对比：ora 自带「恳求、正式演说、神谕」的庄重语域，loq 只描述说话本身；oratory 是登台的演说术，elocution 是练出来的发音口才。',
          'loq 的两词干：现在时词干 loqu-(eloquent / loquacious) 与分词词干 locūt-(elocution / circumlocution / interlocutor) 并存，与 scind→sciss、fac→fect 同属「同根两词干」形态家族——回指同一 originForm loquī。',
        ],
      },
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note:
          '本根 5 词语义草稿（loq，M4 wave-1 台账切片，池 0 全 claude-fallback）：surface/pos/cefr 沿用台账；拆解/例句/搭配/助记/解析/记忆为 Claude 起草；分解一律回指 originForm loquī；frequencyRank/difficulty 为估填，无权威源',
      },
    },
  ],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-1 组起草：voc/nom/nom-law/ora/loq',
};
