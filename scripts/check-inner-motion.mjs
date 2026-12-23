// Exercise scroll motion with the normal and reduced-motion OS settings.
import { chromium } from '@playwright/test';
import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';

const base=process.env.BASE_URL||'http://127.0.0.1:3015';
const routes=JSON.parse(readFileSync('content/site-map.json','utf8')).routes.map(x=>x.path).filter(x=>x&&x!=='/');
assert.equal(routes.length,15);
const output=[];
const browser=await chromium.launch();
try{
  for(const [width,height] of [[1440,900],[390,844]]){
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'no-preference'});
    page.setDefaultTimeout(10000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for(const path of routes){
      await page.goto(base+path);
      const hero=page.locator('[data-scene]');
      await page.waitForFunction(()=>document.querySelector('[data-scene]')?.style.getPropertyValue('--angle'));
      const id=await hero.locator('a').getAttribute('href');
      const stats=await page.evaluate(()=>{
        const scene=document.querySelector('[data-scene]');
        const value=()=>parseFloat(scene.style.getPropertyValue('--lift'));
        const initial=value();
        const waiting=document.querySelectorAll('[data-reveal].pre').length;
        const start=scene.getBoundingClientRect().top;
        scrollTo({top:Math.min(170,start+60),behavior:'instant'});
        return {initial,waiting};
      });
      await page.waitForFunction(()=>parseFloat(document.querySelector('[data-scene]').style.getPropertyValue('--lift'))<0);
      const moved=await hero.evaluate(el=>parseFloat(el.style.getPropertyValue('--lift')));
      const chapter=page.locator(id);
      await chapter.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
      await page.waitForFunction(()=>![...document.querySelectorAll('[data-reveal].pre')].some(el=>{
        const r=el.getBoundingClientRect();return r.width>0&&r.top<innerHeight-30&&r.bottom>0;
      }));
      await page.waitForFunction(()=>document.querySelector('header').hasAttribute('data-scrolled'));
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(overflow<=0,path+' overflow '+overflow);
      assert.ok(moved<stats.initial,path);
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.waitForFunction(()=>!document.querySelector('[data-scene]').style.getPropertyValue('--lift')&&!document.querySelector('[data-reveal].pre'));
      output.push({path,width,id,...stats,moved,overflow,reduced:true});
      await page.emulateMedia({reducedMotion:'no-preference'});
    }
    assert.deepEqual(errors,[]);
    console.log('Checked all inner routes at',width);
    await page.close();
  }
} finally {writeFileSync('docs/verification/inner-scroll.json',JSON.stringify(output,null,2));await browser.close();}
