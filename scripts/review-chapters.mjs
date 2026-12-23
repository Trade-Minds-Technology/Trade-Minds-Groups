// Compare all chapters directly against the unmodified Design 05 source.
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import sharp from 'sharp';
const root = 'docs/design-05-full';
const source = new URL('../../../design/home-review/05.html',import.meta.url).href;
const base = process.env.BASE_URL || 'http://127.0.0.1:3015';
const browser=await chromium.launch();
mkdirSync(root+'/sections',{recursive:true});
const views = {};
try {
  for(const [width,height] of [[1440,900],[390,844]]) {
    const measurements={};
    for(const [key,link] of [['sample',source],['site',base]]) {
      const page=await browser.newPage({viewport:{width,height}, reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(link,{waitUntil:'networkidle'});
      await page.evaluate(async()=>{
        for(const image of document.images) image.loading='eager';
        await document.fonts.ready;
        await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
      });
      await page.waitForTimeout(200);
      const measure=()=>page.evaluate(()=>({
        height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,
        sections:[...document.querySelectorAll('main > section[data-section]')].map((s,i)=>{
          const r=s.getBoundingClientRect();
          return {id:s.id,number:s.dataset.section,top:i?Math.round(r.top+scrollY):0,bottom:Math.round(r.bottom+scrollY),
            title:s.querySelector('h1,h2')?.textContent.replace(/\s+/g,' ').trim(),visible:r.height>0};
        })
      }));
      const data=await measure();
      assert.equal(data.sections.length,20);
      assert.equal(data.overflow,0);
      assert.ok(data.sections.every(s=>s.visible));
      const capture=await page.screenshot({fullPage:true,type:'jpeg',quality:92});
      const info=await sharp(capture).metadata();
      for(const {id,top,bottom} of data.sections) {
        await sharp(capture).extract({left:0,top,width,height:Math.min(bottom,info.height)-top}).jpeg({quality:87}).toFile(root+'/sections/'+key+'-'+width+'-'+id+'.jpg');
      }
      if(key==='site'){
        assert.deepEqual(errors,[]);
        assert.deepEqual(data.sections.map(s=>s.number+'/'+s.id),measurements.sample.sections.map(s=>s.number+'/'+s.id));
        await page.getByLabel('Short view').check();
        const compact=await measure();
        data.shortHeight=compact.height;
        data.shortSections=compact.sections.filter(s=>s.visible).map(s=>s.id);
        assert.equal(data.shortSections.length,5);
        assert.equal(compact.overflow,0);
      }
      measurements[key]=data;
      console.log(width,key,data.height,data.shortHeight,errors);
      await page.close();
    }
    views[width]=measurements;
  }
} finally {await browser.close();}
writeFileSync(root+'/sections.json',JSON.stringify(views,null,2));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const row=({id,number,title})=>`
  <section id="${id}"><h2><span>${number}</span> ${escape(title)} <a href="${base}/#${id}" target="_blank">Try section ↗</a></h2>
    <div>${['sample','site'].map((key,i)=>`<figure><figcaption>${i?'Development':'Original 05'}</figcaption><a href="sections/${key}-1440-${id}.jpg"><img src="sections/${key}-1440-${id}.jpg" alt="${key} ${id}" loading="lazy"></a></figure>`).join('')}</div>
  </section>`;
writeFileSync(root+'/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Design 05 · Trade Minds Groups</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:0 4vw 10vw;background:#f3f6ff;color:#0b1437;font:16px/1.5 system-ui}
main{max-width:1580px;margin:auto}h1{letter-spacing:-.05em;font-size:clamp(32px,4vw,60px);margin-bottom:0}
p{max-width:86ch;color:#404c6f}nav{position:sticky;top:0;z-index:1;display:flex;gap:10px;flex-wrap:wrap;background:#f3f6ffed;padding-block:14px;backdrop-filter:blur(12px)}
button,select{font:inherit;padding:10px 14px;border:1px solid #d1d8ec;background:white;border-radius:28px;max-width:100%;color:#141b45;cursor:pointer}
button[aria-pressed=true]{color:white;background:#680dea}section{scroll-margin-top:130px}
h2{font-size:clamp(18px,2vw,26px);letter-spacing:-.035em}span,a{color:#5b0bd0}h2 a{font-size:14px;margin-left:12px;white-space:nowrap}
section>div{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}figure{margin:0;background:white;border-radius:15px;overflow:hidden;box-shadow:0 6px 20px #15225b0e}
figcaption{font-weight:600;padding:12px 18px}img{display:block;width:100%}body.mobile section>div{max-width:800px;margin:auto}
@media(max-width:660px){section>div{grid-template-columns:1fr}body.mobile section>div{max-width:390px}}
</style><main><h1>Trade Minds Groups · Design 05</h1>
<p>Private comparison of all twenty sections, in order. Select a screen size and open any image for the full resolution. The original includes unverified examples. The site uses the requested header, review photographs and live tools. Figures and client claims awaiting evidence are in <a href="${base}/review#drafts">private review</a>.</p>
<p><a href="${base}/">Open website ↗</a> · <a href="../video/design-05-tour.mp4">Home tour</a> · <a href="../video/phone-tour.mp4">Phone tour</a> · <a href="../video/inner-pages.mp4">Inner pages</a> · <a href="sections.json">Measurements</a></p>
<nav><button aria-pressed="true" data-w="1440">Desktop 1440</button><button aria-pressed="false" data-w="390">Mobile 390</button>
<select aria-label="Jump to section" onchange="location.hash=this.value">${views[1440].site.sections.map(s=>'<option value="'+s.id+'">'+s.number+' '+s.id+'</option>').join('')}</select></nav>
${views[1440].site.sections.map(row).join('')}</main>
<script>
for(const b of document.querySelectorAll('button')) b.onclick=()=>{
 const w=b.dataset.w;
 for(const el of document.querySelectorAll('button')) el.setAttribute('aria-pressed',el===b);
 const near=[...document.querySelectorAll('section')].find(s=>s.getBoundingClientRect().bottom>120);
 const restore=scrollY>180;
 document.body.classList.toggle('mobile',w==='390');
 const sizes=${JSON.stringify(Object.fromEntries(Object.entries(views).map(([w,v])=>[w,Object.fromEntries(Object.entries(v).map(([key,data])=>[key,data.sections.map(s=>s.bottom-s.top)]))])))};
 document.querySelectorAll('figure img').forEach((img,i)=>{
   img.style.aspectRatio=w+'/'+sizes[w][i%2?'site':'sample'][Math.floor(i/2)];
   img.src=img.parentElement.href=img.getAttribute('src').replace(/-(390|1440)-/,'-'+w+'-');
 });
 if(restore)near?.scrollIntoView();
};
document.querySelector('button').click();
</script></html>`);
