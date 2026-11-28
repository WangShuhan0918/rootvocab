/**
 * Pipeline A-1：抓取 Wiktionary 权威词源原文（抽取，不生成）
 *   npx tsx scripts/fetch-etymology.ts
 * 输出 data/cache/etymology.json —— 核验引文的证据库，也是比对步骤的输入。
 *
 * 设计约束：
 *  - 只存原文，不做任何解读（解读是下一步的独立比对，防止抽取即失真）
 *  - 显式 User-Agent + 请求间隔，遵守 API 礼仪
 *  - 单词失败不中断整批，error 字段记录原因
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { WORDS } from '../data/words.gen-nat-cog';

const API = 'https://en.wiktionary.org/w/api.php';
// tsx 无 package.json 时按 CJS 转译，__dirname 可用
const OUT = path.join(__dirname, '..', 'data', 'cache', 'etymology.json');

/** 抽取 wikitext 中第一个 Etymology 词级章节（含多义词的 Etymology 1..N） */
function extractEtymology(wikitext: string): string | null {
  const lines = wikitext.split('\n');
  const start = lines.findIndex((l) => /^==+[^=\n]*Etymology[^=\n]*==+\s*$/.test(l));
  if (start < 0) return null;
  const level = lines[start].match(/^==+/)![0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(=+)\s*[^=\n]*\s*=+\s*$/);
    if (m && m[1].length <= level) {
      end = i;
      break;
    }
  }
  const section = lines.slice(start, end).join('\n').trim();
  return section || null;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main(): Promise<void> {
  // 断点续跑：已有词源原文的词跳过，只补失败项
  let out: Record<string, { url: string; etymology: string | null; error?: string }> = {};
  try {
    out = JSON.parse(await readFile(OUT, 'utf8'));
  } catch {
    /* 首次运行 */
  }

  for (const word of WORDS) {
    if (out[word.id]?.etymology) continue;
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
      });
      if (!res.ok) {
        out[word.id] = { url, etymology: null, error: `HTTP ${res.status}` };
      } else {
        const data = (await res.json()) as { parse?: { wikitext?: string } };
        const wikitext = data.parse?.wikitext;
        out[word.id] = wikitext
          ? { url, etymology: extractEtymology(wikitext) ?? null }
          : { url, etymology: null, error: 'no wikitext in response' };
      }
    } catch (err) {
      out[word.id] = { url, etymology: null, error: String(err) };
    }
    await sleep(2000);
  }

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');

  const withText = Object.values(out).filter((v) => v.etymology).length;
  const missing = Object.entries(out).filter(([, v]) => !v.etymology);
  console.log(`抓取完成：${withText}/${WORDS.length} 条含词源原文 → ${OUT}`);
  for (const [id, v] of missing) {
    console.log(`  - ${id}: ${v.error ?? '未找到 Etymology 章节'}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
