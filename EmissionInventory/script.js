/* Emission Inventories story. Data paths mirror the notebook; edit if your repo differs. */
const DATA={pts:'data/naei23_co_2023/point_sources_layer/point_sources_CO_2023',
 tif:'data/naei23_co_2023/GeoTIFF_layers/totalco23_2023.tif',regions:'data/uk_regions.geojson'};
const $=id=>document.getElementById(id),fmt=n=>Math.round(n).toLocaleString('en-IN');
const NS='http://www.w3.org/2000/svg';
function el(p,t,a,txt){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt)e.textContent=txt;p.appendChild(e);return e}

/* ---- tabs ---- */
const panels=[...document.querySelectorAll('.panel')];
panels.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.dataset.title;b.onclick=()=>show(i);$('tabs').appendChild(b)});
function show(i){panels.forEach((p,j)=>p.classList.toggle('on',i===j));[...$('tabs').children].forEach((b,j)=>b.classList.toggle('on',i===j));
 scrollTo({top:0});if(i===3)map1&&map1.fit();if(i===4)map2&&map2.fit()}

/* ---- 1. bathtub ---- */
const tub=$('tub');
el(tub,'rect',{x:150,y:60,width:220,height:170,rx:14,fill:'#fff',stroke:'#164D12','stroke-width':4});
const water=el(tub,'rect',{x:154,y:226,width:212,height:0,fill:'#2f6db5',opacity:.75});
el(tub,'rect',{x:236,y:8,width:48,height:20,fill:'#8a8a8a'});el(tub,'text',{x:120,y:24,fill:'#e8742a','font-size':14,'font-weight':700},'TAP');
const stream=el(tub,'rect',{x:252,y:28,width:16,height:60,fill:'#e8742a',opacity:.8});
const pipe=el(tub,'rect',{x:366,y:200,width:140,height:20,fill:'#cfd8dc',stroke:'#5d6b5a','stroke-width':2});
el(tub,'text',{x:372,y:186,'font-size':13,'font-weight':700,fill:'#5d6b5a'},'DRAIN');
el(tub,'text',{x:372,y:82,'font-size':22},'🌧️');el(tub,'text',{x:405,y:82,'font-size':13,fill:'#2f6db5'},'rain washes it out');
el(tub,'text',{x:372,y:130,'font-size':22},'💨');el(tub,'text',{x:405,y:130,'font-size':13,fill:'#2f6db5'},'wind blows it away');
el(tub,'path',{d:'M385 92 L385 190 M392 140 L392 190','stroke':'#2f6db5','stroke-dasharray':'3 4',fill:'none','stroke-width':1.5});
const out=[...Array(7)].map(()=>el(tub,'circle',{r:4,fill:'#2f6db5',cy:210,cx:370}));
const dots=[...Array(14)].map(()=>el(tub,'circle',{r:4,fill:'#e8742a',cx:260,cy:30}));
let L=0,tT=0;
function bath(t){const dt=Math.min(.05,(t-tT)/1000||0);tT=t;const tap=+$('tap').value,dr=+$('drn').value;
 L+=(tap-dr*L*.5)*dt*.5;L=Math.max(0,Math.min(L,10));
 const h=L/10*160;water.setAttribute('y',226-h);water.setAttribute('height',h);
 stream.setAttribute('width',2+tap*2.2);stream.setAttribute('x',260-(2+tap*2.2)/2);
 dots.forEach((d,i)=>{const ph=((t/700+i/14)%1);d.setAttribute('cy',30+ph*(226-h-30));d.setAttribute('cx',260+Math.sin(i*5+ph*6)*(2+tap));d.setAttribute('opacity',tap>0?1:0)});
 const ph=6+dr*4;pipe.setAttribute('height',ph);pipe.setAttribute('y',210-ph/2);
 out.forEach((d,i)=>{const p=((t/(1100/dr)+i/7)%1);d.setAttribute('cx',372+p*128);d.setAttribute('cy',210);d.setAttribute('r',Math.max(1.5,ph/2-2));d.setAttribute('opacity',Math.min(1,L/3))});
 $('v-tap').textContent=tap;$('v-drn').textContent=dr;$('conc').textContent=Math.round(L*12);requestAnimationFrame(bath)}
requestAnimationFrame(bath);

/* ---- 2. equation ---- */
const road=$('road');el(road,'rect',{x:0,y:105,width:520,height:44,fill:'#4a4f48'});
for(let i=0;i<13;i++)el(road,'rect',{x:i*42,y:126,width:22,height:3,fill:'#fff'});
const cars=[...Array(24)].map((_,i)=>{const g=el(road,'g',{});el(g,'rect',{x:0,y:0,width:26,height:12,rx:4,fill:['#164D12','#2f6db5','#c0392b','#f1c40f'][i%4]});
 g._p=[...Array(10)].map(()=>el(g,'circle',{cx:-4,cy:6,r:3,fill:'#6b6b6b',opacity:0}));g._o=Math.random()*520;g._l=i%2;return g});
function drive(t){const n=+$('nveh').value,sp=+$('spd').value,k=Math.max(1,Math.round(n/2500));
 cars.forEach((g,i)=>{g.style.display=i<k?'':'none';const x=(g._o+t*sp*.012*(1+g._l*.15))%560-30;g.setAttribute('transform',`translate(${x},${g._l?110:132})`);
  g._p.forEach((c,j)=>{const p=((t/(1400/Math.max(.5,sp/20))+j/10+i*.13)%1),e=+$('ef').value;c.setAttribute('cx',-4-p*70+Math.sin(j*2+p*5)*6);c.setAttribute('cy',6-p*(g._l?52:78));c.setAttribute('r',3+p*(5+e*2.2));c.setAttribute('opacity',(1-p)*Math.min(.8,.25+e/6))})});requestAnimationFrame(drive)}
requestAnimationFrame(drive);
['nveh','spd','ef'].forEach(i=>$(i).oninput=eq);
function eq(){const n=+$('nveh').value,sp=+$('spd').value,ef=+$('ef').value,a=n*sp;
 $('v-n').textContent=fmt(n);$('v-sp').textContent=sp+' km/h';$('v-ef').textContent=ef+' g/km';
 $('e-act').textContent=fmt(a)+' km/h';$('e-ef').textContent=ef+' g/km';$('e-out').textContent=fmt(a*ef/1000)+' kg CO/h'}eq();

/* ---- 3. toy inventory ---- */
const SRC=[['🚗 Vehicles','km/h',400000,2.7,600000,'g/km'],['🔥 Open waste burning','kg waste/h',4000,40,10000,'g/kg'],
['🍳 Biomass cooking','kg fuel/h',6000,60,15000,'g/kg'],['⚡ Diesel generators','litres/h',5000,10,15000,'g/L'],['🏭 Industry & power','kg coal/h',30000,20,80000,'g/kg']];
SRC.forEach((s,i)=>{const d=document.createElement('div');d.className='row-i';
 d.innerHTML=`<div>${s[0]}<small>${s[1]} × ${s[3]} ${s[5]}</small></div><div><div class="bar"><i id="b${i}"></i></div><input type="range" min="0" max="${s[4]}" step="${s[4]/100}" value="${s[2]}" id="s${i}"></div><b id="r${i}"></b>`;
 $('inv').appendChild(d);$('s'+i).oninput=inv});
function inv(){const v=SRC.map((s,i)=>+$('s'+i).value*s[3]/1000),T=v.reduce((a,b)=>a+b,0)||1,mx=Math.max(...v)||1;
 v.forEach((x,i)=>{$('b'+i).style.width=x/mx*100+'%';$('r'+i).textContent=Math.round(x/T*100)+'%'});$('inv-tot').textContent=fmt(T)}inv();

/* ---- maps ---- */
proj4.defs('EPSG:27700','+proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 +x_0=400000 +y_0=-100000 +ellps=airy +towgs84=446.448,-125.157,542.06,0.15,0.247,0.842,-20.489 +units=m +no_defs');
const D={pts:null,ras:null,reg:null,errors:[]};
const ramp=['#ffffcc','#ffeda0','#fed976','#feb24c','#fd8d3c','#fc4e2a','#e31a1c','#bd0026','#800026'];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function color(f){const x=Math.max(0,Math.min(1,f))*(ramp.length-1),i=Math.min(ramp.length-2,Math.floor(x)),a=rgb(ramp[i]),b=rgb(ramp[i+1]);return a.map((c,k)=>Math.round(c+(b[k]-c)*(x-i)))}
const CITIES={London:[530000,180000,25000],Birmingham:[407000,287000,25000],Manchester:[384000,398000,25000],Glasgow:[259000,665000,25000],Edinburgh:[325000,673000,20000],Cardiff:[318000,176000,20000],'Whole UK':[350000,600000,700000]};
class UKMap{constructor(cv,tip,o){this.c=cv;this.tip=tip;this.o=o;this.s=.4;this.cx=350000;this.cy=600000;this.t0=performance.now();this.bind();new ResizeObserver(()=>this.fit()).observe(cv.parentNode);requestAnimationFrame(()=>this.loop())}
 fit(h){const r=this.c.parentNode.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;this.c.width=r.width*d;this.c.height=r.height*d;this.W=r.width;this.H=r.height;this.d=d;if(!this.set)this.view(...CITIES['Whole UK'])}
 view(x,y,span){this.set=1;this.cx=x;this.cy=y;this.s=Math.min(this.W,this.H)/span}
 px(x,y){return[this.W/2+(x-this.cx)*this.s,this.H/2-(y-this.cy)*this.s]}
 wx(px,py){return[this.cx+(px-this.W/2)/this.s,this.cy-(py-this.H/2)/this.s]}
 bind(){const c=this.c;let drag=null;
  c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=()=>drag=null;
  c.onpointermove=e=>{const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
   if(drag){this.cx-=(e.clientX-drag[0])/this.s;this.cy+=(e.clientY-drag[1])/this.s;drag=[e.clientX,e.clientY]}else this.hover(px,py)};
  c.onwheel=e=>{e.preventDefault();const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,[x,y]=this.wx(px,py),f=e.deltaY<0?1.2:1/1.2;
   this.s=Math.max(.0002,Math.min(.1,this.s*f));this.cx=x-(px-this.W/2)/this.s;this.cy=y+(py-this.H/2)/this.s};
  c.onpointerleave=()=>this.tip.style.display='none'}
 hover(px,py){const t=this.tip;let h=null;const[x,y]=this.wx(px,py);
  if(this.o.points&&D.pts&&(this.o.showPts?this.o.showPts():true)){let best=1e9;for(const p of D.pts){if(this.o.sector&&this.o.sector()&&p.Sector!==this.o.sector())continue;
   const[qx,qy]=this.px(p.E,p.N),dd=(qx-px)**2+(qy-py)**2,r=this.rad(p);if(dd<Math.max(r*r,36)&&dd<best){best=dd;h=`<b>${p.Site}</b><br>${p.Operator}<br>${p.Sector}<br>${p.Em.toFixed(1)} tonnes CO`}}}
  if(!h&&this.o.raster&&D.ras){const R=D.ras,ix=Math.floor((x-R.x0)/R.rx),iy=Math.floor((R.y0-y)/R.ry);
   if(ix>=0&&iy>=0&&ix<R.w&&iy<R.h){const v=R.v[iy*R.w+ix];h=isFinite(v)?`1 km cell<br><b>${v.toFixed(2)} tonnes CO</b> in 2023`:null}}
  if(h){t.innerHTML=h;t.style.display='block';t.style.left=Math.min(px+14,this.W-200)+'px';t.style.top=py+14+'px'}else t.style.display='none'}
 rad(p){if(!this.s0)this.s0=this.s;const z=Math.min(2.2,Math.pow(this.s/this.s0,.35));return Math.max(1.6,Math.min(1,Math.sqrt(p.Em/(D.ref||1)))*13*z)}
 loop(){requestAnimationFrame(()=>this.loop());if(!this.W)return;const g=this.c.getContext('2d'),d=this.d;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,this.W,this.H);
  if(this.o.raster&&D.ras){const R=D.ras,[ax,ay]=this.px(R.x0,R.y0);g.imageSmoothingEnabled=false;g.drawImage(R.cv,ax,ay,R.w*R.rx*this.s,R.h*R.ry*this.s)}
  if(D.reg){g.strokeStyle='#333';g.lineWidth=.7;g.fillStyle=this.o.raster?'rgba(0,0,0,0)':'#fff';g.beginPath();
   for(const ring of D.reg){ring.forEach((q,i)=>{const[a,b]=this.px(q[0],q[1]);i?g.lineTo(a,b):g.moveTo(a,b)});g.closePath()}
   if(!this.o.raster)g.fill('evenodd');g.stroke()}
  if(this.o.points&&D.pts&&(this.o.showPts?this.o.showPts():true)){const k=Math.min(1,(performance.now()-D.t)/1400),sel=this.o.sector&&this.o.sector();
   for(const p of D.pts){const on=!sel||p.Sector===sel,[a,b]=this.px(p.E,p.N);if(a<-20||b<-20||a>this.W+20||b>this.H+20)continue;
    g.globalAlpha=on?.6:.06;g.fillStyle=on&&sel?'#b5300c':'#e31a1c';g.strokeStyle='#fff';g.lineWidth=.5;g.beginPath();g.arc(a,b,this.rad(p)*(1-(1-k)**3),0,7);g.fill();if(on)g.stroke()}g.globalAlpha=1}
  if(!D.pts&&!D.ras&&!D.reg){g.fillStyle='#5d6b5a';g.font='14px Inter';g.fillText('Loading data…',20,30)}}}
const map1=new UKMap($('map1'),$('tip1'),{points:true,sector:()=>sel});
const map2=new UKMap($('map2'),$('tip2'),{raster:true,points:true,showPts:()=>$('showpts').checked});
let sel=null;
Object.keys(CITIES).forEach(n=>{const b=document.createElement('button');b.className='btn';b.textContent=n;b.onclick=()=>map2.view(...CITIES[n]);$('cities').appendChild(b)});
document.querySelectorAll('.mapwrap').forEach(w=>{const z=document.createElement('div');z.style.cssText='position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:4px';
 [['+',1.5],['−',1/1.5]].forEach(([t,f])=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=()=>{const m=w.querySelector('canvas').id==='map1'?map1:map2;m.s=Math.max(.0002,Math.min(.1,m.s*f))};z.appendChild(b)});w.appendChild(z)});

/* ---- load data ---- */
const rings=gj=>{const out=[],pj=c=>Math.abs(c[0])>180?c:proj4('EPSG:4326','EPSG:27700',[c[0],c[1]]);
 for(const f of (gj.features||[gj])){const g=f.geometry||f;(g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]).forEach(p=>p.forEach(r=>out.push(r.map(pj))))}return out};
async function load(){
 try{const sf=await shapefile.read(DATA.pts+'.shp',DATA.pts+'.dbf');D.pts=sf.features.map(f=>{const p=f.properties;return{E:+p.Easting,N:+p.Northing,Em:+p.Emission,Site:p.Site,Operator:p.Operator,Sector:p.Sector}}).filter(p=>isFinite(p.E)&&p.Em>0).sort((a,b)=>b.Em-a.Em);D.ref=D.pts.length?D.pts[Math.floor(D.pts.length*.01)].Em:1}catch(e){D.errors.push('point sources ('+DATA.pts+'.shp/.dbf)');console.error(e)}
 try{D.reg=rings(await (await fetch(DATA.regions)).json())}catch(e){D.errors.push('regions ('+DATA.regions+')');console.error(e)}
 try{const tif=await GeoTIFF.fromArrayBuffer(await (await fetch(DATA.tif)).arrayBuffer()),im=await tif.getImage(),[w,h]=[im.getWidth(),im.getHeight()],[x0,y0]=im.getOrigin(),[rx,ry]=im.getResolution(),nd=im.getGDALNoData(),v=(await im.readRasters())[0];
  const ok=[];for(let i=0;i<v.length;i++){if(v[i]===nd||!isFinite(v[i]))v[i]=NaN;else ok.push(v[i])}ok.sort((a,b)=>a-b);
  const lo=ok[Math.floor(ok.length*.02)],hi=ok[Math.floor(ok.length*.98)]||1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d'),id=g.createImageData(w,h);
  for(let i=0;i<v.length;i++){if(isNaN(v[i]))continue;const c=color((v[i]-lo)/(hi-lo||1));id.data.set([...c,255],i*4)}g.putImageData(id,0,0);
  D.ras={v,w,h,x0,y0,rx:Math.abs(rx),ry:Math.abs(ry),cv,sum:ok.reduce((a,b)=>a+b,0),hi}}catch(e){D.errors.push('gridded GeoTIFF ('+DATA.tif+')');console.error(e)}
 D.t=performance.now();stats()}
function stats(){const msg='Could not load: '+D.errors.join('; ')+'. Check the DATA paths at the top of script.js.';
 if(D.pts){const T=D.pts.reduce((a,p)=>a+p.Em,0),by={};D.pts.forEach(p=>by[p.Sector]=(by[p.Sector]||0)+p.Em);
  const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,8),mx=top[0][1],big=D.pts.reduce((a,p)=>p.Em>a.Em?p:a);
  $('stat1').innerHTML=`<b>${fmt(D.pts.length)}</b> point sources released <b>${fmt(T)} tonnes</b> of CO in 2023. The biggest: <b>${big.Site}</b> (${fmt(big.Em)} t).`;
  $('sectors').innerHTML=top.map(([s,v])=>`<div class="sb" data-s="${s}"><span>${s}</span><i style="width:${v/mx*100}%"></i><span>${fmt(v)} t</span></div>`).join('');
  document.querySelectorAll('.sb').forEach(b=>b.onclick=()=>{sel=sel===b.dataset.s?null:b.dataset.s;document.querySelectorAll('.sb').forEach(x=>x.classList.toggle('on',x.dataset.s===sel))})}
 if(D.ras){const P=D.pts?D.pts.reduce((a,p)=>a+p.Em,0):0;$('stat2').innerHTML=`The whole grid adds up to <b>${fmt(D.ras.sum)} tonnes</b> of CO (${(D.ras.sum/1e6).toFixed(2)} million). ${P?`The named point sources add up to <b>${fmt(P)} tonnes</b>, about <b>${Math.round(P/D.ras.sum*100)}%</b> of it. `:''}The gap is not an error: the point-source list only holds individual large sites. The grid also includes sources too many or too spread out to list one by one, such as millions of vehicles, homes and farms.`}
 if(D.errors.length)['stat1','stat2'].forEach(i=>$(i).textContent=msg)}
load();

/* ---- 6. recipe ---- */
[['List the sources','Vehicles, industries, waste burning, homes, farms, ships… leave none out.'],['Find the activity data','Fuel sold, kilometres driven, waste produced, power generated.'],
['Choose emission factors','From lab experiments and field studies, per pollutant and per activity.'],['Multiply','Emissions = Activity × Emission Factor, for every source and pollutant.'],
['Put it on the map','Spread emissions onto 1 km grid cells using specialised models.'],['Check and share','Compare with measurements, then publish, as the UK NAEI does.']]
.forEach((s,i)=>{const d=document.createElement('div');d.className='st';d.style.animationDelay=i*.25+'s';d.innerHTML=`<span>${i+1}</span><p><b>${s[0]}</b><br>${s[1]}</p>`;$('steps').appendChild(d)});
show(0);