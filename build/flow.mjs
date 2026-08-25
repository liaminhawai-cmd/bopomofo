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
// ── radicals: build a character from its parts ──
{
  const {ctx,page}=await open('radicals');
  await page.click('#go-build');
  await page.waitForTimeout(250);
  check((await page.locator('.slot').count())===2,'radicals: expected 2 slots in the frame');
  check((await page.locator('.piece').count())===5,'radicals: expected 5 parts in the bank');

  // a part that does not belong should be refused, not accepted
  const wrong = await page.evaluate(()=>{
    const items=document.getElementById('bank')._items;
    return items.findIndex(it=>!pool.current.parts.some(q=>q.p===it.p));
  });
  await page.locator(`.piece[data-i="${wrong}"]`).click();
  await page.locator('.slot[data-s="0"]').click();
  await page.waitForTimeout(200);
  check(/does not go there/.test(await page.textContent('#hook')),
        'radicals: a wrong part was placed without complaint');
  check((await page.locator('.slot.filled').count())===0,'radicals: wrong part filled a slot');

  for (const slot of [0,1]) {
    const idx = await page.evaluate(s=>{
      const items=document.getElementById('bank')._items;
      const want=pool.current.parts[s].p;
      return items.findIndex((it,i)=>it.p===want &&
        !document.querySelector(`.piece[data-i="${i}"]`).classList.contains('used'));
    }, slot);
    await page.locator(`.piece[data-i="${idx}"]`).click();
    await page.locator(`.slot[data-s="${slot}"]`).click();
    await page.waitForTimeout(320);
  }
  await page.waitForTimeout(900);
  check(await page.evaluate(()=>document.getElementById('frame').classList.contains('fused')),
        'radicals: the frame never fused');
  check((await page.locator('.explain .tag').count())>0,'radicals: no roles explained after fusing');
  check((await page.textContent('#prog-done'))==='1','radicals: counter did not advance');
  await page.screenshot({path:'flow-rad-build.png'});
  await page.click('#next-btn');

  // the parts table is still reachable
  await page.click('.go-home');
  await page.click('#go-list');
  await page.waitForTimeout(200);
  await page.locator('.rad-tile').first().click();
  await page.waitForTimeout(200);
  check(await page.isVisible('#screen-detail'),'radicals: parts table detail did not open');
  check((await page.locator('.ex-row').count())>0,'radicals: no examples listed');
  await page.screenshot({path:'flow-rad-detail.png'});
  await ctx.close();
}
await browser.close();
if(problems.length){ console.log('PROBLEMS:'); problems.forEach(p=>console.log('  - '+p)); process.exit(1); }
console.log('all flows passed');
