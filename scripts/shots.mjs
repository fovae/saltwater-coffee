// Portfolio screenshots: desktop 1440×900 @2x, phone 393×852 @3x → WebP at 3 widths.
// Clock is pinned to a summer Saturday morning so the "Open now" badge and 18:00 weekend hours show.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const PAGE = process.argv[2] ?? 'http://localhost:4322/';
const OUT = new URL('../shots/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const BG = '#f6efe3';

const setups = [
  { prefix: 'd', viewport: { width: 1440, height: 900 }, scale: 2, sizes: [720, 1440, 2880],
    screens: { hero: null, menu: '#menu', visit: '.visit', reviews: '.reviews' } },
  { prefix: 'm', viewport: { width: 393, height: 852 }, scale: 3, sizes: [393, 786, 1179], mobile: true,
    screens: { hero: null, menu: ['#bakes', 65], hours: '#hours', visit: '#visit' } },
];

const meta = {};
const browser = await chromium.launch();
for (const s of setups) {
  const ctx = await browser.newContext({ viewport: s.viewport, deviceScaleFactor: s.scale, isMobile: !!s.mobile, hasTouch: !!s.mobile });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-07-11T10:30:00+01:00'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PAGE, { waitUntil: 'networkidle' });
  // Load every lazy image before capturing.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))));
  });
  await page.evaluate(() => document.fonts.ready);
  for (const [name, sel] of Object.entries(s.screens)) {
    // sel: CSS selector (lands 12px below the top) or [selector, px below the top].
    const [q, gap] = Array.isArray(sel) ? sel : [sel, 12];
    await page.evaluate(([q, gap]) => {
      const top = q ? document.querySelector(q).getBoundingClientRect().top + scrollY - gap : 0;
      scrollTo({ top, behavior: 'instant' });
    }, [q, gap]);
    await page.waitForTimeout(700);
    const buf = await page.screenshot();
    const key = `${s.prefix}-${name}`;
    for (const w of s.sizes) {
      await sharp(buf).resize({ width: w }).webp({ quality: 80 }).toFile(`${OUT}${key}-${w}.webp`);
    }
    meta[key] = { bg: BG, light: true, sizes: s.sizes };
    console.log('shot', key);
  }
  await ctx.close();
}
await browser.close();
writeFileSync(`${OUT}saltwater-coffee-shots.json`, JSON.stringify(meta, null, 1) + '\n');
