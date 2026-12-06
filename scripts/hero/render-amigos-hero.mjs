// Renders scripts/hero/amigos-hero.html to assets/amigos-translate-hero.webp (2x, 2400x1500).
// Run by hand: node scripts/hero/render-amigos-hero.mjs   (needs `playwright`; not a project dependency)
// Optional: drop a portrait interpreter-app screenshot at assets/amigos-mobile.png to add the phone.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const uri = (p) => 'data:image/png;base64,' + readFileSync(p).toString('base64');

const mobilePath = resolve(root, 'assets/amigos-mobile.png');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(resolve(here, 'amigos-hero.html')).href);
await page.evaluate(({ logo, web, mobile }) => {
  document.getElementById('logo').src = logo;
  document.getElementById('web').src = web;
  if (mobile) { document.getElementById('mobile').src = mobile; document.getElementById('phone').classList.add('on'); }
}, {
  logo: uri(resolve(here, 'amigos-logo.png')),
  web: uri(resolve(here, 'amigo-jobs-cropped.png')),
  mobile: existsSync(mobilePath) ? uri(mobilePath) : null,
});
await page.evaluate(() => Promise.all([...document.images].filter(i => i.getAttribute("src")).map(i => i.decode())));
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: 'png' });
if (process.env.HERO_PNG) writeFileSync(process.env.HERO_PNG, png);
const b64 = await page.evaluate(async (b64png) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  c.getContext('2d').drawImage(img, 0, 0);
  return c.toDataURL('image/webp', 0.82).split(',')[1];
}, png.toString('base64'));
await browser.close();
const out = resolve(root, 'assets/amigos-translate-hero.webp');
writeFileSync(out, Buffer.from(b64, 'base64'));
console.log('wrote', out);
