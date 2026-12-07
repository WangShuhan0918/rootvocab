/// <reference types="node" />
/**
 * 证据交集审计 CLI（D15 M3）：npx tsx scripts/audit-root-evidence.ts
 * （或 npm run batch:audit）
 *
 * 全量词条跑 intersectQuote，落盘 Markdown 报告：
 * data/cache/root-evidence-audit.md
 *
 * 红线：报告时间取 pipeline-config（无 new Date()）；只报告，不改任何数据。
 */
import { writeFile } from 'node:fs/promises';

import { ALL_WORDS } from '../data/batches/index';
import { auditCards, type EvidenceAuditRow } from './evidence-audit';
import { GENERATED_AT, ROUND_ID } from './pipeline-config';

const OUT = 'data/cache/root-evidence-audit.md';

/** 已知会干扰交集语义的形态来源（登记，不硬修） */
const KNOWN_CAVEATS = [
  '同形异义根（noc-know/noc-harm、ment/ment-measure、pend-body…）：引文与词素表层形有交集，但交集代理**不区分义项**——语义对错仍需人工审核。',
  'form 命中只证明词根表层形出现在词源引文里，不证明引文描述的是该根的语义分支。',
  '归一化含跨语系转写（希腊字母→拉丁，粗糙送气前置 h，ῥ→rh），机械单字母映射、无语义词典；**英文拼写与源语的正字法对应不在转写表内**——phen↔φαιν（αι→e）、crit↔κριτ（c/k）、jac↔iac（i/j）、quaer↔quir（ae/i）命中失败时仍进人工审核队列。',
  'form 最短 2 字符、lemma 粗词干最短 3 字符；候选须落在引文某个空白分块内（块内标点桥接同词形态连接，空白为真词边界，防跨词误命中）。',
];

function cell(s: string): string {
  return s.replace(/\|/g, '\\|').replace(/\s+/g, ' ');
}

function renderReport(): string {
  const r = auditCards(ALL_WORDS);
  const noHits = r.rows.filter((x) => !x.hit);

  const byRoot = new Map<string, { hit: number; miss: number }>();
  for (const row of r.rows) {
    const e = byRoot.get(row.rootId) ?? { hit: 0, miss: 0 };
    row.hit ? (e.hit += 1) : (e.miss += 1);
    byRoot.set(row.rootId, e);
  }

  const line = (row: EvidenceAuditRow): string =>
    `| ${cell(row.surface)} | ${cell(row.rootId)} | ${cell(row.rootForm)} | ${cell(row.rootLemma)} | ${row.hit ? `✅ ${row.matchedBy ?? ''} \`${row.matchedToken ?? ''}\`` : '❌ no-hit'} | ${cell(row.quotePreview)} |`;

  const md: string[] = [];
  md.push('# 词源引文 ∩ 词根词素 交集审计');
  md.push('');
  md.push(`> 生成：${ROUND_ID} · ${GENERATED_AT}（scripts/audit-root-evidence.ts，确定性）`);
  md.push('> 口径：verification.quote（Wiktionary 词源原文）∩ root 词素 {form, lemma}；归一化 = 跨语系转写（希腊→拉丁，粗气送 h）/ 小写 / 去变音符 / 去标点空白 / 粗词干 / e-i 交替；匹配按引文空白分块（块内标点桥接，空白为词边界）。warning 级机械代理，非语义裁决。');
  md.push('');
  md.push('## 摘要');
  md.push('');
  md.push(`- 词条 **${r.rows.length}** · 命中 **${r.hits}** · no-hit **${r.noHits}** · no-hit 率 **${(r.noHitRate * 100).toFixed(1)}%**`);
  md.push(`- 命中来源：form ${r.rows.filter((x) => x.matchedBy === 'form').length} · lemma ${r.rows.filter((x) => x.matchedBy === 'lemma').length}`);
  md.push('');
  md.push('## 按根统计');
  md.push('');
  md.push('| rootId | hit | miss |');
  md.push('| --- | ---: | ---: |');
  for (const [rid, v] of byRoot) {
    md.push(`| ${rid} | ${v.hit} | ${v.miss} |`);
  }
  md.push('');
  if (noHits.length > 0) {
    md.push('## no-hit 清单（进人工审核队列）');
    md.push('');
    md.push('| surface | rootId | form | lemma | 判定 | quote 预览 |');
    md.push('| --- | --- | --- | --- | --- | --- |');
    for (const row of noHits) md.push(line(row));
    md.push('');
  } else {
    md.push('## no-hit 清单');
    md.push('');
    md.push('无——当前全部词条在交集口径下命中。');
    md.push('');
  }
  md.push('## 方法边界（必须保留）');
  md.push('');
  for (const c of KNOWN_CAVEATS) md.push(`- ${c}`);
  md.push('');
  md.push('## 全量明细');
  md.push('');
  md.push('| surface | rootId | form | lemma | 判定 | quote 预览 |');
  md.push('| --- | --- | --- | --- | --- | --- |');
  for (const row of r.rows) md.push(line(row));
  md.push('');
  return md.join('\n');
}

export async function main(): Promise<void> {
  const md = renderReport();
  await writeFile(OUT, md, 'utf8');
  const r = auditCards(ALL_WORDS);
  console.log(
    `证据交集审计：词条 ${r.rows.length} · 命中 ${r.hits} · no-hit ${r.noHits}（${(r.noHitRate * 100).toFixed(1)}%）`,
  );
  console.log(`写出 ${OUT}`);
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
