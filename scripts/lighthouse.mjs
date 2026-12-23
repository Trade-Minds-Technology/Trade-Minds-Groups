// Three cold mobile Lighthouse runs per page against the production server on :3005.
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { writeFileSync } from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:3005';
const pages = { home: '/', division: '/divisions/sales-growth-mentoring', system: '/systems/real-estate', assessment: '/assessment' };
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const out = {};
for (const [name, path] of Object.entries(pages)) {
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-first-run'] });
    try {
      const { lhr } = await lighthouse(base + path, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices'] });
      runs.push({ performance: Math.round(lhr.categories.performance.score * 100), accessibility: Math.round(lhr.categories.accessibility.score * 100), bestPractices: Math.round(lhr.categories['best-practices'].score * 100),
        lcpMs: Math.round(lhr.audits['largest-contentful-paint'].numericValue), cls: +lhr.audits['cumulative-layout-shift'].numericValue.toFixed(3), tbtMs: Math.round(lhr.audits['total-blocking-time'].numericValue), kb: Math.round(lhr.audits['total-byte-weight'].numericValue / 1024) });
    } finally {
      try { await chrome.kill(); } catch { /* Windows can hold the temp profile briefly */ }
    }
  }
  out[name] = { path, runs, minPerformance: Math.min(...runs.map((r) => r.performance)), medianPerformance: median(runs.map((r) => r.performance)), medianLcpMs: median(runs.map((r) => r.lcpMs)), worstCls: Math.max(...runs.map((r) => r.cls)) };
  console.log(name, JSON.stringify(out[name]));
}
writeFileSync('docs/results/lighthouse.json', JSON.stringify(out, null, 1));
