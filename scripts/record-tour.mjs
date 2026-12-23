// Review films use the browser's real animation, links and controls.
import { chromium } from '@playwright/test';
import { mkdirSync, renameSync } from 'node:fs';
const base=process.env.BASE_URL||'http://127.0.0.1:3015';
const browser=await chromium.launch();
const dir='docs/video';
mkdirSync(dir,{recursive:true});
const record=async (name,phone=false)=>{
  const size=phone?{width:390,height:844}:{width:1440,height:900};
  const context=await browser.newContext({viewport:size,recordVideo:{dir,size},hasTouch:phone});
  const page=await context.newPage();
  const wait=ms=>page.waitForTimeout(ms);
  const visit=async path=>{await page.goto(base+path);await page.evaluate(()=>document.fonts.ready);await wait(1300);};
  const glide=async (selector,ms=1150,offset=0) => {
    await page.locator(selector).first().evaluate((el,[duration,offset])=>new Promise(resolve=>{
      const start=scrollY;
      const end=el.getBoundingClientRect().top+start-document.querySelector('header').offsetHeight+offset;
      const t0=performance.now();
      const tick=now=>{
        const t=Math.min(1,(now-t0)/duration);
        window.scrollTo({top:start+(end-start)*(t*t*(3-2*t)),behavior:'instant'});
        if(t<1)requestAnimationFrame(tick);else resolve();
      };
      requestAnimationFrame(tick);
    }),[ms,offset]);
    await wait(690);
  };
  const press=async(selector,index=0)=>{
    const button=page.locator(selector).nth(index);
    if(phone)await button.tap({timeout:4000});else await button.click({timeout:4000});
    await wait(820);
  };
  try{
    if(name==='inner-pages'){
      await visit('/about');await glide('#outcomes',1350);
      await visit('/divisions/sales-growth-mentoring');await glide('[data-reveal="path"]',1400,-84);
      await press('[data-reveal="path"] button',1);await press('[data-reveal="path"] button',4);
      await visit('/divisions/recruit');await glide('[data-reveal="path"]',1350,-90);
      await press('[data-reveal="path"] button',2);
      await visit('/solutions/trade-minds-one');await glide('#capacities',1500);
      await press('#capacities [data-step] button',1);await press('#capacities [data-step] button',3);
      await glide('#roadmap',1500);await press('#roadmap button',5);
      await visit('/systems/trading-distribution');await glide('#workflow',1350);
      await visit('/insights');await glide('#library');await glide('#worksheets',1500);
      await press('#worksheets [role=group] button',1);
      await visit('/contact');await glide('#enquiry');
    }else if(phone){
      await visit('/');
      await glide('.tour-index',1300);
      await press('.tour-index summary');
      await press('.tour-index a[href="#divisions"]');await wait(500);
      await press('#divisions [aria-label="Choose a division"] button',1);
      await press('#divisions [aria-label="Choose a division"] button',2);
      await glide('#one');await press('#one [data-step] button',2);
      await glide('#systems');await press('.workflow-demo button',3);
      await glide('#industries');await press('#industries button',2);
      await glide('#method');await glide('#stories');await glide('#founder');
      await glide('#insights');await glide('#cost');await glide('#cost [aria-live]');
      await glide('#compare');await glide('#roadmap');await press('.tour-phases button',2);
      await glide('#tools',1600);await press('#tools .tour-buttons button',1);
      await glide('#faq',1300);await press('#faq summary',1);
      await glide('#contact');
    }else{
      await visit('/');
      await page.mouse.move(1120,350,{steps:20});await wait(680);
      const ids=await page.locator('main > section[data-section]').evaluateAll(els=>els.map(el=>el.id));
      for(const id of ids.slice(1)) {
        await glide('#'+id);
        if(id==='divisions'){
          await press('#divisions [aria-label="Choose a division"] button',1);
          await press('#divisions [aria-label="Choose a division"] button',2);
        }
        if(id==='one'){await press('#one [data-step] button',1);await press('#one [data-step] button',3);}
        if(id==='systems'){await press('.workflow-demo button',0);await press('.workflow-demo button',3);}
        if(id==='industries'){await press('#industries button',1);await press('#industries button',2);}
        if(id==='roadmap'){await press('.tour-phases button',1);await press('.tour-phases button',2);}
        if(id==='tools'){await press('#tools .tour-buttons button',1);}
        if(id==='faq'){await press('#faq summary',0);await press('#faq summary',3);}
      }
      await wait(900);
    }
  }finally{await context.close();}
  renameSync(await page.video().path(),dir+'/'+name+'.webm');
  console.log('Recorded '+name);
};
try{
  const scenes=process.argv.slice(2);
  await Promise.all((scenes.length?scenes:['design-05-tour','inner-pages','phone-tour']).map(name=>record(name,name==='phone-tour')));
}finally{await browser.close();}
