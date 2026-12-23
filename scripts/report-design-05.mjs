// Builds docs/design-05-after/index.html from measurements.json and motion/motion.json. Open the file directly; it needs no server.
import { readFileSync, writeFileSync } from 'node:fs';

const dir = 'docs/design-05-after';
const { views } = JSON.parse(readFileSync(`${dir}/measurements.json`, 'utf8'));
const motion = JSON.parse(readFileSync(`${dir}/motion/motion.json`, 'utf8'));
const remaining = JSON.parse(readFileSync(`${dir}/remaining-differences.json`, 'utf8'));

// element -> [label, section it is measured from]; sections start at different heights because the site's page is shorter
const rows = { header: ['Header'], logo: ['Logo'], brand: ['Brand name'], nav: ['Main navigation'], headerCta: ['Header button'], menu: ['Menu button'], eyebrow: ['Hero label'], h1: ['Headline'], copy: ['Hero text'], primary: ['Main button'], secondary: ['Second action'], heroImage: ['Photo frame'], orbit: ['Orbit lines'], note: ['Handwritten note'], roadmap: ['90-day card'], shortcut1: ['Shortcut 1'], shortcut2: ['Shortcut 2'], shortcut3: ['Shortcut 3'], shortcutTitle: ['Shortcut title'], shortcutText: ['Shortcut text'], shortcutArrow: ['Shortcut arrow'], hero: ['Hero, whole section'],
  divisionsTitle: ['Divisions heading', 'divisions'], nextButton: ['Next button', 'divisions'], frontCard: ['Front card', 'divisions'], rightCard: ['Card to its right', 'divisions'], cardTitle: ['Card title', 'divisions'], picks: ['Five choices', 'divisions'], divisions: ['Divisions, whole section', 'divisions'],
  oneTitle: ['ONE heading', 'one'], oneCard: ['ONE detail card', 'one'], oneWheel: ['ONE wheel', 'one'], oneButton: ['ONE button', 'one'], one: ['ONE, whole panel', 'one'], systemsTitle: ['Systems heading', 'systems'], systemsButton: ['Systems button', 'systems'], systems: ['Systems, whole section', 'systems'],
  closingTitle: ['Closing heading', 'closing'], closingButton: ['Closing button', 'closing'], closing: ['Closing band', 'closing'], footerLogo: ['Footer logo', 'footer'], footerColumn: ['Footer column heading', 'footer'], footerLink: ['Footer link', 'footer'], footer: ['Footer', 'footer'] };
const cell = (box, view, from) => { if (!box) return '<td class="none">not there</td>'; const y = from ? box.y - (view[from]?.y ?? 0) : box.y; const n = (v) => Math.round(v * 10) / 10; return `<td>${n(box.x)}, ${n(y)} · ${n(box.width)} × ${n(box.height)}<small>${n(box.font)} px${box.lines ? ` · ${box.lines} line${box.lines > 1 ? 's' : ''}` : ''}</small></td>`; };
const verdict = (name, v) => {
  const from = rows[name][1], r = v.reference[name], a = v.after[name];
  if (!r || !a) return '<td class="far">Different by design</td>';
  const base = (w) => (from ? v[w][from].y : 0);
  const d = { left: a.x - r.x, top: from === name ? 0 : (a.y - base('after')) - (r.y - base('reference')), width: a.width - r.width, height: a.height - r.height, type: a.font - r.font };
  if (name === 'header' || name === 'menu') d.type = 0; // these hold no text of their own
  const off = Object.entries(d).filter(([k, n]) => Math.abs(n) > (k === 'type' ? 1 : 4));
  if (!off.length) return '<td class="near">Within 4 px</td>';
  return `<td class="far">${off.map(([k, n]) => `${k} ${n > 0 ? '+' : '−'}${Math.abs(Math.round(n * 10) / 10)}`).join(', ')}</td>`;
};
const tables = views.map((v) => `<table data-size="${v.width}"${v.width === 1440 ? '' : ' hidden'}><caption class="sr">Measurements at ${v.width} × ${v.height}</caption><thead><tr><th>${v.width} × ${v.height}</th><th>Sample 05</th><th>Before</th><th>Now</th><th>Difference now</th></tr></thead><tbody>
<tr><td>Page height</td><td>${v.reference.pageHeight}</td><td>${v.before.pageHeight}</td><td>${v.after.pageHeight}</td><td>${(v.after.pageHeight / v.height).toFixed(2)} screens</td></tr>
${Object.keys(rows).filter((k) => v.reference[k] || v.after[k]).map((k) => `<tr><td>${rows[k][0]}</td>${cell(v.reference[k], v.reference, rows[k][1])}${cell(v.before[k], v.before, rows[k][1] && (rows[k][1] in v.before) ? rows[k][1] : undefined)}${cell(v.after[k], v.after, rows[k][1])}${verdict(k, v)}</tr>`).join('\n')}</tbody></table>`).join('\n');

const parse = (style) => Object.fromEntries((style || '').split(';').map((x) => x.split(':').map((y) => y.trim())).filter((x) => x[1]));
const value = (which, when, name) => parse(motion[which][when]?.hero)[name] ?? 'none';

const moves = [['Photo lift at 290 px of scrolling', 'scroll', '--lift'], ['Photo scale at 290 px', 'scroll', '--grow'], ['Orbit turn at 290 px', 'scroll', '--sweep'], ['Shortcut accent turn at 290 px', 'scroll', '--spin'], ['Note and card rise at 290 px', 'scroll', '--note'], ['Pointer drift, sideways', 'pointer', '--px'], ['Pointer drift, up and down', 'pointer', '--py']];
const short = (s) => s.replace(/(-?\d+\.\d{3})\d+/, '$1');
const motionTable = `<table><thead><tr><th>1440 × 900, same pointer and scroll position</th><th>Sample 05</th><th>Before</th><th>Now</th></tr></thead><tbody>${moves.map(([label, when, name]) => `<tr><td>${label}</td><td>${short(value('reference', when, name))}</td><td>${short(value('before', when, name))}</td><td>${short(value('after', when, name))}</td></tr>`).join('')}${motion.reference.spread.map((s, i) => `<tr><td>Fan spread with the cards ${Math.round(s.deckTopAt * 100)}% down the screen</td><td>${s.spread.toFixed(2)}</td><td>${motion.before.spread[i].spread.toFixed(2)}</td><td>${motion.after.spread[i].spread.toFixed(2)}</td></tr>`).join('')}<tr><td>Frames drawn in 1.5 s when nothing moves</td><td>${motion.reference.idleFrames}</td><td>${motion.before.idleFrames}</td><td>${motion.after.idleFrames}</td></tr></tbody></table>`;

const sections = { hero: 'Hero', divisions: 'Divisions', one: 'ONE', systems: 'Systems', closing: 'Closing band', footer: 'Footer' };
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Trade Minds Groups · Design 05 after the fixes</title>
<style>
@font-face{font-family:DM;src:url(../../assets/fonts/dm-sans.woff2);font-weight:100 1000}
*{box-sizing:border-box}body{font:16px/1.55 DM,Arial,sans-serif;background:#f6f7fd;color:#0b1030;margin:0}main{max-width:1720px;margin:auto;padding:28px 3vw 60px}
h1{font-size:clamp(30px,3.2vw,52px);line-height:1.1;letter-spacing:-.05em;margin:0 0 .3em;font-weight:575}h2{font-size:26px;letter-spacing:-.04em;margin:0 0 .6em;font-weight:600}h3{font-size:18px;margin:0 0 .5em}p{max-width:80ch;color:#404c6f;margin:0 0 1em}a{color:#590cc7}
section{background:#fff;border:1px solid #dee5f5;border-radius:20px;padding:24px;margin:22px 0}
.bar{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}button{font:600 14px DM,Arial,sans-serif;min-height:44px;padding:8px 16px;border:1px solid #d5dcef;border-radius:12px;background:#fff;color:#152047;cursor:pointer}button[aria-pressed=true]{background:#5c0fd1;border-color:#5c0fd1;color:#fff}:focus-visible{outline:3px solid #7912ff;outline-offset:2px}
.shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.shots.phone{max-width:1200px}figure{margin:0}figcaption{font-weight:650;margin:0 0 6px}figure img,video{display:block;width:100%;border:1px solid #dce1f3;border-radius:10px}.single{max-width:1440px}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;font-size:14px}th,td{text-align:left;padding:.6em .7em;border-bottom:1px solid #e2e7f4;vertical-align:top}td small{display:block;color:#536489;font-size:13px}.near{color:#0b6b3a;font-weight:600}.far{color:#7a3b00;font-weight:600}.none{color:#5d6785}
.scroll{overflow-x:auto}ul{padding-left:1.2em;margin:0}li{margin:0 0 .7em;max-width:95ch;color:#404c6f}li b{color:#0b1030}.sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}[hidden]{display:none!important}
.videos{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,.62fr);gap:18px;align-items:start}@media(max-width:900px){.shots,.videos{grid-template-columns:1fr}section{padding:16px}}
</style></head><body><main>
<h1>Design 05 · Website review</h1>
<p><a href="motion/site-desktop.mp4">Desktop motion</a> · <a href="motion/site-phone-touch.mp4">Mobile motion</a> · <a href="motion/side-by-side-desktop.mp4">Sample and website together</a> · <a href="../video/walkthrough.mp4">Three visitor journeys</a></p>
<p>Compare Sample 05 with the previous build and the updated website at the same sizes. See the <a href="../verification/header-top-1820.png">new desktop header</a> and its <a href="../verification/header-scroll-1820.png">white scroll state</a>. See the <a href="../verification/header-top-390.png">mobile header</a> and <a href="../verification/header-scroll-390.png">mobile scroll state</a>. Earlier motion measurements are from the previous recording.</p>
<section aria-labelledby="look"><h2 id="look">Look</h2>
<div class="bar" id="tabs" role="group" aria-label="Section">${Object.entries(sections).map(([k, n]) => `<button data-tab="${k}">${n}</button>`).join('')}</div>
<div class="bar" id="sizes" role="group" aria-label="Screen size">${views.map((v) => `<button data-size="${v.width}">${v.width} × ${v.height}</button>`).join('')}<button id="mix" aria-pressed="false">Overlay</button></div>
<div class="shots" id="shots"><figure><figcaption>Sample 05</figcaption><a id="ra"><img id="r" alt=""></a></figure><figure id="bf"><figcaption>Before</figcaption><a id="ba"><img id="b" alt=""></a></figure><figure><figcaption>Now</figcaption><a id="na"><img id="n" alt=""></a></figure></div>
<figure class="single" id="single" hidden><figcaption>Sample and website at half strength. Differences appear as double edges.</figcaption><img id="o" alt=""></figure></section>
<section aria-labelledby="move"><h2 id="move">Motion</h2><p>The supplied 17-second video guided the new sequence. At 1–3 seconds the headline comes in first and the device settles into place. On the site, the roadmap card settles beside the office photograph. The icon entrances around 5–7 seconds inspired the shortcuts and the ONE wheel. The photos, FAQ rows and footer appear in stages as they enter the viewport.</p><div class="videos"><figure><figcaption>Sample and website at matching sections</figcaption><video controls muted preload="metadata" src="motion/side-by-side-desktop.webm"></video></figure><figure><figcaption>Phone, touch</figcaption><video controls muted preload="metadata" src="motion/site-phone-touch.webm"></video></figure></div>
<p style="margin-top:14px"><a href="motion/site-desktop.webm">Desktop WebM, 1440 × 900</a>. On a touch phone the photo does not move with the finger (transform: ${motion.touch.photo}; overflow ${motion.touch.overflow} px).</p><div class="scroll">${motionTable}</div></section>
<section aria-labelledby="size"><h2 id="size">Measurements</h2><p>CSS pixels: left, top · width × height, then type size. Below the hero, the top is measured from the start of each section because the website's page is shorter. “Within 4 px” also means type within 1 px.</p><div class="scroll">${tables}</div></section>
<section aria-labelledby="left"><h2 id="left">What is still different</h2><ul>${remaining.map(([title, text]) => `<li><b>${title}</b> ${text}</li>`).join('')}</ul></section>
<p><a href="measurements.json">measurements.json</a> · <a href="motion/motion.json">motion.json</a> · <a href="../design-05-comparison/index.html">The first comparison, unchanged</a></p>
</main><script>
const el=(id)=>document.getElementById(id);let tab='hero',size=1440,mix=false;
function draw(){const k=size+'-'+tab;for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',b.dataset.tab===tab);for(const b of document.querySelectorAll('button[data-size]'))b.setAttribute('aria-pressed',+b.dataset.size===size);for(const t of document.querySelectorAll('table[data-size]'))t.hidden=+t.dataset.size!==size;
el('mix').setAttribute('aria-pressed',mix);el('shots').hidden=mix;el('single').hidden=!mix;el('single').style.maxWidth=size+'px';el('shots').classList.toggle('phone',size<700);
const show=(id,src,alt)=>{el(id).src=src;el(id).alt=alt;const a=el(id+'a');if(a)a.href=src};const name=el('tabs').querySelector('[aria-pressed=true]').textContent+' at '+size+' px, ';
show('r','captures/reference-'+k+'.jpg',name+'sample');show('n','captures/after-'+k+'.jpg',name+'website now');show('o','overlays/'+k+'.jpg',name+'both pages overlaid');show('b','../verification/before/captures/after-'+k+'.jpg',name+'website before')}
document.addEventListener('click',(e)=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab)tab=b.dataset.tab;if(b.dataset.size)size=+b.dataset.size;if(b.id==='mix')mix=!mix;draw()});draw();
</script></body></html>`;
writeFileSync(`${dir}/index.html`, html);
// a plain list of anything outside the limits, for the terminal
for (const v of views) for (const k of Object.keys(rows)) { const t = verdict(k, v); if (t.includes('far')) console.log(v.width, k, t.replace(/<[^>]+>/g, '')); }
