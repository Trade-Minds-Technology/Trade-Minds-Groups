import { chromium } from '@playwright/test';
import { readFileSync,writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const base=process.env.BASE_URL || 'http://127.0.0.1:3015';
const browser=await chromium.launch();
const expected=[
  ['#one-intro','profit acceleration system'],['#one-intro','one coach'],['#signals','systems help it scale'],
  ['#audience','₹50 crore'],['#symptoms','five or more'],['#cost','₹27.36 lakh'],['#inaction','the same delays'],
  ['#coordination','different vendors'],['#differences','12 differences'],['#principle','five-capacity principle'],
  ['#coverage','complete business diagnosis'],['#all-flows','five framework flows'],
  ...['Growth Diagnosis and Accountability','Market Authority Building','Predictable Sales Conversion','Right Team Performance','People, Process and Technology'].map((name,i)=>['[data-framework="'+(i+1)+'"]',name]),
  ['#connections','Business outcomes'],['#method','accelerate'],['#first-quarter','days 46'],['#full-year','months 7'],
  ['#transformation','marketing'],['#story','after six months'],['#experience','15,000+'],['#responsibilities','online, offline and onsite support'],
  ['#ownership','project coordinator'],['#outputs','strategy'],['#diagnostic-report','diagnostic report'],['#faq','guarantee revenue'],
  ['#next','next step'],['#academy','Coimbatore']
];
const figures=JSON.parse(readFileSync('src/content/one-figures.json','utf8'));
const diagrams='signals promise segments profit vendors pentagon flows rhythm marketing sales hiring automation outcomes journey year change leadership india ownership outputs assessment'.split(' ');
const photos=JSON.parse(readFileSync('src/content/photo-library.json','utf8'));
const errors=[],log=[];
try{
  for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:890},hasTouch:width<500,reducedMotion:'reduce'});
    page.setDefaultTimeout(6000);
    page.on('pageerror',err=>errors.push(err.message));
    page.on('response',res=>{if(res.status()>=400)errors.push(res.url())});
    await page.goto(base+'/solutions/trade-minds-one',{waitUntil:'networkidle'});
    assert.equal(await page.locator('main a[href*="one-catalogue"],main nav[aria-label="On this page"]').count(),0);
    for(const [idx,[selector,phrase]] of expected.entries()){
      if(idx>=12&&idx<=16)await page.locator('#frameworks [data-choice]').nth(idx-12).click();
      await page.locator(selector).evaluate(el=>{
        for(let at=el;at;at=at.parentElement) if(at instanceof HTMLDetailsElement)at.open=true;
        el.scrollIntoView({block:'start',behavior:'instant'});
      });
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const element=page.locator(selector);
      await element.waitFor({state:'visible'});
      const content=(await element.innerText()).replace(/\s+/g,' ').toLowerCase();
      assert.ok(content.includes(phrase.toLowerCase()),[width,idx+1,selector,phrase,content.slice(0,120)].join(' | '));
      const box=await element.boundingBox();
      assert.ok(box.y<890 && box.y+box.height>100,selector+' missed viewport');
      log.push({width,page:idx+1,target:selector,found:phrase});
    }
    await page.locator('main details').evaluateAll(list=>list.forEach(el=>el.open=true));
    const live=page.locator('main [data-figure]');
    assert.deepEqual(await live.evaluateAll(els=>els.map(el=>el.dataset.figure).sort()),[...diagrams].sort());
    assert.equal(await live.locator('img, image, iframe, object, canvas').count(),0);
    const figuresVisible=await page.locator('[data-art-page]').evaluateAll(async list=>Promise.all(list.map(async img=>{
      img.loading='eager';
      await img.decode();
      if(!img.naturalWidth||!img.getClientRects().length)throw Error(img.src);
      return img.src.split('/').pop().split('.')[0];
    })));
    assert.deepEqual(figuresVisible.sort(),Object.keys(figures).sort());
    assert.equal(await page.locator('main details:not([open]),main img[src*="one-catalogue"]').count(),0);
    for(const w of [320,360,390,500,768,820,1024,1240,1440,1920]){
      await page.setViewportSize({width:w,height:860});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,'overflow at '+w);
    }
    await page.close();
  }
  const api=await browser.newContext();
  const res=await api.request.get(base+'/api/one-catalogue/trademindone.pdf');
  const buf=await res.body();
  assert.ok(buf.equals(readFileSync('../../documents/trademindone.pdf')));
  const paths=Object.values(photos).flatMap(img=>img.widths.map(w=>'/photos/'+img.prefix+'-'+w+'.webp'));
  for(const file of paths)assert.equal((await api.request.get(base+file)).status(),200,file);
  assert.deepEqual(errors,[]);
  const result={topics:expected.length,interactiveDiagrams:diagrams.length,originalMedia:Object.keys(figures).length,photoSubjects:Object.keys(photos).length,photoFiles:paths.length,originalBytes:buf.length,errors};
  console.log(result);
  writeFileSync('docs/results/one-direct.json',JSON.stringify({...result,log},null,2)+'\n');
}finally{await browser.close();}
