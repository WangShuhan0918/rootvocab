/**
 * Pipeline A-1：抓取 Wiktionary 权威词源原文 + IPA（抽取，不生成）
 *   npx tsx scripts/fetch-etymology.ts                          # 默认批次（WORDS）
 *   npx tsx scripts/fetch-etymology.ts --words=data/drafts/xxx.ts # 任意导出 {surface} 数组的模块
 *   npx tsx scripts/fetch-etymology.ts --force                   # 忽略微跑已有证据
 *   npx tsx scripts/fetch-etymology.ts --delay-ms=6000           # 请求间隔（默认 2000；≥100 词大批量建议 6000，否则必撞 429）
 * 输出 data/cache/etymology.json —— 核验引文的证据库，也是比对步骤的输入。
 * 抽取核心在 scripts/section-extract.ts（纯函数，可被 tests/ import）：
 *   Etymology/Pronunciation 一律限定在 ==English== 语言块内抽取——
 *   多语种页面常有外语块排在英语块之前（实测 pending=印尼语、mitotic=罗马尼亚语），
 *   全页首个匹配曾把外语词源错装进英语卡（D15 M4 wave-3 根治，M2 已知缺陷）。
 *
 * 设计约束：
 *  - 只存原文，不做任何解读（解读是下一步的独立比对，防止抽取即失真）
 *  - IPA 同样只抽取不解读：多词性词先按 pos 截取 Pronunciation 词级块，
 *    UK/US 模板优先，a=RP/GA/US 逐 token 次选，块内去重前两个兜底（单读音 uk=us）；
 *    抽不到记 error，由既有 ipa 硬闸门在入库前拦死，不静默猜测口音
 *  - 显式 User-Agent + 请求间隔，遵守 API 礼仪
 *  - 单词失败不中断整批，error 字段记录原因
 *  - 断点续跑：词源原文 + 完整 IPA（uk & us）齐备才跳过；--force 全部重抓
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { WORDS } from '../data/words.gen-nat-cog';
import type { EtymologyCacheEntry } from './etymology-types';
import { extractEtymology, extractIpa, type IpaPos } from './section-extract';

export type { EtymologyCacheEntry } from './etymology-types';
export { extractEtymology, extractIpa } from './section-extract';
export type { IpaPos } from './section-extract';

const API = 'https://en.wiktionary.org/w/api.php';
// tsx 无 package.json 时按 CJS 转译，__dirname 可用
const OUT = path.join(__dirname, '..', 'data', 'cache', 'etymology.json');


interface FetchWord {
  surface: string;
  pos?: IpaPos;
}

/** 解析 CLI：--words=<modulePath>、--force、--delay-ms=<n> */
function parseArgs(argv: string[]): { wordsPath?: string; force: boolean; delayMs: number } {
  let wordsPath: string | undefined;
  let force = false;
  let delayMs = 2000;
  for (const arg of argv) {
    if (arg === '--force') force = true;
    else if (arg.startsWith('--words=')) wordsPath = arg.slice('--words='.length);
    else if (arg.startsWith('--delay-ms=')) {
      const n = Number(arg.slice('--delay-ms='.length));
      if (!Number.isInteger(n) || n < 0) throw new Error(`--delay-ms 非法：${arg}`);
      delayMs = n;
    }
  }
  return { wordsPath, force, delayMs };
}

/** 载入待抓取词表：--words 指定模块（export {surface}[] 或 BATCH_GROUP），否则默认 WORDS */
async function loadWords(wordsPath?: string): Promise<FetchWord[]> {
  if (!wordsPath) return WORDS;
  const mod = (await import(path.resolve(process.cwd(), wordsPath))) as Record<string, unknown>;

  // D15 M2：BATCH_GROUP（DraftGroup）→ flatten drafts[].words
  const group = mod.BATCH_GROUP as { drafts?: Array<{ words?: unknown }> } | undefined;
  if (group && Array.isArray(group.drafts)) {
    const flat: unknown[] = group.drafts.flatMap((d) =>
      Array.isArray(d.words) ? d.words : [],
    );
    if (flat.length === 0) {
      throw new Error(`--words 模块 BATCH_GROUP.drafts 无词条：${wordsPath}`);
    }
    for (const item of flat) {
      if (!item || typeof item !== 'object' || typeof (item as FetchWord).surface !== 'string') {
        throw new Error(`--words 模块的数组元素必须带 surface 字符串：${wordsPath}`);
      }
    }
    return flat as FetchWord[];
  }

  const exported = (mod.DRAFT_WORDS ?? mod.WORDS ?? mod.default) as unknown;
  if (!Array.isArray(exported)) {
    throw new Error(`--words 模块未导出数组（也无 BATCH_GROUP）：${wordsPath}`);
  }
  for (const item of exported) {
    if (!item || typeof item !== 'object' || typeof (item as FetchWord).surface !== 'string') {
      throw new Error(`--words 模块的数组元素必须带 surface 字符串：${wordsPath}`);
    }
  }
  return exported as FetchWord[];
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const { wordsPath, force, delayMs } = parseArgs(argv);
  const words = await loadWords(wordsPath);

  // 断点续跑：已有词源原文 + 完整 IPA 的词跳过，只补失败/缺 IPA 项
  let out: Record<string, EtymologyCacheEntry> = {};
  try {
    out = JSON.parse(await readFile(OUT, 'utf8'));
  } catch {
    /* 首次运行 */
  }

  for (const word of words) {
    const key = word.surface.toLowerCase();
    const cached = out[key];
    if (!force && cached?.etymology && cached.ipa?.uk && cached.ipa?.us) continue;
    const url = `https://en.wiktionary.org/wiki/${word.surface}`;
    try {
      const api = new URL(API);
      api.search = new URLSearchParams({
        action: 'parse',
        page: word.surface,
        prop: 'wikitext',
        format: 'json',
        formatversion: '2',
      }).toString();
      const res = await fetch(api, {
        headers: { 'User-Agent': 'RootVocab/0.1 (personal vocabulary study project)' },
        // 单请求硬超时：无超时的 fetch 会把整批卡死在一个挂起连接上（实测块 2 首词挂 15 分钟）。
        // 超时记入 error 字段，重跑同批会自动重试（断点续跑只跳过齐备项）。
        signal: AbortSignal.timeout(30_000),
      });
      if (!res.ok) {
        out[key] = { url, etymology: null, ipa: {}, error: `HTTP ${res.status}` };
      } else {
        const data = (await res.json()) as { parse?: { wikitext?: string } };
        const wikitext = data.parse?.wikitext;
        if (!wikitext) {
          out[key] = { url, etymology: null, ipa: {}, error: 'no wikitext in response' };
        } else {
          const ipa = extractIpa(wikitext, word.pos);
          out[key] = {
            url,
            etymology: extractEtymology(wikitext),
            ipa,
            ...(ipa.uk && ipa.us ? {} : { error: 'no IPA extracted' }),
          };
        }
      }
    } catch (err) {
      out[key] = { url, etymology: null, ipa: {}, error: String(err) };
    }
    await sleep(delayMs);
  }

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');

  const targets = words.map((w) => w.surface.toLowerCase());
  const withText = targets.filter((k) => out[k]?.etymology).length;
  const withIpa = targets.filter((k) => out[k]?.ipa?.uk && out[k]?.ipa?.us).length;
  console.log(
    `抓取完成：词源 ${withText}/${words.length} · IPA ${withIpa}/${words.length} → ${OUT}`,
  );
  for (const key of targets) {
    const v = out[key];
    if (!v) continue;
    if (!v.etymology || !v.ipa?.uk || !v.ipa?.us) {
      console.log(`  - ${key}: ${v.error ?? '未找到 Etymology/Pronunciation 章节'}`);
    }
  }
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
