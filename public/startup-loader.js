/*
 * Trade Minds Groups • full-screen startup loader
 *
 * Artwork and timing come from the supplied Trade-Minds-Groups-Loader. Every moving piece is painted once
 * as its own small picture, and its whole movement is handed to the browser as transform and opacity
 * keyframes, so the loader keeps moving evenly while the page's own scripts are starting. The supplied
 * version redrew the full screen from script on every frame. The progress line under the name and the
 * passing glints were removed: the first on request, the second because they could not move smoothly.
 *
 * The server supplies <div id="tmg-splash"> as the first element of <body>, directly before this script.
 * data-min-ms   shortest playing time before the logo leaves
 * data-timeout  removes the loader if the page never reports ready (default 15 seconds)
 * data-ready    "manual" waits for the window event tmg:ready only
 */
(() => {
  'use strict';
  const tag=document.currentScript;
  const host=document.getElementById('tmg-splash');
  if(!tag || !host || host.shadowRoot) return;
  const config=tag.dataset;
  const minimum=Math.max(0,Number(config.minMs)||0);
  const limit=Math.max(1,Number(config.timeout)||15000);
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const INTRO=1700, BEAT=2050, DRIFT=5300, FLIGHT=710, FADE=230, HOLD=900;

  const clamp=n=>Math.min(Math.max(n,0),1);
  const frac=(x,start,len)=>clamp((x-start)/len);
  const smooth=n=>n*n*(3-2*n);
  const easeOut=n=>1-Math.pow(1-n,3);
  const lerp=(a,b,k)=>a+(b-a)*k;
  const fmt=n=>Math.round(n*1000)/1000;
  const pos=(x,y)=>'translate('+fmt(x)+'px,'+fmt(y)+'px)';
  const size=(x,y=x)=>'scale('+Math.round(x*1e5)/1e5+','+Math.round(y*1e5)/1e5+')';
  const alpha=n=>fmt(clamp(n));

  // Sizes that depend only on the window. mark and name are the scale of the two parts of the logo.
  function measure(){
    const w=Math.max(1,host.clientWidth), h=Math.max(1,host.clientHeight);
    const portrait=h>w*1.17;
    const dw=Math.min(w*(portrait?.776:.72),h*(portrait?.65:.81),Math.max(390,Math.min(w*.321,510)));
    const d=dw/900;
    return {w,h,d,dw,oy:h*(portrait?.473:.475),mark:d*358/692,name:d,aw:Math.min(.65*w,.98*h),ah:Math.min(.56*h,.80*w)};
  }

  /** The state of every moving piece at time t; exit runs from 0 to 1 while the logo flies to its place. */
  function frame(m,t,exit=-1,target=null,still=false){
    const {w,h,d,dw,oy,mark,name,aw,ah}=m;
    const phase=(start,period)=>Math.max(0,t-start)%period;
    const a={};
    const moving=exit>=0&&target;
    const p=clamp(exit), zoom=1-smooth(frac(p,.77,.23)), travel=smooth(frac(p,.01,.80));
    const exitAlpha=moving?1-smooth(frac(p,.82,.175)):1-smooth(p);
    const s=still?1:.93+.07*easeOut(frac(t,0,710));
    const draw=still?1:smooth(frac(t,265,710));
    let mx=w*.5,my=oy-82*d,mw=d*358*s,nx=w*.5,ny=oy+175*d,nw=dw;
    if(moving){
      const ax=target.x+target.w*22/294,ay=target.y+target.h*.50;
      const tx=target.x+target.w*176/294,ty=target.y+target.h*.556;
      const bend=Math.sin(Math.PI*travel)*travel;
      mx=lerp(mx,ax,travel);my=lerp(my,ay,travel)-Math.sin(Math.PI*travel)*h*.039;
      mx-=Math.min((d*192+target.w*.21)*bend,Math.max(0,mx-mw*.5-6));
      mw=lerp(mw,target.w*44/294,travel);
      nx=lerp(nx,tx,travel)+(d*51+target.w*.08)*bend;ny=lerp(ny,ty,travel)+Math.sin(Math.PI*travel)*(d*57-h*.039);
      nw=lerp(nw,target.w*235/294,travel);
    }
    a.symbol={transform:pos(mx,my)+size(mw/692/mark)+pos(-968*mark,-308*mark),opacity:alpha(exitAlpha)};
    a.type={transform:pos(nx,ny)+size(nw/900/name)+pos(-450*name,-48*name),opacity:alpha(exitAlpha)};
    for(let i=0;i<3;i++){
      const dt=t-i*100;
      const b=[615.7,580.55,545.73][i],cy=[256.6,166.28,29.9][i];
      const lead=still?1:easeOut(frac(dt,0,460));
      const tail=still?1:smooth(frac(dt,455,195));
      const sy=.33+.696*lead-.026*tail;
      const beat=phase(1450+i*113,BEAT);
      const hop=still?0:(smooth(frac(beat,0,226))-smooth(frac(beat,226,265)))*zoom;
      a['stem'+i]={transform:pos(0,b*(1-sy)*mark)+size(1,sy),opacity:alpha(.24+.76*lead)};
      a['pip'+i]={transform:pos(0,((b-cy)*(1-sy)-hop*26)*mark),opacity:alpha(.28+.72*lead)};
    }
    // The ring is drawn in two strokes: the short one behind the figures, then the long one to the arrowhead.
    const back=(1-frac(draw,0,.17))*99*mark, front=(1-frac(draw,.15,.85))*718*mark;
    a.ringBack={transform:pos(0,-back)};a.ringBackIn={transform:pos(0,back)};
    a.ringFront={transform:pos(-front,0)};a.ringFrontIn={transform:pos(front,0)};
    a.first={transform:pos(0,30*(1-(still?1:easeOut(frac(t,230,545))))*name),opacity:alpha(still?1:.34+.66*easeOut(frac(t,230,545)))};
    const second=still?1:easeOut(frac(t,355,548));
    a.last={transform:pos(0,32*(1-second)*name),opacity:alpha(.3+.7*second)};
    const line=(1-(still?1:smooth(frac(t,702,510))))*318*name, lineAlpha=1-smooth(frac(p,0,.29));
    a.pen={transform:pos(-line,0),opacity:alpha(lineAlpha)};a.penIn={transform:pos(line,0)};
    const curve=still?0:Math.sin(t/DRIFT*Math.PI*2);
    const sweep=still?0:1-easeOut(frac(t,0,1270));
    a.silkA={transform:pos(-aw*(sweep*.10+.032*curve),h+ah*(sweep*.12-.024*curve))};
    a.silkB={transform:pos(w+aw*(sweep*.09+.021*curve),-ah*(sweep*.14-.035*curve))};
    a.pane={opacity:alpha(moving?1-smooth(frac(p,.80,.20)):exitAlpha)};
    if(moving){
      const bx=target.x+target.w*.5,by=target.y+target.h*.5;
      const far=Math.hypot(Math.max(w-bx,bx),Math.max(h-by,by))+2;
      a.pane.clipPath='circle('+fmt(lerp(far,target.w*.51,smooth(frac(p,0,.985))))+'px at '+fmt(bx)+'px '+fmt(by)+'px)';
    }
    return a;
  }

  // Artwork: [path, colour or gradient, line width, opacity]. A gradient is x1, y1, x2, y2, then position and colour pairs.
  const BARS=[0,210,0,523,0,'#7812ff',1,'#01a2e9'], ARROW=[649,501,1265,359,0,'#028fe4',1,'#01d3dc'];
  const RING='M748.1 380.5 C703 406 622.48 459.14 622.48 501 C622.48 519.68 639.51 531.4 650 535.73 C671.56 544.64 700.27 545.4 716 545.4 C744.55 545.4 812.89 541.41 922.5 511.38 C1013.71 486.39 1126.13 442.13 1196.5 396.46 C1232.79 372.91 1242.52 367.13 1290.5 321.4 C1295.97 316.19 1299 326.2 1304.35 324.86 C1308.95 323.71 1309.94 317.63 1310.54 311.45 L1313.55 281.22 C1313.89 277.31 1311.15 275.35 1307.42 276.91 L1278.04 289.21 C1268.74 293.11 1265.2 300.51 1273.73 304 C1278.24 305.84 1282.51 308.24 1278.5 312.18 C1244.34 345.73 1208.24 368.72 1196.5 375.73 C1110.76 426.91 1022.33 456.04 922.5 481.2 C871.65 494.01 826.75 502.24 823.5 502.82 C820.17 503.42 792.54 510.04 757 510.04 C732.77 510.04 685.3 506.9 685.3 483 C685.3 462.07 721.18 433.3 748.1 414.45Z';
  const SKY=[0,'#d3eaff',0.27,'#f1f8ff',0.57,'#ffffff',1,'#f8faff'];
  // Soft lights over the sky: centre x and y, radius x and y, opacity, then position and colour pairs.
  const GLOW=[
    [1360,-94,857,511,1,0,'#75b9fbc4',1,'#8ec8fa00'],
    [1335,654,665,626,1,0,'#d8caffc2',1,'#e4d6ff00'],
    [206,778,575,525,0.63,0,'#d8caffc2',1,'#e4d6ff00'],
    [759,442,669,502,1,0,'#ffffff',0.46,'#ffffffc9',1,'#ffffff00'],
  ];
  const art={
    silkA:[
      ['M-50 597 C75 245 312 79 763 -20 H-50Z',[31.3,535.3,492.16,-147.86,0,'#ba89ff9e',0.55,'#956aff3d',1,'#8881ff08']],
      ['M-50 575 C63 200 314 54 693 -20 C265 23 34 209 -50 575Z',[-5.42,479.8,455.51,-51.5,0,'#6f23f8c7',0.48,'#7c30ffde',1,'#5883ff61']],
      ['M-50 575 C34 209 265 23 693 -20 H-50Z',[-35.14,473.85,252.89,-78.97,0,'#fafafff0',1,'#edecffcc']],
      ['M-50 619 C102 257 345 64 720 -38',[27,553.3,557.12,9.66,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.76],
      ['M-50 614.36 C123.75 271.5 397.49 83.72 766.98 -38',[31.7,549.12,556.05,-25.46,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.68],
      ['M-50 609.72 C145.5 286 449.98 103.44 813.96 -38',[36.4,544.95,553.02,-58.01,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.6],
      ['M-50 605.08 C167.25 300.5 502.47 123.16 860.94 -38',[41.09,540.77,548.42,-88.03,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.52],
      ['M-50 600.44 C189 315 554.96 142.88 907.9200000000001 -38',[45.79,536.6,542.59,-115.62,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.44],
      ['M-50 595.8 C210.75 329.5 607.45 162.60000000000002 954.9 -38',[50.49,532.42,535.82,-140.89,0,'#7645ff29',0.56,'#6930feb3',1,'#7e51ff29'],1.8,0.36],
    ],
    silkB:[
      ['M-50 597 C75 245 312 79 763 -20 H-50Z',[31.3,535.3,492.16,-147.86,0,'#66c9fc9e',0.55,'#6272ff3d',1,'#8881ff08']],
      ['M-50 575 C63 200 314 54 693 -20 C265 23 34 209 -50 575Z',[-5.42,479.8,455.51,-51.5,0,'#219bfec7',0.48,'#6754f4de',1,'#8850ff61']],
      ['M-50 575 C34 209 265 23 693 -20 H-50Z',[-35.14,473.85,252.89,-78.97,0,'#fafafff0',1,'#b7e6ffcc']],
      ['M-50 619 C102 257 345 64 720 -38',[27,553.3,557.12,9.66,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.76],
      ['M-50 614.36 C123.75 271.5 397.49 83.72 766.98 -38',[31.7,549.12,556.05,-25.46,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.68],
      ['M-50 609.72 C145.5 286 449.98 103.44 813.96 -38',[36.4,544.95,553.02,-58.01,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.6],
      ['M-50 605.08 C167.25 300.5 502.47 123.16 860.94 -38',[41.09,540.77,548.42,-88.03,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.52],
      ['M-50 600.44 C189 315 554.96 142.88 907.9200000000001 -38',[45.79,536.6,542.59,-115.62,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.44],
      ['M-50 595.8 C210.75 329.5 607.45 162.60000000000002 954.9 -38',[50.49,532.42,535.82,-140.89,0,'#3e77ea29',0.56,'#4f75ffb3',1,'#7e51ff29'],1.8,0.36],
    ],
    stem0:[
      ['M763.7 496.8V361.5a59 59 0 0 1 118 0v18.2l-20.86 36.13a8.8 8.8 0 0 0 7.62 13.2h13.24v48.4C828.5 489.8 797.8 495.9 763.7 496.8Z',BARS],
      ['M763.7 555.8C803.4 551.6 841.6 544.6 881.7 535.38V589.51L763.7 615.7Z',BARS],
    ],
    stem1:[
      ['M922.1 468V429.03H939.09a8.8 8.8 0 0 0 7.62-13.2L922.1 373.2V266.15a59.05 59.05 0 0 1 118.1 0v10.05l-24.22 41.95a8.8 8.8 0 0 0 7.62 13.2h16.6v101.8C1000.6 446.8 963 457.85 922.1 468Z',BARS],
      ['M922.1 525.2C962.6 513.9 1001 501.2 1040.2 486.33V554.37L922.1 580.55Z',BARS],
    ],
    stem2:[
      ['M1078.85 418.85V331.35h15.55a8.8 8.8 0 0 0 7.62-13.2l-23.17-40.13V132.23a59 59 0 0 1 118 0v228.55C1160.3 382.9 1121.1 402.15 1078.85 418.85Z',BARS],
      ['M1078.85 470.85C1120.65 452.9 1162 432.75 1196.85 411.18V519.55L1078.85 545.73Z',BARS],
    ],
    pip0:[['M792.8000000000001 256.6a29.9 29.9 0 1 0 59.8 0a29.9 29.9 0 1 0 -59.8 0','#6921fa']],
    pip1:[['M949.25 166.28a29.9 29.9 0 1 0 59.8 0a29.9 29.9 0 1 0 -59.8 0','#6921fa']],
    pip2:[['M1104.78 29.9a29.9 29.9 0 1 0 59.8 0a29.9 29.9 0 1 0 -59.8 0','#6921fa']],
    ringBack:[[RING,ARROW]],
    ringFront:[[RING,ARROW]],
    first:[['M43.2,130V70.9H22.7V60H77V70.9H56.6V130Zm34.64,0V79.6h12l1.3,9.3v0q1.8,-3.3 4.5,-5.6 2.8,-2.3 6.29,-3.6 3.6,-1.3 7.9,-1.3v14.3h-4.6q-3,0 -5.59,0.7 -2.5,0.7 -4.4,2.3 -1.9,1.5 -2.9,4.2 -1,2.7 -1,6.8V130Zm54.15,1.2q-6.3,0 -10.4,-2 -4.1,-2.1 -6.1,-5.5 -1.9,-3.5 -1.9,-7.7 0,-4.6 2.3,-8.1 2.4,-3.5 7.1,-5.5 4.8,-2 12,-2h12.5q0,-3.7 -1,-6.1 -1,-2.5 -3.1,-3.7 -2.1,-1.2 -5.6,-1.2 -3.8,0 -6.5,1.7 -2.6,1.6 -3.2,5h-13.1q0.5,-5.4 3.5,-9.3 3.1,-4 8.1,-6.2 5.1,-2.2 11.3,-2.2 7.1,0 12.3,2.4 5.2,2.4 8,6.9 2.8,4.5 2.8,11.1V130h-11.4l-1.5,-7.7v0q-1.1,2 -2.6,3.6 -1.5,1.6 -3.5,2.8 -2,1.2 -4.5,1.8 -2.5,0.7 -5.5,0.7zm3.2,-10.4q2.6,0 4.6,-0.9 2.1,-1 3.6,-2.6 1.5,-1.7 2.3,-3.8 0.9,-2.2 1.2,-4.7v-0.1h-10.3q-3.1,0 -5.1,0.8 -1.9,0.7 -2.8,2.1 -0.9,1.4 -0.9,3.2 0,2 0.9,3.3 0.9,1.3 2.6,2 1.7,0.7 3.9,0.7zM192.25,131.2q-6.9,0 -12.4,-3.4 -5.4,-3.4 -8.5,-9.4 -3.1,-6 -3.1,-13.5 0,-7.7 3.1,-13.6 3.2,-6 8.7,-9.4 5.6,-3.5 12.5,-3.5 5.4,0 9.5,2 4.1,2 6.6,5.7V58h13.5v72h-12l-1.5,-6.9v0q-1.5,2.1 -3.8,4 -2.2,1.9 -5.3,3 -3.1,1.1 -7.3,1.1zm3.2,-11.8q4,0 7,-1.8 3.1,-1.9 4.8,-5.2 1.7,-3.3 1.7,-7.6 0,-4.3 -1.7,-7.6 -1.7,-3.3 -4.8,-5.1 -3,-1.9 -7,-1.9 -3.8,0 -6.9,1.9 -3.1,1.8 -4.9,5.1 -1.7,3.3 -1.7,7.5 0,4.4 1.7,7.7 1.8,3.3 4.8,5.2 3.1,1.8 7,1.8zm60.35,11.8q-7.6,0 -13.5,-3.2 -5.8,-3.3 -9.1,-9.1 -3.2,-5.9 -3.2,-13.6 0,-7.9 3.2,-13.9 3.3,-6.1 9.1,-9.5 5.8,-3.5 13.5,-3.5 7.5,0 13.1,3.3 5.6,3.3 8.7,8.9 3.1,5.6 3.1,12.7 0,1 0,2.3 0,1.2 -0.2,2.5h-40.9v-8.2h27.5q-0.3,-4.9 -3.5,-7.7 -3.1,-2.8 -7.8,-2.8 -3.4,0 -6.3,1.6 -2.9,1.5 -4.6,4.7 -1.6,3.2 -1.6,8.1v2.9q0,4.1 1.5,7.2 1.6,3 4.4,4.7 2.8,1.6 6.5,1.6 3.7,0 6.1,-1.6 2.5,-1.6 3.7,-4.1h13.8q-1.4,4.7 -4.7,8.5 -3.3,3.8 -8.1,6 -4.8,2.2 -10.7,2.2zM308.10,130V60h16.1l21.4,43.7v0l21.2,-43.7h16.1v70h-13.5v-47 0l-18.5,37.2h-10.7l-18.6,-37.2v0 47zm84.84,0V79.6h13.5V130Zm6.8,-57.3q-3.6,0 -6,-2.1 -2.3,-2.2 -2.3,-5.5 0,-3.3 2.3,-5.4 2.4,-2.2 6,-2.2 3.7,0 6,2.2 2.4,2.1 2.4,5.4 0,3.3 -2.4,5.5 -2.3,2.1 -6,2.1zM416.30,130V79.6h11.9l1,8.2v0q2.3,-4.2 6.5,-6.8 4.3,-2.6 10.2,-2.6 6.3,0 10.6,2.6 4.3,2.6 6.5,7.6 2.3,5 2.3,12.3V130h-13.4v-27.8q0,-6 -2.6,-9.2 -2.5,-3.2 -7.8,-3.2 -3.4,0 -6.1,1.6 -2.6,1.6 -4.1,4.6 -1.5,2.9 -1.5,7.1V130Zm80.35,1.2q-6.9,0 -12.4,-3.4 -5.4,-3.4 -8.5,-9.4 -3.1,-6 -3.1,-13.5 0,-7.7 3.1,-13.6 3.2,-6 8.7,-9.4 5.6,-3.5 12.5,-3.5 5.4,0 9.5,2 4.1,2 6.6,5.7V58h13.5v72h-12l-1.5,-6.9v0q-1.5,2.1 -3.8,4 -2.2,1.9 -5.3,3 -3.1,1.1 -7.3,1.1zm3.2,-11.8q4,0 7,-1.8 3.1,-1.9 4.8,-5.2 1.7,-3.3 1.7,-7.6 0,-4.3 -1.7,-7.6 -1.7,-3.3 -4.8,-5.1 -3,-1.9 -7,-1.9 -3.8,0 -6.9,1.9 -3.1,1.8 -4.9,5.1 -1.7,3.3 -1.7,7.5 0,4.4 1.7,7.7 1.8,3.3 4.8,5.2 3.1,1.8 7,1.8zm56.75,11.8q-6.9,0 -12,-2.2 -5.1,-2.2 -8,-6.1 -2.9,-3.9 -3.3,-8.8h13.4q0.5,1.9 1.7,3.5 1.2,1.5 3.2,2.4 2,0.9 4.8,0.9 2.7,0 4.4,-0.7 1.7,-0.8 2.5,-2.1 0.9,-1.3 0.9,-2.7 0,-2.1 -1.2,-3.2 -1.2,-1.2 -3.5,-1.9 -2.3,-0.7 -5.6,-1.4 -3.6,-0.7 -7.1,-1.7 -3.4,-1.1 -6.1,-2.7 -2.7,-1.6 -4.3,-4.1 -1.6,-2.5 -1.6,-6.2 0,-4.5 2.4,-8 2.4,-3.6 7,-5.7 4.6,-2.1 11.1,-2.1 9.1,0 14.4,4.1 5.3,4.1 6.3,11.3h-12.7q-0.6,-2.3 -2.7,-3.6 -2,-1.4 -5.4,-1.4 -3.6,0 -5.5,1.3 -1.9,1.3 -1.9,3.4 0,1.4 1.2,2.5 1.3,1.1 3.6,1.9 2.3,0.7 5.6,1.4 5.8,1.2 10.2,2.8 4.4,1.5 6.9,4.4 2.5,2.8 2.5,8.2 0,4.8 -2.6,8.6 -2.6,3.7 -7.4,5.8 -4.7,2.1 -11.2,2.1z','#0a1632',.35]],
    last:[['m747.6,131.2q-9.8,0 -17.2,-4.5 -7.4,-4.6 -11.5,-12.7 -4.1,-8.1 -4.1,-18.9 0,-10.7 4.1,-18.9 4.2,-8.2 11.8,-12.8 7.7,-4.6 18.1,-4.6 11.8,0 19.7,5.7 7.9,5.6 10.1,15.7h-9.7q-1.4,-6.3 -6.6,-10 -5.2,-3.7 -13.5,-3.7 -7.7,0 -13.5,3.5 -5.7,3.4 -8.8,9.8 -3.1,6.4 -3.1,15.3 0,8.9 3.1,15.4 3.1,6.4 8.6,9.8 5.6,3.4 12.8,3.4 11.2,0 16.9,-6.6 5.7,-6.6 6.5,-17.9h-20.2v-6.6h28.8V130h-7.7l-0.7,-11.5v0q-2.5,4.1 -5.8,7 -3.2,2.8 -7.6,4.3 -4.4,1.4 -10.5,1.4zM788.79,130V79.6h7.6l0.6,9.6v0q1.7,-3.4 4.3,-5.8 2.7,-2.4 6.4,-3.7 3.8,-1.3 8.6,-1.3v8.8h-3.1q-3.2,0 -6.1,0.9 -2.9,0.8 -5.2,2.7 -2.2,1.9 -3.5,5.2 -1.2,3.2 -1.2,8v26zm53.60,1.2q-7,0 -12.6,-3.2 -5.6,-3.3 -8.8,-9.2 -3.2,-6 -3.2,-13.9 0,-8.1 3.2,-14 3.3,-6 8.9,-9.2 5.7,-3.3 12.7,-3.3 7.2,0 12.7,3.3 5.6,3.2 8.8,9.2 3.3,5.9 3.3,13.9 0,8 -3.3,14 -3.3,5.9 -8.9,9.2 -5.6,3.2 -12.8,3.2zm0.1,-7.2q4.3,0 8,-2.1 3.7,-2.2 6,-6.5 2.3,-4.3 2.3,-10.6 0,-6.4 -2.3,-10.6 -2.2,-4.3 -5.9,-6.4 -3.6,-2.2 -8,-2.2 -4.2,0 -8,2.2 -3.7,2.1 -6,6.4 -2.2,4.2 -2.2,10.6 0,6.3 2.2,10.6 2.3,4.3 5.9,6.5 3.7,2.1 8,2.1zm51.00,7.2q-5.8,0 -10.2,-2.3 -4.3,-2.3 -6.7,-7.1 -2.3,-4.8 -2.3,-12V79.6h8.4v29.3q0,7.5 3.3,11.3 3.3,3.8 9.3,3.8 4.2,0 7.6,-2 3.4,-2.1 5.3,-5.9 2,-3.9 2,-9.5v-27h8.4V130h-7.6l-0.5,-8.8v0q-2.3,4.7 -6.8,7.4 -4.5,2.6 -10.2,2.6zM928.50,152V79.6h7.6l0.7,8.2v0q1.6,-2.4 4.1,-4.5 2.5,-2.2 6,-3.5 3.5,-1.4 8,-1.4 7.4,0 12.8,3.5 5.5,3.5 8.5,9.5 3.1,5.9 3.1,13.5 0,7.6 -3.1,13.6 -3,5.9 -8.5,9.3 -5.5,3.4 -12.9,3.4 -6.1,0 -10.8,-2.5 -4.6,-2.5 -7.1,-7V152Zm25.4,-28.1q4.9,0 8.7,-2.4 3.8,-2.4 5.9,-6.6 2.2,-4.3 2.2,-10.1 0,-5.7 -2.2,-10 -2.1,-4.3 -5.9,-6.7 -3.8,-2.4 -8.7,-2.4 -5,0 -8.8,2.4 -3.8,2.4 -5.9,6.7 -2.1,4.3 -2.1,10 0,5.8 2.1,10.1 2.1,4.2 5.9,6.6 3.8,2.4 8.8,2.4zm52.19,7.3q-6.3,0 -11,-2.1 -4.6,-2.1 -7.4,-5.8 -2.7,-3.8 -3.3,-8.9h8.6q0.5,2.6 2.1,4.8 1.6,2.2 4.3,3.6 2.8,1.3 6.8,1.3 3.5,0 5.8,-1 2.3,-1.1 3.4,-2.9 1.2,-1.8 1.2,-3.9 0,-3.1 -1.5,-4.7 -1.4,-1.6 -4.2,-2.5 -2.8,-1 -6.8,-1.7 -3.3,-0.6 -6.5,-1.6 -3.2,-1 -5.7,-2.6 -2.5,-1.7 -4,-4.1 -1.4,-2.4 -1.4,-5.9 0,-4.3 2.2,-7.6 2.2,-3.4 6.3,-5.3 4.2,-1.9 9.7,-1.9 8.1,0 13.1,3.9 5,3.9 5.9,11.3h-8.3q-0.5,-3.8 -3.3,-5.9 -2.7,-2.2 -7.5,-2.2 -4.7,0 -7.2,1.9 -2.4,1.9 -2.4,5 0,2 1.3,3.6 1.4,1.5 4,2.6 2.7,1.1 6.6,1.8 5,0.9 9.1,2.4 4.1,1.5 6.6,4.5 2.6,2.9 2.6,8.3 0,4.7 -2.4,8.2 -2.3,3.5 -6.6,5.5 -4.3,1.9 -10.1,1.9z','#35467c',1.35]],
    pen:[['M593 118 Q722 103 895 114 Q901 115 897 122 Q754 113 594 127 Q587 125 593 118Z',[587,0,901,0,0,'#1987ee',1,'#00bde2']]],
  };
  // [piece, parent, x, y, width, height] in artwork units; pieces with a wipe sit inside a clipping box.
  const pieces=[
    ['silkA','pane',-50,-622,1010,660],['silkB','pane',-960,-38,1010,660],
    ['stem0','symbol',760,270,126,350],['pip0','symbol',790,224,66,66],
    ['stem1','symbol',918,180,126,405],['pip1','symbol',947,134,66,66],
    ['stem2','symbol',1075,50,126,500],['pip2','symbol',1102,-3,66,66],
    ['ringBack','symbol',612,372,178,99],['ringFront','symbol',612,250,718,320],
    ['first','type',-4,-4,580,90],['last','type',570,-4,336,110],
    ['pen','type',587,98,318,40],
  ];
  const layer=host.attachShadow({mode:'open'});
  host.setAttribute('role','status');
  host.setAttribute('aria-label','Loading Trade Minds Groups');
  Object.assign(host.style,{position:'fixed',top:'0',bottom:'0',right:'0',left:'0',display:'block',margin:'0',padding:'0',overflow:'hidden',isolation:'isolate',zIndex:'2147483646',touchAction:'none',contain:'strict'});
  const nodes={}, sheets={};
  const make=(id,parent)=>{const el=document.createElement('div');el.style.cssText='position:absolute;left:0;top:0;transform-origin:0 0';parent.appendChild(el);nodes[id]=el;return el};
  const canvas=(id,parent)=>{const el=document.createElement('canvas');el.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';parent.appendChild(el);sheets[id]=el};
  // Drawn by the processor, not the graphics card: a first visit would otherwise wait while the card prepares every gradient.
  const open2d=(el,width,height)=>{el.width=Math.max(1,Math.round(width));el.height=Math.max(1,Math.round(height));return el.getContext('2d',{willReadFrequently:true})};
  const ramp=(gradient,stops)=>{for(let i=0;i<stops.length;i+=2)gradient.addColorStop(stops[i],stops[i+1]);return gradient};
  function paintSky(){
    const c=open2d(sheets.cloud,480,270);c.scale(480/1600,270/900);
    c.fillStyle=ramp(c.createLinearGradient(0,0,0,900),SKY);c.fillRect(0,0,1600,900);
    for(const [x,y,rx,ry,opacity,...stops] of GLOW){
      c.save();c.translate(x,y);c.scale(rx,ry);c.globalAlpha=opacity;
      c.fillStyle=ramp(c.createRadialGradient(0,0,0,0,0,1),stops);c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.fill();c.restore();
    }
  }
  function paint(id,x,y,width,height,sx,sy){
    const sharp=Math.min(2,window.devicePixelRatio||1), c=open2d(sheets[id],width*sx*sharp,height*sy*sharp);
    c.scale(c.canvas.width/width,c.canvas.height/height);c.translate(-x,-y);
    if(id==='silkA')c.scale(1,-1);
    if(id==='silkB')c.scale(-1,1);
    if(id==='ringFront')c.clip(new Path2D('M612 470H788V250H1330V570H612Z'));
    if(id==='first')c.transform(.9995,0,0,1,-22.69,-57.5);
    if(id==='last')c.transform(1.0405,0,0,1,-166.85,-57.5);
    c.lineJoin='round';
    for(const [d,colour,line,opacity] of art[id]){
      const path=new Path2D(d);
      c.fillStyle=c.strokeStyle=typeof colour==='string'?colour:ramp(c.createLinearGradient(...colour.slice(0,4)),colour.slice(4));
      c.globalAlpha=opacity??1;c.lineWidth=line||0;
      if(line)c.stroke(path);
      if(opacity===undefined)c.fill(path);
    }
  }
  const pane=make('pane',layer);pane.style.width=pane.style.height='100%';
  canvas('cloud',pane);paintSky();
  make('symbol',layer);make('type',layer);
  for(const [id,parent,x,y,width,height] of pieces){
    const box=make(id,nodes[parent]), wiped=/^(ring|pen)/.test(id);
    if(wiped)box.style.overflow='hidden';
    const holder=wiped?make(id+'In',box):box;
    if(wiped)holder.style.width=holder.style.height='100%';
    canvas(id,holder);
  }

  let m,waiting,deadline,removal,goal=null,started=false,wanted=false,closing=false,done=false,ageAtClose=0,clock=null,running=[];
  function layout(){
    m=measure();
    const scale={pane:[m.aw/1000,m.ah/600],symbol:[m.mark,m.mark],type:[m.name,m.name]};
    for(const [id,parent,x,y,width,height] of pieces){
      const [sx,sy]=scale[parent];
      Object.assign(nodes[id].style,{left:x*sx+'px',top:y*sy+'px',width:width*sx+'px',height:height*sy+'px',transformOrigin:-x*sx+'px '+-y*sy+'px'});
      paint(id,x,y,width,height,sx,sy);
    }
  }
  function show(state){for(const id of Object.keys(state))if(nodes[id])Object.assign(nodes[id].style,state[id])}
  /** Samples the movement between two moments and lets the browser play it. Pieces that stay put get no animation. */
  function play(from,to,count,state,options,only){
    const steps=Array.from({length:count+1},(_,i)=>state(lerp(from,to,i/count)));
    for(const id of Object.keys(steps[0])){
      if(only&&!only.includes(id))continue;
      const keys=[];
      steps.forEach((step,i)=>{
        const now=JSON.stringify(step[id]);
        if(i&&i<count&&now===JSON.stringify(steps[i-1][id])&&now===JSON.stringify(steps[i+1][id]))return;
        keys.push({...step[id],offset:i/count});
      });
      if(keys.length===2&&JSON.stringify({...keys[0],offset:0})===JSON.stringify({...keys[1],offset:0})){Object.assign(nodes[id].style,steps[0][id]);continue}
      const animation=nodes[id].animate(keys,{fill:'both',...options});
      running.push(animation);clock??=animation;
    }
  }
  function stop(){running.forEach(animation=>animation.cancel());running=[];clock=null}
  function open(age=0){
    stop();
    const at=t=>frame(m,t);
    show(at(age));
    play(0,INTRO,54,at,{duration:INTRO});
    const again={delay:INTRO,iterations:Infinity,fill:'none'};
    play(INTRO,INTRO+BEAT,82,at,{...again,duration:BEAT},['pip0','pip1','pip2']);
    play(INTRO,INTRO+DRIFT,50,at,{...again,duration:DRIFT},['silkA','silkB']);
    if(age)running.forEach(animation=>{animation.currentTime=age});
    if(!started)running.forEach(animation=>animation.pause());
  }
  function start(){
    if(started||done)return;
    started=true;running.forEach(animation=>animation.play());
    if(wanted)requestEnd();
  }
  // The browser is busiest while it draws the page for the first time. Hold the opening picture until it reports
  // that the page's own content is on screen, so that work cannot interrupt the movement.
  function startWhenDrawn(){
    const signal='largest-contentful-paint';
    if(!window.PerformanceObserver?.supportedEntryTypes?.includes(signal)){start();return}
    setTimeout(start,HOLD);
    const watcher=new PerformanceObserver(()=>{watcher.disconnect();start()});
    watcher.observe({type:signal,buffered:true});
  }
  function leave(elapsed=0){
    stop();
    const duration=goal?FLIGHT:FADE;
    // If the page was ready before the logo finished drawing, finish it during the first half of the flight.
    const at=p=>frame(m,ageAtClose+p*duration+Math.max(0,1240-ageAtClose)*Math.min(p/.5,1),p,goal);
    play(0,1,Math.round(duration/18),at,{duration});
    if(elapsed)running.forEach(animation=>{animation.currentTime=elapsed});
    return duration;
  }
  function findBrand(){
    const candidate=document.querySelector('[data-tmg-brand]');
    if(!candidate)return null;
    const r=candidate.getBoundingClientRect();
    if(r.width<92 || r.height<10 || r.left<0 || r.right>m.w+1 || r.top<0 ||
       r.bottom>m.h || r.width/r.height<3 || r.width/r.height>13 ||
       getComputedStyle(candidate).visibility==='hidden')return null;
    return {x:r.left,y:r.top,w:r.width,h:r.height};
  }
  const age=()=>Number(clock?.currentTime)||0;
  function refreshSize(){
    if(done)return;
    const now=age();
    layout();
    if(preference.matches){started=true;stop();show(frame(m,0,-1,null,true))}
    else if(closing){goal=goal&&findBrand();leave(now)}
    else open(now);
  }
  function destroy(){
    if(done)return;
    done=true;
    clearTimeout(waiting);clearTimeout(deadline);clearTimeout(removal);
    window.removeEventListener('load',requestEnd);
    window.removeEventListener('tmg:ready',requestEnd);
    window.removeEventListener('pagehide',destroy);
    window.removeEventListener('resize',refreshSize);
    preference.removeEventListener('change',motionChange);
    stop();
    host.removeAttribute('style');
    host.setAttribute('aria-hidden','true');
    host.removeAttribute('role');
    host.removeAttribute('aria-label');
    layer.replaceChildren();
  }
  function motionChange(){if(closing)destroy();else refreshSize()}
  function beginExit(){
    if(done||closing)return;
    if(document.hidden||preference.matches||!host.animate){destroy();return}
    ageAtClose=age();closing=true;
    goal=findBrand();
    const duration=leave();
    host.style.pointerEvents='none';
    host.setAttribute('aria-hidden','true');
    const last=running[0];
    if(last)last.finished.then(destroy,()=>{});
    removal=setTimeout(destroy,duration+400);
  }
  function requestEnd(){
    wanted=true;
    if(done||closing||waiting||!started)return;
    const remaining=minimum-age();
    if(remaining>0&&!preference.matches)waiting=setTimeout(beginExit,remaining);
    else beginExit();
  }
  host.dataset.active='true';
  try{
    layout();
    if(preference.matches||!host.animate){started=true;show(frame(m,0,-1,null,true))}
    else{open();startWhenDrawn()}
    window.addEventListener('resize',refreshSize);
    window.addEventListener('tmg:ready',requestEnd,{once:true});
    window.addEventListener('pagehide',destroy,{once:true});
    preference.addEventListener('change',motionChange);
    deadline=setTimeout(destroy,limit);
    if(config.ready!=='manual'){
      if(document.readyState==='complete')requestEnd();
      else window.addEventListener('load',requestEnd,{once:true});
    }
  }catch(e){destroy();throw e}
})();
