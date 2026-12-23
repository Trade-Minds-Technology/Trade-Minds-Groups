// Review build. Traverse the entire page with motion on, then switch the OS preference both ways.
import { chromium } from '@playwright/test';
import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const base = process.env.BASE_URL || 'http://127.0.0.1:3015';
const routes = JSON.parse(readFileSync('content/site-map.json','utf8')).routes
  .map(x=>x.path).filter(path=>path && path!=='/')
  .concat('/privacy','/terms','/cookies','/review');
assert.equal(routes.length,20);
const output = [], failures = [];
const browser = await chromium.launch();
const scene = '[data-scene], [data-inner-hero="document"]';
const transform = el => getComputedStyle(el.querySelector(':scope > svg, :scope > .wrap > div > [aria-hidden="true"]')).transform;
const scroll = (page, y) => page.evaluate(async top=>{
  window.scrollTo({top,behavior:'instant'});
  // Allow one frame for the scroll event, one for intersection delivery and one for paint.
  for(let i=0;i<3;i++) await new Promise(resolve=>requestAnimationFrame(resolve));
},y);

async function inspect(page, path, width, height) {
  const res = await page.goto(base + path);
  assert.equal(res.status(),200);
  await page.waitForFunction(selector=>document.querySelector(selector)?.style.getPropertyValue('--angle'),scene);
  await page.evaluate(()=>document.fonts.ready);
  const hero = page.locator(scene);
  const initial = await hero.evaluate(transform);
  const waiting = await page.locator('[data-reveal].pre').count();
  const shortcut = page.locator('[data-scene] a');
  const id = await shortcut.count() ? await shortcut.getAttribute('href') : null;
  if(width>900){
    await page.mouse.move(width*.83,height*.4);
    await page.waitForFunction(selector=>parseFloat(document.querySelector(selector).style.getPropertyValue('--dx'))>.5,scene);
  }
  await scroll(page,120);
  const moved = await hero.evaluate(el=>parseFloat(el.style.getPropertyValue('--lift')));
  assert.ok(moved<0);
  assert.notEqual(await hero.evaluate(transform),initial,'Hero art did not move');
  const report = {path,width,id,waiting,moved,overflow:0,samples:0,transitions:0,tracks:{},reduced:false};
  const total=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
  const stops=new Set([total]);
  for(let y=120;y<total;y+=height*.56) stops.add(y);
  // Capture intermediate progress even on a short row that fits in a single scroll step.
  const rows=await page.locator('[data-sequence],[data-closing]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY));
  for(const top of rows) for(const portion of [.82,.62,.37]) stops.add(Math.max(0,Math.min(total,top-height*portion)));
  for(const y of [...stops].sort((a,b)=>a-b)){
    await scroll(page,Math.min(y,total));
    const stats=await page.evaluate(()=>{
      const inFrame=el=>{
        const r=el.getBoundingClientRect();
        const clip=el.closest('[data-closing]')?.getBoundingClientRect();
        return r.width>0 && r.height>0 && Math.max(clip?.top??r.top,r.top)<innerHeight-16 &&
          Math.min(clip?.bottom??r.bottom,r.bottom)>0;
      };
      const missed=[...document.querySelectorAll('[data-reveal].pre')].filter(inFrame)
        .map(el=>[el.getAttribute('data-reveal'),el.textContent.trim().slice(0,40)]);
      const tracks={};
      for(const el of document.querySelectorAll('[data-sequence],[data-closing]')){
        if(!inFrame(el)) continue;
        const key=el.hasAttribute('data-closing')?'--wave-y':'--journey';
        const value=el.style.getPropertyValue(key);
        if(value) tracks[key]=parseFloat(value);
      }
      const transitions=document.getAnimations().filter(a=>a instanceof CSSTransition &&
        a.effect?.target?.closest('main [data-reveal],footer [data-reveal]')).length;
      return {overflow:document.documentElement.scrollWidth-innerWidth,missed,tracks,transitions};
    });
    assert.deepEqual(stats.missed,[],'Unrevealed elements '+JSON.stringify(stats.missed));
    report.overflow=Math.max(stats.overflow,report.overflow);
    report.transitions+=stats.transitions;
    report.samples++;
    for(const [k,v] of Object.entries(stats.tracks)) (report.tracks[k]??=[]).push(v);
    if(y>=total) break;
  }
  assert.equal(report.overflow,0);
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('header'),'::before').opacity==='1');
  for(const [selector,key] of [['[data-sequence]','--journey'],['[data-closing]','--wave-y']]){
    if(!await page.locator(selector).count()) continue;
    assert.ok(new Set(report.tracks[key]).size>=2,key+' did not advance');
  }
  await scroll(page,0);
  if(id) {
    const size=await shortcut.boundingBox();
    assert.ok(size.width>=44 && size.height>=44,'Small shortcut');
    if(width<500) await shortcut.tap();
    else await shortcut.click();
    await page.waitForFunction(id=>location.hash===id,id);
    await page.waitForFunction(id=>{
      const target=document.querySelector(id).getBoundingClientRect();
      const bottom=document.querySelector('header').getBoundingClientRect().bottom;
      return target.top>=bottom-2 && target.top<innerHeight*.64;
    },id);
    await page.evaluate(async()=>{
      let last=scrollY,stable=0;
      for(let n=0; n<100 && stable<4; n++){
        await new Promise(resolve=>requestAnimationFrame(resolve));
        stable=last===scrollY ? stable+1 : 0;
        last=scrollY;
      }
    });
    report.anchorTop=Math.round((await page.locator(id).boundingBox()).y);
    const headerBottom=await page.locator('header').first().evaluate(h=>h.getBoundingClientRect().bottom);
    assert.ok(report.anchorTop>=headerBottom-2 && report.anchorTop<=height*.64,'Anchor settled at '+report.anchorTop);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(selector=>!document.querySelector(selector).style.getPropertyValue('--lift') &&
    !document.querySelector('[data-reveal].pre,.undrawn,[style*="--journey"],[style*="--wave-y"]'),scene);
  await scroll(page,0);
  const still=await hero.evaluate(transform);
  await scroll(page,120);
  assert.equal(await hero.evaluate(transform),still);
  report.reduced=true;
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForFunction(selector=>parseFloat(document.querySelector(selector).style.getPropertyValue('--lift'))<0,scene);
  return report;
}

try {
  for (const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,isMobile:width<500});
    page.setDefaultTimeout(4800);
    page.on('pageerror',e=>failures.push([width,page.url(),e.message]));
    for (const path of routes) {
      try {
        output.push(await inspect(page,path,width,height));
      } catch(e) {
        const info=[width,path,e.stack.split('\n').slice(0,3).join(' ')];
        console.log(info);
        failures.push(info);
        await page.emulateMedia({reducedMotion:'no-preference'});
      }
    }
    await page.close();
    console.log('Checked all inner routes at',width);
  }
} finally {
  mkdirSync('docs/verification',{recursive:true});
  writeFileSync('docs/verification/inner-scroll.json',JSON.stringify(output,null,2));
  await browser.close();
}
assert.deepEqual(failures,[]);
console.log('Checked',output.length,'pages and',output.reduce((sum,x)=>sum+x.samples,0),'scroll positions');
