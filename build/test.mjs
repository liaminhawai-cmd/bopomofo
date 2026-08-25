import { chromium } from 'playwright-core';
const EXEC='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const BASE='http://localhost:8765';
const browser = await chromium.launch({ executablePath: EXEC, args:['--no-sandbox'] });
const pages = ['index','sounds','zhuyin','radicals','read','write'];
let fail = 0;
for (const p of pages) {
  const ctx = await browser.newContext({ viewport:{width:430,height:900}, deviceScaleFactor:2 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (m.type()==='error') errs.push('console: '+m.text()); });
  page.on('pageerror', e => errs.push('pageerror: '+e.message));
  await page.goto(`${BASE}/${p}.html`, { waitUntil:'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path:`shot-${p}.png`, fullPage:false });
  console.log(`${p.padEnd(9)} ${errs.length? 'ERRORS':'ok'}`);
  errs.forEach(e => { fail++; console.log('   '+e); });
  await ctx.close();
}
await browser.close();
process.exit(fail?1:0);
