// Exercise the live charts through the DOM in a local review build.
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const site=(process.env.BASE_URL||'http://127.0.0.1:3015')+'/solutions/trade-minds-one';
const browser=await chromium.launch();
const results=[],errors=[];
try{
  for(const width of [390,1440]){
    const touch=width<500;
    const p=await browser.newPage({viewport:{width,height:touch?844:900},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
    p.setDefaultTimeout(8000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{
      if(r.status()>=400||(/one-figures/.test(r.url())&&!/\/(website|academy|plant)\.webp$/.test(r.url())))errors.push(r.url());
    });
    await p.goto(site,{waitUntil:'networkidle'});
    const visit=async el=>{
      await el.evaluate(b=>b.scrollIntoView({block:'center',behavior:'instant'}));
      if(touch)await el.tap();else await el.click();
    };
    await p.locator('main details').evaluateAll(list=>list.forEach(el=>el.open=true));
    const figures=p.locator('[data-figure]');
    assert.equal(await figures.count(),21);
    const log={};
    for(const figure of await figures.all()){
      const key=await figure.getAttribute('data-figure');
      const framework=await figure.evaluate(el=>el.closest('[data-framework]')?.dataset.framework);
      if(framework)await visit(p.locator('#frameworks [data-choice]').nth(Number(framework)-1));
      const buttons=figure.locator('button[aria-pressed]:visible');
      const n=await buttons.count();
      assert(n>1,key);
      assert.equal(await figure.locator('image,img,canvas,iframe').count(),0);
      log[key]=n;
      for(let i=0;i<n;i++){
        const b=buttons.nth(i);
        await visit(b);
        assert.equal(await b.getAttribute('aria-pressed'),'true',width+' '+key+' control '+i);
        const hit=await b.boundingBox();
        assert.ok(hit.width>=24&&hit.height>=24,key+' control size');
        assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,key+' overflow');
      }
    }
    assert.match(await p.locator('#diagnosis [aria-live]').first().innerText(),/Cash flow/i);
    await visit(p.getByRole('button',{name:'Next delivery topic'}));
    assert.match(await p.locator('[data-figure="india"] strong[aria-live]').innerText(),/Owner coaching/i);
    await visit(p.getByRole('button',{name:'Previous implementation step'}));
    assert.match(await p.locator('#method [aria-live]').innerText(),/09/);
    for(const key of ['assessment','pentagon','outcomes']){
      const group=p.locator('[data-figure="'+key+'"] [role=group]').first();
      await group.locator('button').last().press('ArrowRight');
      assert.equal(await group.locator('button').first().getAttribute('aria-pressed'),'true',key+' wrap');
      await p.keyboard.press('End');
      assert.equal(await group.locator('button').last().getAttribute('aria-pressed'),'true',key+' End');
    }
    const viewportChecks=[];
    for(const w of [320,360,390,540,768,821,1024,1440,1920]){
      await p.setViewportSize({width:w,height:780});
      const clipping=await p.locator('[data-figure] button:visible').evaluateAll(btns=>btns
        .filter(b=>b.scrollWidth-b.clientWidth>2||b.scrollHeight-b.clientHeight>2)
        .map(b=>[b.closest('[data-figure]').dataset.figure,b.textContent.slice(0,25),b.scrollWidth-b.clientWidth,b.scrollHeight-b.clientHeight]));
      assert.deepEqual(clipping,[],'No clipped diagram controls at '+w+' '+JSON.stringify(clipping.slice(0,5)));
      viewportChecks.push({width:w,clipping});
    }
    results.push({width,mode:touch?'tap':'click',log,viewportChecks});
    console.log(width,Object.keys(log).length,'diagrams,',Object.values(log).reduce((a,b)=>a+b,0),'selection controls');
    await p.close();
  }
  assert.deepEqual(errors,[]);
  writeFileSync('docs/results/one-graphics.json',JSON.stringify({results,errors},null,2)+'\n');
}finally{await browser.close()}
