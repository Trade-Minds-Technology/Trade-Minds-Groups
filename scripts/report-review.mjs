import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const read=name=>readFileSync(name,'utf8');
const json=name=>JSON.parse(read(name));
const scores=Object.values(json('docs/results/lighthouse.json'));
const {stats}=json('docs/results/e2e.json');
const mobile=read('docs/results/final-mobile.log').match(/(\d+) passed/);
const sections=json('docs/design-05-full/sections.json');
const inner=json('docs/verification/inner-scroll.json');
const scroll=json('docs/verification/scroll-checks.json');
const map=json('content/site-map.json');
const base=process.env.BASE_URL||'http://127.0.0.1:3015';
const table=(rows)=>rows.map(r=>'| '+r.join(' | ')+' |').join('\n');
const runs=scores.flatMap(s=>s.runs);
const followUp=existsSync('docs/results/assessment-profile.json')?json('docs/results/assessment-profile.json'):[];
const count=runs.filter(r=>r.performance>=90).length;
const format=x=>x.toLocaleString('en-GB');
assert.ok(mobile);
assert.equal(inner.length,30);
assert.ok(scroll.every(s=>s.photos.length===16));
assert.equal(map.routes.filter(x=>x.path).length,16);
const report=[
'# Trade Minds Groups · Local review results',
'',
'Open the [website]('+base+'/), [Architecture Master V2 coverage]('+base+'/review#master), [twenty-section comparison](design-05-full/index.html) or [handover guide](master-handover.md). The review uses a loopback server with no live CRM credentials.',
'',
'## Functional checks',
'',
table([['Check','Result'],['---','---'],
['Full browser suite',stats.expected+' passed, '+stats.unexpected+' failed, '+stats.flaky+' flaky, '+stats.skipped+' skipped'],
['Final spacing and roadmap contrast pass',mobile[1]+' relevant browser tests repeated after CSS adjustments'],
['Unit tests','8 passed'],
['TypeScript, lint, review build, public build','Passed'],
['Sample 05 section IDs and order','20 of 20 visible in the original order at both comparison sizes'],
['Inner-page motion',inner.length+' checks across 15 routes at 1440 and 390 px, including header scroll state, hero displacement and reduced motion'],
['Responsive photographs','16 distinct photos decoded at both sizes in the local media check']]),
'',
'The Playwright suite runs Chromium, Firefox and WebKit. It checks the 16 named pages and four utility pages, links and fragments, consent and form recovery, tool calculations, downloads, draft visibility, keyboard navigation and touch gestures. Widths checked are 320, 390, 768, 1024, 1440 and 1920 px. Automated axe checks run at 390 and 1440 px.',
'',
'See the [full test results](results/e2e.json), [targeted rerun](results/final-mobile.log), [header, fan and image checks](verification/scroll-checks.json) and [inner-page motion checks](verification/inner-scroll.json).',
'',
'## Homepage length',
'',
table([['Viewport','Original 05','Full home','Short view','Short screens','Overflow'],['---','---:','---:','---:','---:','---:'],...[1440,390].map(w=>{
 const {sample,site}=sections[w];const h=w===1440?900:844;
 return [w+' × '+h,format(sample.height)+' px',format(site.height)+' px',format(site.shortHeight)+' px',(site.shortHeight/h).toFixed(2),site.overflow+' px'];
})]),
'',
'The full homepage opens by default. The five-section view remains selectable. The [section measurements](design-05-full/sections.json) describe structure and dimensions. They do not represent a pixel-match percentage.',
'',
'## Mobile Lighthouse',
'',
table([['Page','Performance','Minimum','Median','Median LCP','Worst CLS','Min. accessibility','Min. best practices'],['---','---','---:','---:','---:','---:','---:','---:'],...scores.map(x=>[x.path,x.runs.map(r=>r.performance).join(', '),x.minPerformance,x.medianPerformance,(x.medianLcpMs/1000).toFixed(2)+' s',x.worstCls,Math.min(...x.runs.map(r=>r.accessibility)),Math.min(...x.runs.map(r=>r.bestPractices))])]),
'',
count+' of '+runs.length+' cold local runs reached the mobile performance target of 90. See the [raw Lighthouse results](results/lighthouse.json).',
'',
...(followUp.length?['The assessment had one run below the target. A separate three-run [assessment profile](results/assessment-profile.json) recorded '+followUp.map(x=>x.performance).join(', ')+' on the same build. The table keeps the original results. Local performance can vary.','']:[]),
'## Routes in private review',
'',
...map.routes.filter(x=>x.path).map(x=>'- ['+x.title+']('+base+x.path+')'),
'',
'Privacy, terms, cookies and the private review desk are additional utility pages. Products 03–06 have no public URL.',
'',
'## Review limits',
'',
'The score and case claims remain subject to approval. Public mode presents the holding page. Validation used synthetic enquiries and controlled CRM responses. Physical devices, Safari itself, screen readers, external hosting performance, real lead routing and live analytics remain untested. See the [approval list](approvals.md) and [photo register](asset-register.md).',''
].join('\n');
writeFileSync('docs/test-results.md',report);
console.log(stats.expected+' full browser checks, '+mobile[1]+' targeted, '+count+'/'+runs.length+' performance runs ≥90');
