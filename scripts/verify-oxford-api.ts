/**
 * Oxford Dictionaries API sandbox 实测入口：
 *   OXFORD_APP_ID=xxx OXFORD_APP_KEY=yyy npx tsx scripts/verify-oxford-api.ts
 *
 * 密钥从 developer.oxforddictionaries.com 注册 sandbox 获取（500 次免费调用）。
 *
 * 逐字段核对 WordCard 需求：en-gb/en-us 双库 IPA、英文释义与例句、en→zh 翻译、
 * thesaurus 同反义；并在运行时扫描响应键，复核文档层面「无 CEFR、无 collocations」的结论。
 * 每词 4 次调用；4 词 = 16 次，落在免费额度内。
 */
const APP_ID = process.env.OXFORD_APP_ID;
const APP_KEY = process.env.OXFORD_APP_KEY;
const BASE = 'https://od-api-sandbox.oxforddictionaries.com/api/v2';

if (!APP_ID || !APP_KEY) {
  console.error('缺少 OXFORD_APP_ID / OXFORD_APP_KEY 环境变量');
  console.error('先在 developer.oxforddictionaries.com 注册 sandbox，再执行：');
  console.error('  OXFORD_APP_ID=xxx OXFORD_APP_KEY=yyy npx tsx scripts/verify-oxford-api.ts');
  process.exit(1);
}

// sandbox 只开放以 A 开头的词（付费计划才全量），故测试词均取 A 开头：
// 低阶常用词 + 中阶 + C1，覆盖「保留词根机制但无词根不报错」的目标场景
const TEST_WORDS = ['apple', 'abate', 'ambiguous', 'audacious'];

type Probe = { path: string; status: number; json: any };

async function get(path: string): Promise<Probe> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { app_id: APP_ID!, app_key: APP_KEY! },
  });
  let json: any = null;
  try {
    json = await res.json();
  } catch {
    /* 404 等非 JSON 响应 */
  }
  return { path, status: res.status, json };
}

function entryOf(probe: Probe): any {
  return probe.json?.results?.[0]?.lexicalEntries?.[0]?.entries?.[0];
}

function phonetic(entry: any): string | undefined {
  // en-us 同词会同时返回 respell（如 əˈbāt）与 IPA（如 əˈbeɪt）两条；
  // 只取 phoneticNotation === 'IPA'，否则拿到的是 respell 而非真 IPA
  return entry?.pronunciations?.find(
    (p: any) => p.phoneticNotation === 'IPA' && p.phoneticSpelling,
  )?.phoneticSpelling;
}

function firstDefinition(entry: any): string | undefined {
  return entry?.senses?.[0]?.definitions?.[0];
}

function collectKeys(value: unknown, out: Set<string>): void {
  if (Array.isArray(value)) {
    for (const v of value) collectKeys(v, out);
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      out.add(k);
      collectKeys(v, out);
    }
  }
}

async function main(): Promise<void> {
  const allKeys = new Set<string>();
  let calls = 0;

  for (const word of TEST_WORDS) {
    const probes = await Promise.all([
      get(`/entries/en-gb/${word}?fields=pronunciations,definitions,examples`),
      get(`/entries/en-us/${word}?fields=pronunciations,definitions,examples`),
      get(`/translations/en/zh/${word}?fields=translations,definitions,examples,pronunciations`),
      get(`/thesaurus/en/${word}`),
    ]);
    calls += probes.length;
    for (const p of probes) collectKeys(p.json, allKeys);

    const [gb, us, zh, thes] = probes;
    const gbEntry = entryOf(gb);
    const usEntry = entryOf(us);
    const zhEntry = entryOf(zh);
    const thesEntry = entryOf(thes);

    const zhTranslations: string[] =
      zhEntry?.senses?.flatMap((s: any) => (s.translations ?? []).map((t: any) => t.text)) ?? [];
    const synonyms: string[] =
      thesEntry?.senses?.flatMap((s: any) => (s.synonyms ?? []).map((x: any) => x.text)) ?? [];
    const antonyms: string[] =
      thesEntry?.senses?.flatMap((s: any) => (s.antonyms ?? []).map((x: any) => x.text)) ?? [];
    const examples: string[] =
      [...(gbEntry?.senses ?? []), ...(usEntry?.senses ?? [])].flatMap(
        (s: any) => (s.examples ?? []).map((e: any) => e.text),
      ) ?? [];

    console.log(`\n── ${word} ──────────────────────────────`);
    console.log(`  en-gb  HTTP ${gb.status}  IPA ${phonetic(gbEntry) ?? '—'}`);
    console.log(`         释义 ${firstDefinition(gbEntry) ?? '—'}`);
    console.log(`  en-us  HTTP ${us.status}  IPA ${phonetic(usEntry) ?? '—'}`);
    console.log(`  en→zh  HTTP ${zh.status}  中文 ${zhTranslations.slice(0, 3).join(' / ') || '—'}`);
    console.log(
      `  thes   HTTP ${thes.status}  同义 ${synonyms.length} 反义 ${antonyms.length} 例句(英美合计) ${examples.length}`,
    );
    for (const p of probes) {
      if (p.status !== 200) console.log(`  ! ${p.path} → ${p.json?.error ?? '（无错误体）'}`);
    }
  }

  const suspicious = [...allKeys].filter((k) =>
    /cefr|collocat|proficien|difficulty|^level$/i.test(k),
  );

  console.log(`\n调用 ${calls} 次（sandbox 免费额度 500）`);
  console.log(`响应字段全集（去重 ${allKeys.size} 个）：${[...allKeys].sort().join(', ')}`);
  console.log(
    suspicious.length > 0
      ? `CEFR/collocation 相关键（与 spec 预期不符，需人工确认）：${suspicious.join(', ')}`
      : 'CEFR/collocation 相关键：无（与 Swagger spec 一致——这两项 API 不提供）',
  );
}

void main();
