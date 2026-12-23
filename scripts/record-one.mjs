// Run against a local review build. Records the actual controls and scrolling.
import { chromium } from '@playwright/test';
import { mkdirSync, renameSync } from 'node:fs';

const url = (process.env.BASE_URL || 'http://127.0.0.1:3015') + '/solutions/trade-minds-one';
const browser = await chromium.launch();
const phone=process.argv.includes('--phone');
const size = phone ? {width:390,height:844} : {width:1440,height:900};
const dir = 'docs/video';
mkdirSync(dir,{recursive:true});
try {
  const context = await browser.newContext({viewport:size,hasTouch:phone,isMobile:phone,recordVideo:{dir,size}});
  const page = await context.newPage();
  page.setDefaultTimeout(6500);
  const wait = ms=>page.waitForTimeout(ms);
  const go = async (id,ms=1100) => {
    await page.locator('#'+id).evaluate((node,ms)=>new Promise(resolve=>{
      const start = scrollY;
      const distance = node.getBoundingClientRect().top - 90;
      const t0 = performance.now();
      const tick = now=>{
        const t = Math.min(1,(now-t0)/ms);
        window.scrollTo({top:start+distance*t*t*(3-2*t),behavior:'instant'});
        if(t<1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    }),ms);
    await wait(750);
  };
  const click = async (selector,index=0)=>{
    const target=page.locator(selector).nth(index);
    if(phone)await target.tap();else await target.click();
    await wait(900);
  };
  try {
    await page.goto(url);
    await page.evaluate(()=>document.fonts.ready);
    await wait(2950);
    if(phone){
      for(const [topic,selector,targets] of [
        [8,'[data-figure=vendors] button',[1,4]],
        [10,'#capacities [data-step] button',[1,3,4]],
        [14,'[data-figure=marketing] button',[1,2]],
        [18,'[data-figure=outcomes] button',[1,2]],
        [19,'#method li button',[4,7]],
        [22,'[data-figure=change] button',[2]],
        [25,'[data-figure=india] button',[1,2]],
        [28,'#diagnosis [role=group] button',[4,7,11]],
      ]){
        if(topic===14)await page.locator('#frameworks [data-choice]').nth(1).click();
        await page.locator(selector).first().evaluate(el=>el.closest('[data-framework],section').scrollIntoView({block:'start',behavior:'instant'}));
        await wait(1250);
        if([8,19,25,28].includes(topic)){
          await page.locator(selector).nth(0).evaluate(el=>el.scrollIntoView({block:'center',behavior:'smooth'}));
          await wait(950);
        }
        for(const index of targets)await click(selector,index);
        await wait(390);
      }
    }else{
    await go('business-health');
    await click('#symptoms summary');
    await wait(400);
    await click('#symptoms summary');
    await go('cost');
    for(let i=0;i<4;i++){
      await page.locator('#cost input').last().press('ArrowRight');
      await wait(150);
    }
    await click('#cost button');
    await go('coordination');
    await click('[data-figure=vendors] button',1);
    await click('[data-figure=vendors] button',3);
    await go('principle');
    await wait(370);
    await click('#capacities [data-step] button',1);
    await click('#capacities [data-step] button',3);
    await go('frameworks');
    await click('#frameworks [role=group] button',2);
    await go('capacity-detail',740);
    await click('[data-figure=sales] button',2);
    await go('connections');
    await click('[data-figure=outcomes] button',1);
    await click('[data-figure=outcomes] button',4);
    await go('method');
    await click('#method li button',4);
    await click('#method li button',7);
    await go('roadmap');
    await click('#full-year [aria-pressed]',2);
    await go('transformation');
    await click('[data-figure=change] button',2);
    await go('responsibilities');
    await click('[data-figure=india] button',2);
    await go('diagnosis');
    await click('#diagnosis [role=group] button',4);
    await click('#diagnosis [role=group] button',8);
    await go('faq');
    await click('#faq summary',1);
    await go('next',1400);
    await wait(850);
    }
  } finally {await context.close();}
  renameSync(await page.video().path(),dir+(phone?'/trade-minds-one-mobile.webm':'/trade-minds-one.webm'));
} finally {await browser.close();}
