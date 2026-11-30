import type { Provenance, ReviewStatus } from '../src/types/schema';

/**
 * 词根记忆扩展数据（app 扩展，schema.ts 冻结）：
 * RootDefinition 只承载词根主干（id / originForm / coreImage），
 * 含义束与记忆钩子放在本文件，不回填 schema。
 *
 * 方法依据《科学之路》（2019 截面）：
 *  - 联想记忆/能量模型：一个节点携带一束联想（含义 + 触发线索）
 *    → senses[] + memoryHook + analogies[]
 *  - 模块化与可组合性：词素是可组合模块 → senses 与例词做「含义 × 例词」组合
 *
 * 诚实边界：本批次 gen / nat / cog 尚未走 B 车道外包核验，
 * 全部 reviewStatus = 'ai-draft' → 仅产生 warning，不阻断，UI 需带 amber 声明。
 */
export interface RootSense {
  /** 义项标签，如「出生·产生」 */
  sense: string;
  /** 中文释义 */
  gloss: string;
  /** 该义项的记忆钩子 */
  hook: string;
  /** 该义项下的词条 id（可选） */
  words?: string[];
}

export interface RootMemoryEntry {
  rootId: string;
  senses: RootSense[];
  memoryHook: string;
  analogies: string[];
  reviewStatus: ReviewStatus;
  provenance: Provenance;
}

const PV: Provenance = {
  generatedBy: 'ai-draft@rootvocab-round2',
  generatedAt: '2026-11-30T00:00:00Z',
  sources: ['教学法依据：《科学之路》联想记忆/模块化；词源骨架沿用冻结 ROOTS_BASE'],
};

export const ROOT_MEMORIES: RootMemoryEntry[] = [
  // ── gen ──────────────────────────────────────────────────
  {
    rootId: 'gen',
    senses: [
      {
        sense: '出生·产生',
        gloss: '由出生、繁衍而出现或造出',
        hook: '把 gen 想成一台生产机：一起(con-)生下来的是 congenital，往前(pro-)生出的一串是 progeny',
        words: ['congenital', 'progeny'],
      },
      {
        sense: '种类·族属',
        gloss: '由出生来源所归的类别',
        hook: '同一次出生算一族：全族同质 = homogeneous，不同族混居 = heterogeneous，掉出本族 = degenerate',
        words: ['homogeneous', 'heterogeneous', 'degenerate'],
      },
    ],
    memoryHook: 'gignere「生」与 genus「族」本是同源：一次“生”，既产出个体，也划出族类。',
    analogies: [
      'gen 与 nat/nasc 是近义双根：gen 强调「产生」，nat 强调「出生·天生」。',
      '把 gen 当成一条产线：出生 → 分类 → 后代，三个义项串成一条线。',
    ],
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  // ── nat ──────────────────────────────────────────────────
  {
    rootId: 'nat',
    senses: [
      {
        sense: '出生·产生',
        gloss: '从出生那一刻开始',
        hook: 'nasc-/nat 就是「生下来」这个动作：正在生出来的是 nascent，生之前是 prenatal',
        words: ['nascent', 'prenatal'],
      },
      {
        sense: '天生·本性',
        gloss: '出生时就带着的性质',
        hook: '生进身体里的 = innate；把天然状态去掉 = denature；一起出生的同宗 = cognate',
        words: ['innate', 'denature', 'cognate'],
      },
    ],
    memoryHook: 'nasci/natus「出生」：nat 既是“出生”这个动作，也是“生下来就带着”的性质。',
    analogies: [
      'nat 与 gen 同义互补：nat 更贴近「出生·天生」，gen 更贴近「产生·族类」。',
      'cognate 属 nat 根（拉丁 cognātus = 一起出生），勿混入 cog「认识」根——拼写像、意义无关。',
    ],
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  // ── cog ──────────────────────────────────────────────────
  {
    rootId: 'cog',
    senses: [
      {
        sense: '认识·知道',
        gloss: '经由认识而进入心智',
        hook: 'co- + gnoscere「一起认识」：认识到了 = cognizant，认识这件事本身 = cognition',
        words: ['cognizant', 'cognition'],
      },
      {
        sense: '相识·被知',
        gloss: '是否进入他人的认识范围',
        hook: '提前认识 = precognition；不被人认识 = incognito；特别认识门道 = cognoscenti',
        words: ['precognition', 'incognito', 'cognoscenti'],
      },
    ],
    memoryHook: 'cognoscere = co-（共同）+ gnoscere（知道）：一群人共同“知道”，就是认识与相识。',
    analogies: [
      'cog/gnosc 与 gen/nat 只是拼写相似，意义无关：认识 ≠ 出生。',
      'gnosc- 在词中常变形为 gniz-（cognizant）、gnit-（cognition），看到 gn 就想到「知道」。',
    ],
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
];
