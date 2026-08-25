import { chromium } from 'playwright-core';
const EXEC='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const BASE='http://localhost:8765';
const browser = await chromium.launch({ executablePath: EXEC, args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const problems=[];
async function open(p){
  const ctx=await browser.newContext({viewport:{width:430,height:940},deviceScaleFactor:2});
  const page=await ctx.newPage();
  page.on('pageerror',e=>problems.push(`${p}: pageerror ${e.message}`));
  page.on('console',m=>{if(m.type()==='error')problems.push(`${p}: console ${m.text()}`)});
  await page.goto(`${BASE}/${p}.html`,{waitUntil:'networkidle'});
  return {ctx,page};
}
const check=(c,msg)=>{ if(!c) problems.push(msg); };

// ── sounds ──
{
  const {ctx,page}=await open('sounds');
  await page.click('#start-btn');
  check(await page.isVisible('#screen-practice'),'sounds: practice screen did not open');
  await page.click('#play-btn');
  await page.waitForTimeout(900);
  const revealOn = await page.isEnabled('#reveal-btn');
  check(revealOn,'sounds: "Show me" stayed disabled after pressing play');
  await page.click('#reveal-btn');
  check(await page.isVisible('#judge-tick'),'sounds: judge buttons missing');
  const before=await page.textContent('#prog-done');
  await page.click('#judge-tick');
  await page.waitForTimeout(200);
  const after=await page.textContent('#prog-done');
  check(before!==after,'sounds: counter did not move after a tick');
  await page.screenshot({path:'flow-sounds.png'});
  await ctx.close();
}
// ── zhuyin ──
{
  const {ctx,page}=await open('zhuyin');
  await page.click('#start-btn');
  await page.waitForTimeout(1200);
  check((await page.locator('#ink svg polyline').count())>0,'zhuyin: no strokes drawn');
  await page.screenshot({path:'flow-zhuyin-watch.png'});
  await page.click('#check-btn');
  await page.waitForTimeout(300);
  check(await page.isVisible('#judge-tick'),'zhuyin: judge buttons missing after check');
  await page.screenshot({path:'flow-zhuyin-check.png'});
  await page.click('#judge-tick');
  await page.waitForTimeout(400);
  check((await page.textContent('#prog-done'))==='1','zhuyin: counter did not move');
  await ctx.close();
}
// ── read ──
{
  const {ctx,page}=await open('read');
  await page.click('#start-btn');
  await page.click('#reveal-btn');
  await page.waitForTimeout(200);
  const zy=await page.textContent('#ans-zy');
  check(zy && zy.trim().length>0,'read: no zhuyin shown on reveal');
  check((await page.locator('#ans-facts .fact').count())===3,'read: fact chips missing');
  await page.screenshot({path:'flow-read.png'});
  await page.click('#judge-tick');
  await ctx.close();
}
// ── write ──
{
  const {ctx,page}=await open('write');
  await page.click('#start-btn');
  await page.waitForTimeout(200);
  await page.click('#check-btn');
  await page.waitForTimeout(1800);
  check((await page.locator('#ink svg path').count())>0,'write: no character outline drawn');
  check((await page.locator('#ans-facts .fact').count())===3,'write: fact chips missing');
  await page.screenshot({path:'flow-write.png'});
  await page.click('#judge-tick');
  await page.waitForTimeout(300);
  check((await page.textContent('#prog-done'))==='1','write: counter did not move');
  await ctx.close();
}
// ── radicals ──
{
  const {ctx,page}=await open('radicals');
  await page.click('.rad-tile');
  await page.waitForTimeout(200);
  check(await page.isVisible('#screen-detail'),'radicals: detail did not open');
  check((await page.locator('.ex-row').count())>0,'radicals: no examples listed');
  await page.screenshot({path:'flow-rad-detail.png'});
  await page.click('#d-back');
  await page.click('#quiz-btn');
  await page.waitForTimeout(200);
  check((await page.locator('.opt').count())===3,'radicals: expected 3 answer choices');
  await page.click('.opt');
  await page.waitForTimeout(200);
  check(await page.isVisible('#q-verdict'),'radicals: no feedback after answering');
  check((await page.locator('.opt.right').count())===1,'radicals: correct answer not marked');
  await page.screenshot({path:'flow-rad-quiz.png'});
  await page.click('#q-next');
  await ctx.close();
}
await browser.close();
if(problems.length){ console.log('PROBLEMS:'); problems.forEach(p=>console.log('  - '+p)); process.exit(1); }
console.log('all flows passed');
