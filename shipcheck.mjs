#!/usr/bin/env node
/**
 * ShipCheck CLI — 5-second Pre-Launch Security, AI Search (llms.txt) & SEO Audit
 * Web UI & Full Copy-Paste Fix Kit: https://shipcheck.feedmycode.com
 *
 * Usage:
 *   node shipcheck.mjs https://your-startup.com
 */

const API_BASE = process.env.SHIPCHECK_URL || 'https://shipcheck.feedmycode.com';
const target = process.argv[2];

if (!target || target === '-h' || target === '--help') {
  console.log(`
ShipCheck CLI — Pre-launch Security, AI Search (GEO) & SEO Audit
Powered by https://shipcheck.feedmycode.com

Usage:
  node shipcheck.mjs <url>

Example:
  node shipcheck.mjs https://example.com
`);
  process.exit(target ? 0 : 1);
}

const bold = (s) => `\x1b[1m${s}\x1b[0m`;
const green = (s) => `\x1b[32m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const red = (s) => `\x1b[31m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;

async function main() {
  console.log(dim(`Scanning ${target} via ${API_BASE}...`));
  const res = await fetch(`${API_BASE}/api/scan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: target }),
  });

  const data = await res.json();
  if (!res.ok || !data.id) {
    console.error(red(`Error: ${data.error || `HTTP ${res.status}`}`));
    process.exit(1);
  }

  const scoreColor = data.overallScore >= 85 ? green : data.overallScore >= 65 ? yellow : red;
  console.log('');
  console.log(`${bold(data.host)}  ${scoreColor(bold(`${data.overallScore}/100 (Grade ${data.grade})`))}`);
  console.log(
    `${red(`${data.criticalCount} failed`)} · ${yellow(`${data.warningCount} warnings`)}`
  );

  if (Array.isArray(data.failedTitles) && data.failedTitles.length > 0) {
    console.log('');
    console.log(bold('Failed checks:'));
    for (const title of data.failedTitles) {
      console.log(`  ${red('✗')} ${title}`);
    }
  }

  console.log('');
  console.log(`Full report, social card preview & Fix Kit:`);
  console.log(`  ${bold(data.reportUrl)}`);
  console.log('');
}

main().catch((err) => {
  console.error(red(err.message));
  process.exit(1);
});
