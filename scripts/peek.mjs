// Dev helper: full-page screenshot split into segments (forces reveals visible).
import { chromium } from 'playwright';
const [,, url, prefix, w = '390', h = '844', seg = '1700'] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
await p.evaluate(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in')));
await p.waitForTimeout(900);
const total = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0, i = 0; y < total; y += +seg, i++) {
  await p.screenshot({ path: `${prefix}${i}.png`, fullPage: true, clip: { x: 0, y, width: +w, height: Math.min(+seg, total - y) } });
}
console.log(total);
await b.close();
