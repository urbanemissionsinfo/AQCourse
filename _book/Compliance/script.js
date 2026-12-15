const BASE={"PM2.5":[47.6,43.1,41.0,42.0,44.4,44.3,47.2,48.9,48.7,50.5,43.0,44.0,44.3,44.4,36.1,42.3,48.0,51.4,49.1,43.1,42.7,43.3,42.2,37.9,32.3,35.2,42.5,43.3,40.9,44.9,39.2,35.4,33.8,30.0,34.9,37.6,35.2,44.4,43.8,45.1,45.0,45.4,43.0,42.8,42.0,41.3,40.5,38.5,39.5,40.6,46.7,39.6,40.1,59.5,51.6,35.0,39.1,40.1,42.9,38.2,29.9,36.6,43.0,44.3,35.1,40.4,46.6,42.0,34.4,40.6,40.0,40.5,38.1,36.7,31.7,33.3,38.9,30.3,29.8,31.7,31.8,35.8,35.9,40.1,41.1,42.9,47.5,47.2,45.0,38.8,39.4,33.4,33.5,29.3,35.9,34.1,36.9,29.1,29.8,29.9,33.2,41.4,81.2,47.0,33.0,34.9,31.3,35.3,35.1,37.6,33.0,37.3,40.9,36.4,34.9,39.0,30.7,31.2,27.9,30.9,28.4,29.6,24.9,32.0,30.8,28.7,26.7,29.0,30.7,30.3,32.5,33.7,34.2,29.4,26.6,29.9,32.0,33.8,31.0,31.3,26.3,23.5,24.1,21.7,22.2,23.5,24.2,26.8,31.6,32.0,31.8,27.8,23.8,29.8,28.7,26.8,30.8,34.1,30.8,27.5,31.3,31.7,34.2,37.1,22.7,60.9,39.0,25.4,23.1,22.3,21.7,24.6,25.3,26.8,25.5,27.1,28.6,25.7,27.1,31.2,28.3,25.0,25.3,23.9,22.4,22.9,23.8,28.0,28.3,30.0,33.2,32.9,29.6,25.5,25.2,23.8,26.8,31.2,27.8,31.0,31.3,28.0,24.1,22.3,23.9,25.6,22.0,23.4,25.0,23.7,25.0,27.2,27.6,32.0,32.7,29.7,38.5,35.7,37.7,26.9,27.3,23.1,26.2,23.9,27.7,22.8,24.7,28.2,27.6,24.6,23.2,25.6,29.8,32.1,29.3,30.3,30.5,28.9,24.3,27.5,28.3,37.4,32.4,28.7,26.7,33.2,33.6,30.5,29.7,31.7,33.8,37.5,31.4,32.3,34.7,32.5,32.3,28.8,29.2,34.7,33.5,33.0,33.0,32.3,32.2,28.8,36.5,35.0,31.1,25.5,25.8,31.3,28.0,28.4,25.6,28.2,29.7,31.3,30.6,33.1,40.8,44.3,47.8,46.2,49.8,49.4,31.5,29.9,38.3,46.0,49.4,49.5,47.1,33.8,25.0,22.5,23.5,25.8,27.9,29.9,25.4,25.0,26.5,26.9,28.3,24.3,28.7,32.2,35.1,38.4,40.1,38.7,48.4,47.5,45.3,47.7,42.4,45.7,48.9,46.8,50.4,53.2,53.9,46.7,40.6,40.1,39.0,39.2,45.0,53.0,57.1,52.8,48.5,43.7,43.1,47.4,47.0,48.4,43.5,48.4,43.6,48.0,43.6,38.3,34.3,40.5,44.6,46.0,48.1,47.6,50.4,39.9,41.2,41.1,47.6,46.4,47.8,46.8,46.2,45.3,50.2,45.5,44.0,45.5,46.1],"PM10":[103.5,104.1,103.5,107.6,100.3,100.0,108.7,108.0,113.8,110.1,99.3,95.9,99.2,92.7,78.6,92.7,110.7,114.4,108.3,102.7,106.9,107.0,96.7,97.3,87.9,93.2,98.8,100.1,96.2,96.5,93.0,91.2,83.5,82.0,98.9,94.8,90.8,103.9,106.8,108.8,105.0,106.8,104.8,109.6,109.2,108.6,107.2,97.5,94.8,97.4,107.0,98.2,102.1,105.4,95.9,92.2,92.3,97.5,103.1,97.7,88.7,97.8,109.9,114.9,95.9,101.1,105.7,97.8,89.0,98.5,104.7,99.4,90.2,91.4,85.1,94.3,93.0,78.7,70.2,79.2,69.6,79.2,85.7,93.0,93.7,98.8,105.1,103.8,102.0,91.8,92.8,81.6,77.0,71.0,85.1,73.6,87.6,78.7,79.1,79.7,84.7,96.9,93.3,74.0,77.7,79.4,74.6,82.3,80.6,84.2,82.8,90.3,100.3,89.2,80.4,73.5,76.0,73.7,74.3,81.1,71.9,76.6,71.6,80.4,74.0,72.2,69.9,72.5,75.3,75.4,75.7,78.4,78.4,70.8,64.5,71.8,80.3,73.9,77.4,71.3,66.1,60.9,61.0,58.9,59.5,60.7,56.5,66.7,73.5,85.6,84.8,73.9,67.5,75.9,75.5,72.4,85.2,84.8,79.1,73.4,80.1,82.3,78.8,80.4,60.8,54.1,61.8,69.0,69.1,65.9,62.3,65.5,65.1,70.7,65.0,68.9,69.0,72.9,68.1,71.7,65.3,62.3,60.8,58.6,61.4,60.4,66.5,73.5,71.2,76.9,79.9,77.8,74.1,68.6,69.5,61.5,70.3,72.1,68.5,71.8,74.6,68.4,59.7,52.8,58.0,58.2,54.7,56.2,64.1,64.8,65.3,69.7,74.2,79.1,78.5,73.8,84.9,79.6,83.8,67.4,66.7,56.8,65.6,61.3,65.6,56.5,54.0,62.8,62.1,58.3,56.3,61.2,68.3,68.6,66.8,65.4,68.5,63.9,59.7,60.9,63.7,63.2,67.1,66.0,63.3,77.2,77.7,71.5,71.6,75.5,81.3,80.4,77.3,70.3,70.2,66.4,73.0,61.4,70.4,76.2,76.8,73.4,74.0,71.0,69.3,70.9,84.0,75.2,70.4,59.0,61.8,68.7,63.5,63.7,59.2,61.8,66.5,68.7,72.6,69.1,84.6,93.9,107.1,107.5,104.5,98.8,73.9,71.2,86.7,103.6,110.6,105.7,103.7,89.5,70.4,62.0,62.9,72.3,65.4,76.4,60.6,58.9,61.6,62.7,69.5,60.9,74.4,71.9,81.0,91.9,93.2,91.5,102.9,93.8,89.4,98.4,93.7,102.4,110.3,106.2,115.1,113.1,108.8,97.1,82.8,81.9,82.3,83.1,93.4,104.9,109.4,110.6,101.8,96.2,95.4,101.9,99.5,104.5,92.2,98.7,92.4,99.2,98.6,88.1,79.0,90.6,94.2,93.2,100.7,102.8,110.4,95.5,95.2,89.6,101.4,112.1,115.7,100.3,92.8,96.1,102.4,100.5,96.7,103.8,98.9],"NO2":[22.2,23.8,29.1,25.6,21.6,20.2,22.0,26.2,23.1,21.9,20.7,20.4,20.5,21.7,21.5,20.5,22.2,22.1,23.1,28.4,27.1,23.7,19.4,20.7,23.9,22.7,23.7,22.4,20.8,20.8,22.2,21.6,21.9,20.5,22.1,21.9,20.8,22.2,23.2,23.9,20.7,20.6,21.9,24.9,25.6,27.7,26.1,22.7,22.1,22.0,20.4,20.8,21.7,21.8,21.6,21.1,22.5,24.1,23.4,21.8,22.1,24.9,28.7,28.1,25.4,29.3,27.2,22.3,19.3,21.4,24.5,24.3,23.1,22.7,23.5,24.8,24.9,21.5,19.4,19.9,21.4,21.3,20.7,27.4,38.3,25.8,26.5,25.3,25.1,22.1,21.4,19.5,19.1,18.7,21.3,22.1,22.1,21.4,15.6,17.3,17.8,23.0,21.1,17.8,19.2,17.7,17.5,17.6,17.4,16.3,16.8,17.5,18.8,18.9,19.8,20.3,19.3,17.3,18.0,18.6,17.7,18.4,18.6,20.5,18.3,18.9,19.7,20.6,21.1,20.0,22.8,19.6,18.7,20.1,20.0,20.9,20.3,16.6,16.3,16.5,16.2,13.8,14.6,14.7,15.0,16.5,15.5,16.2,16.2,15.6,15.2,15.2,14.1,15.3,16.1,16.8,17.0,16.8,15.9,16.3,17.4,16.3,17.4,16.7,15.9,15.0,15.0,14.5,15.2,14.2,15.1,15.3,14.9,15.3,14.7,14.4,16.3,16.6,16.3,15.1,14.5,14.7,15.4,16.1,15.7,15.6,15.6,14.7,16.2,15.7,15.4,16.9,16.4,16.0,15.5,16.0,16.1,16.4,15.5,15.5,14.9,16.7,16.6,13.7,13.6,14.3,15.1,14.5,15.2,14.4,14.4,16.0,16.5,15.1,15.6,16.4,18.9,16.5,16.9,16.6,16.1,14.8,14.8,14.8,15.0,15.1,16.1,14.8,15.1,14.9,13.5,15.1,15.4,15.1,13.7,14.6,15.7,15.2,14.4,15.6,15.1,15.1,15.0,14.0,16.0,14.9,15.1,14.7,15.5,14.2,15.2,14.7,14.8,14.6,14.3,14.8,12.6,15.2,15.7,12.8,11.7,13.3,14.6,15.8,14.8,15.2,16.5,19.5,17.2,17.9,20.0,15.0,17.6,17.0,16.0,17.9,15.1,15.2,16.8,15.0,15.9,15.8,15.9,16.6,16.9,15.7,15.0,13.7,15.5,15.9,16.4,16.7,18.4,17.0,15.5,16.0,15.1,15.1,16.6,15.3,17.4,15.1,14.6,17.0,17.4,16.1,15.8,16.1,15.6,16.1,16.5,16.4,17.6,18.1,17.0,17.5,20.8,14.4,13.6,14.6,14.5,18.1,18.8,16.2,15.2,15.2,15.1,14.6,15.7,16.7,16.3,16.0,18.7,22.0,17.8,17.9,16.9,20.3,20.7,20.5,17.6,17.7,19.5,17.4,16.9,17.6,16.6,15.9,15.4,16.2,17.0,16.3,15.3,16.3,15.7,16.2,15.5,15.7,15.3,13.6,14.7,14.7,14.0,16.0,15.6],"SO2":[11.1,14.0,14.4,12.8,10.0,9.7,9.3,12.8,11.3,9.5,9.9,8.7,8.3,8.9,9.0,8.8,9.8,9.1,10.7,14.7,11.3,12.0,10.5,9.1,10.9,9.8,12.4,11.8,13.4,11.0,11.7,10.5,11.0,9.5,9.4,11.3,10.4,10.5,11.5,11.8,10.3,10.3,10.6,11.0,12.1,15.0,12.0,13.2,12.6,11.3,11.0,11.5,13.4,12.5,10.8,11.8,12.1,13.5,12.5,11.8,11.7,10.3,12.1,12.0,11.8,13.6,11.5,9.7,9.0,9.5,10.1,9.1,9.3,9.4,9.5,9.8,10.4,9.6,7.9,8.7,9.3,7.9,7.8,10.2,10.7,13.1,14.4,13.6,8.5,11.5,10.1,12.6,9.8,9.1,10.2,9.9,14.4,8.9,11.7,14.0,8.1,11.7,14.6,11.1,11.8,8.7,12.4,9.8,8.1,9.6,9.6,9.1,7.9,11.1,10.6,15.5,7.9,10.1,12.6,12.0,8.5,8.7,10.4,8.0,9.5,9.4,8.1,8.9,8.0,7.8,7.6,8.7,7.6,9.9,9.0,7.8,8.1,8.4,8.6,9.5,10.3,10.2,7.8,8.3,7.7,7.8,8.0,8.8,7.0,8.8,8.3,11.4,9.3,7.3,7.8,8.5,8.5,7.1,7.3,8.2,7.5,7.7,11.0,7.7,9.8,7.7,8.5,9.0,8.7,9.7,9.8,10.1,9.3,10.8,9.5,8.8,9.3,8.2,10.0,8.6,9.6,8.7,9.3,9.9,10.2,8.4,7.3,7.3,8.3,8.1,8.5,10.5,10.6,8.4,8.5,8.1,8.9,7.3,8.9,10.9,10.3,11.3,11.8,10.0,9.5,9.5,10.2,14.0,12.8,10.9,10.8,9.6,9.5,9.7,10.4,10.8,10.6,10.3,10.3,14.0,9.5,8.9,9.3,9.9,9.8,10.8,8.8,9.1,10.4,8.8,12.4,9.6,12.3,8.4,8.0,8.2,8.6,8.8,8.2,8.6,8.7,9.1,9.5,8.5,10.7,9.7,8.9,8.2,8.6,8.8,8.4,9.3,8.5,8.9,8.4,7.7,7.7,7.7,8.7,8.3,7.8,8.3,8.1,11.8,7.5,7.4,8.3,8.9,10.6,8.9,9.2,10.0,10.5,9.1,8.4,7.9,10.6,10.3,11.2,10.3,11.7,10.0,9.1,9.6,9.5,9.3,8.4,7.6,7.8,8.0,8.6,9.8,13.0,9.7,8.6,8.1,9.2,8.5,7.9,7.3,8.1,7.6,7.3,7.4,7.9,8.0,9.0,9.5,7.9,8.3,9.1,8.2,8.2,8.9,9.0,8.9,9.5,8.2,9.1,10.6,10.7,9.6,9.3,9.1,8.6,8.8,8.8,8.5,8.9,8.7,8.6,9.6,10.3,10.2,9.2,8.9,10.0,9.8,12.5,12.1,11.2,10.7,12.3,11.5,12.2,11.2,11.5,10.8,9.9,10.2,11.0,12.2,11.5,10.4,9.9,10.0,11.4,11.4,10.7,9.3,9.7,9.3,8.6,8.7,8.5]};
const POL=['PM2.5','PM10','NO2','SO2'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const STD={NAAQS:{annual:{'PM2.5':40,PM10:60,NO2:40,SO2:50},daily:{'PM2.5':60,PM10:100,NO2:80,SO2:80}},
 WHO:{annual:{'PM2.5':5,PM10:15,NO2:10},daily:{'PM2.5':15,PM10:45,NO2:25,SO2:40}}};
const COL={NAAQS:'#D98A00',WHO:'#1F6FB2'},N=365,NS='http://www.w3.org/2000/svg';
const S={p:'PM2.5',scale:1,winter:false,spike:false,name:'Hyderabad 2025',avail:'full',std:'NAAQS',pq:98,tk:2,tH:90,tab:0,seen:new Set()};
const $=id=>document.getElementById(id),mon=i=>new Date(2025,0,1+i).getMonth();
const f1=x=>(Math.round(x*10)/10).toFixed(1);
function svg(el,html){el.innerHTML=html}
function series(p){return BASE[p].map((v,i)=>{let f=S.scale;
 if(S.winter)f*=([0,1,10,11].includes(mon(i))?2:.8);
 if(S.spike&&i>=292&&i<=294)f*=(p==='PM2.5'||p==='PM10')?3:1.8;
 return Math.round(v*f*100)/100})}
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
function quant(a,q){const s=[...a].sort((x,y)=>x-y),pos=(s.length-1)*q,lo=Math.floor(pos);return s[lo]+(s[Math.min(lo+1,s.length-1)]-s[lo])*(pos-lo)}
const overArr=(a,l)=>a.map(v=>v>l);
const streaks=o=>{const r=o.map(()=>false);for(let i=0;i<o.length-1;i++)if(o[i]&&o[i+1])r[i]=r[i+1]=true;return r};
const stamp=v=>v===null?'<span class="stamp na">N/A</span>':v?'<span class="stamp ok">Yes</span>':'<span class="stamp no">No</span>';
function annualOK(std,p,avg){const l=STD[std].annual[p];return l==null?null:avg<l}
function dailyOK(std,p,a,q){const l=STD[std].daily[p];if(l==null)return null;
 q=q??(std==='NAAQS'?.98:.99);const o=overArr(a,l);return quant(a,q)<l&&(std==='WHO'||!streaks(o).some(Boolean))}
// availability mask
const ORD=[...Array(N).keys()].sort((a,b)=>((a*2654435761)>>>0)%1000003-((b*2654435761)>>>0)%1000003);
function mask(k){const m=Array(N).fill(false);
 if(k==='full')m.fill(true);else if(k==='monsoon')for(let i=0;i<N;i++)m[i]=mon(i)>=5&&mon(i)<=8;
 else ORD.slice(0,k==='min'?104:60).forEach(i=>m[i]=true);return m}

// ---------- tabs
const TT=['Why cities “fail”','NAAQS vs WHO','Hyderabad’s data','Annual average test','Averages can mislead','Daily average test','Final scorecard'];
$('tabs').innerHTML=TT.map((t,i)=>`<button data-i="${i}"><b>${i+1}</b>${t}</button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
function go(i){S.tab=i;if(i===1&&!S.rose){S.rose=1;setTimeout(()=>S.tab===1&&playRise(),700)}S.seen.add(i);document.querySelectorAll('.panel').forEach((p,j)=>p.classList.toggle('on',i===j));
 document.querySelectorAll('#tabs button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',S.seen.has(j)&&j!==i)});
 window.scrollTo({top:0,behavior:'smooth'});render()}
function polChips(id){const e=$(id);e.innerHTML=POL.map(p=>`<button class="chip ${p===S.p?'on':''}" data-p="${p}">${p.replace('2.5','₂.₅').replace('NO2','NO₂').replace('SO2','SO₂')}</button>`).join(' ');
 e.onclick=ev=>{const b=ev.target.closest('button');if(b){S.p=b.dataset.p;render()}}}
function scnBar(id){$(id).innerHTML=`<span>🏙️ Hyderabad 2025 · pollution level <b>×${S.scale.toFixed(2)}</b> (1.00 = real data)</span><a href="#" onclick="go(2);return false">change level</a>`}
function render(){[r0,r1,r2,r3,r4,r5,r6][S.tab]()}

// ---------- 0 intro
function r0(){}

// ---------- 1 rulebooks
let limK='annual',mKey='';
$('limchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;limK=b.dataset.k;
 document.querySelectorAll('#limchips .chip').forEach(c=>c.classList.toggle('on',c===b));r1()};
function lims(){return [STD.NAAQS[limK][S.p],STD.WHO[limK][S.p]]}
function concPre(k){const [n,w]=lims();S.conc=k==='who'?(w??n*.4)*.8:k==='gap'?(w==null?n*.75:(n+w)/2):n*1.25;setConc()}
function setConc(){const [n,w]=lims(),mx=Math.max(n,w||0)*1.7;$('conc').max=mx;$('conc').value=Math.min(S.conc,mx);S.conc=+$('conc').value;updMeter()}
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cancelAnimationFrame(raf);concPre(b.dataset.c)});
$('conc').oninput=e=>{cancelAnimationFrame(raf);S.conc=+e.target.value;updMeter()};
let raf=0;
function playRise(){cancelAnimationFrame(raf);const [n,w]=lims(),mx=Math.max(n,w||0)*1.7,T=9000,t0=performance.now();S.conc=0;
 const step=t=>{const f=Math.min((t-t0)/T,1);S.conc=f*mx*.95;$('conc').value=S.conc;updMeter();if(f<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
$('rise').onclick=playRise;
function r1(){polChips('polchips1');const [n,w]=lims(),mx=Math.max(n,w||0)*1.7,key=S.p+limK;
 const Y=v=>300-v/mx*280;let h='<defs><clipPath id="tube"><rect x="120" y="20" width="70" height="280" rx="35"/></clipPath></defs><rect x="120" y="20" width="70" height="280" rx="35" fill="#f1f3ec" stroke="#164D12" stroke-width="3"/>';
 h+='<g clip-path="url(#tube)"><rect id="liq" class="sq" x="120" y="20" width="70" height="280" style="transform:scaleY(.01);transition:transform .35s,fill .35s"/>';
 if(w!=null)h+=`<rect x="120" y="${Y(n)}" width="70" height="${Y(w)-Y(n)}" fill="#D98A00" opacity=".22"/>`;h+='</g>';
 h+=`<line x1="100" x2="210" y1="${Y(n)}" y2="${Y(n)}" stroke="${COL.NAAQS}" stroke-width="3"/><text x="214" y="${Y(n)+4}" font-size="13" font-weight="700" fill="${COL.NAAQS}">NAAQS ${n}</text>`;
 if(w!=null)h+=`<line x1="100" x2="210" y1="${Y(w)}" y2="${Y(w)}" stroke="${COL.WHO}" stroke-width="3"/><text x="96" y="${Y(w)+4}" text-anchor="end" font-size="13" font-weight="700" fill="${COL.WHO}">WHO ${w}</text>`;
 h+=`<text id="bellN" x="296" y="${Y(n)-8}" font-size="22" opacity="0">🔔</text>`+(w!=null?`<text id="bellW" x="8" y="${Y(w)-8}" font-size="22" opacity="0">🔔</text>`:'');h+='<text id="levtxt" x="155" y="314" text-anchor="middle" font-size="13" font-weight="700" fill="#164D12"></text>';
 if(w!=null)h+=`<text x="${Y(n)<Y(w)-30?260:260}" y="${(Y(n)+Y(w))/2+4}" font-size="11" fill="#8a5a00">← the gap</text>`;
 svg($('meter'),h);
 if(key!==mKey){mKey=key;cancelAnimationFrame(raf);concPre('gap')}else setConc();
 let t='<tr><th></th><th colspan="2">Annual</th><th colspan="2">24-hour</th></tr><tr><th>Pollutant</th><th>NAAQS</th><th>WHO</th><th>NAAQS</th><th>WHO</th></tr>';
 POL.forEach(p=>t+=`<tr><td><b>${p}</b></td><td>${STD.NAAQS.annual[p]}</td><td>${STD.WHO.annual[p]??'–'}</td><td>${STD.NAAQS.daily[p]}</td><td>${STD.WHO.daily[p]}</td></tr>`);
 $('limtable').innerHTML=t;
 $('gapnote').innerHTML=w==null?`WHO has <b>no ${limK} guideline</b> for ${S.p}, so only the NAAQS judge speaks here.`:`<b>The gap:</b> air between <b>${w}</b> and <b>${n}</b> µg/m³ passes India's standard but fails WHO's. NAAQS allows <b>${(n/w).toFixed(1)}×</b> more ${S.p} than WHO does.`}
function updMeter(){const [n,w]=lims(),mx=Math.max(n,w||0)*1.7,c=S.conc,l=$('liq');if(!l)return;
 l.style.transform=`scaleY(${Math.max(c/mx,.005)})`;l.style.fill=c>=n?'#C0392B':(w!=null&&c>=w)?'#E0A526':'#2E7D32';
 $('levtxt').textContent=f1(c)+' µg/m³';
 [['bellN',c>=n],['bellW',w!=null&&c>=w]].forEach(([id,on])=>{const e=$(id);if(e){e.setAttribute('opacity',on?1:0);e.setAttribute('class',on?'ring':'')}});$('concV').textContent=f1(c);
 const j=(nm,col,lim,flag)=>`<div class="card" style="margin:8px 0;border-left:6px solid ${col}"><b>${nm} judge</b> <span class="muted">limit ${lim??'none'}</span><div style="margin-top:6px">${lim==null?stamp(null):`<span style="font-size:1.6rem">${flag?'🙂':'😷'}</span> ${stamp(flag)}`}</div></div>`;
 const k=mKey+(c<n)+(w==null?'':c<w);if(k!==updMeter.k){updMeter.k=k;
 $('judges').innerHTML=j('🇮🇳 NAAQS',COL.NAAQS,n,c<n)+j('🌍 WHO',COL.WHO,w,w==null?null:c<w)}}

// ---------- 2 data
function r2(){polChips('polchips2');
 let h='<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#164D12"/></marker></defs>';
 const ST=['ICRISAT','New Malakpet','Zoo','Central University','IITH','Nacharam','ECIL','Kokapet','Bollaram','Ramachandrapuram','Kompally','Somajiguda','IDA Pashamylaram','Sanathnagar'];
 ST.forEach((n,i)=>{const x=24+(i%2)*150,y=14+Math.floor(i/2)*20;h+=`<circle cx="${x}" cy="${y}" r="5" fill="#2E7D32"><animate attributeName="r" values="4;7;4" dur="2s" begin="${i*.15}s" repeatCount="indefinite"/></circle><text x="${x+11}" y="${y+4}" font-size="11">${n}</text>`;
  h+=`<line x1="${x+(n.length*6.2+14)}" y1="${y}" x2="425" y2="75" stroke="#164D12" stroke-opacity=".5" stroke-dasharray="5 4" marker-end="url(#ar)"><animate attributeName="stroke-dashoffset" values="18;0" dur="1.2s" repeatCount="indefinite"/></line>`});
 h+='<circle cx="480" cy="75" r="42" fill="#E6F0E2" stroke="#164D12" stroke-width="3"/><text x="480" y="72" text-anchor="middle" font-weight="700" fill="#164D12">City</text><text x="480" y="90" text-anchor="middle" font-size="12">daily average</text><text x="620" y="70" font-size="12">14 stations</text><text x="620" y="88" font-size="12">× 365 days</text>';
 svg($('stn'),h);
 $('scale').value=S.scale;$('scaleV').textContent='×'+S.scale.toFixed(2);drawLine();}
function drawLine(){const a=series(S.p),W=720,H=270,m={l:44,r:10,t:12,b:26},iw=W-m.l-m.r,ih=H-m.t-m.b;
 const lims=[];if($('showN').checked)lims.push(['NAAQS',STD.NAAQS.daily[S.p]]);if($('showW').checked)lims.push(['WHO',STD.WHO.daily[S.p]]);
 const mx=Math.max(...a,...lims.map(l=>l[1]))*1.1,X=i=>m.l+i/(N-1)*iw,Y=v=>m.t+ih-v/mx*ih;
 let h='';for(let k=0;k<=4;k++){const v=mx*k/4;h+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e5e8dc"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#5d6b5d">${Math.round(v)}</text>`}
 MN.forEach((n,i)=>h+=`<text x="${X(new Date(2025,i,15)-new Date(2025,0,1))/864e5*0+X((new Date(2025,i,15)-new Date(2025,0,1))/864e5)}" y="${H-8}" text-anchor="middle" font-size="11" fill="#5d6b5d">${n}</text>`);
 h+=`<path class="draw" pathLength="1" fill="none" stroke="#164D12" stroke-width="1.6" d="${a.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('')}"/>`;
 lims.forEach(([s,l])=>h+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(l)}" y2="${Y(l)}" stroke="${COL[s]}" stroke-width="2" stroke-dasharray="7 5"/><text x="${W-m.r-4}" y="${Y(l)-5}" text-anchor="end" font-size="12" font-weight="700" fill="${COL[s]}">${s} ${l}</text>`);
 h+=`<text x="${m.l+4}" y="${m.t+10}" font-size="12" fill="#5d6b5d">Daily average ${S.p} (µg/m³)</text>`;svg($('line'),h)}
['showN','showW'].forEach(i=>$(i).onchange=drawLine);
$('scale').oninput=e=>{S.scale=+e.target.value;$('scaleV').textContent='×'+S.scale.toFixed(2);drawLine()};

// ---------- 3 annual
function r3(){scnBar('scn3');polChips('polchips3');const a=series(S.p),m=mask('full'),valid=a.filter((_,i)=>m[i]),avg=mean(valid),ok=valid.length>=104;
 const lN=STD.NAAQS.annual[S.p],lW=STD.WHO.annual[S.p],mx=Math.max(...a,lN,lW||0)*1.08,W=720,H=250,l=40,ih=205,X=i=>l+i*(675/N),Y=v=>10+ih-v/mx*ih;
 let h='';[0,.5,1].forEach(k=>h+=`<text x="${l-5}" y="${Y(mx*k/1.08)+4}" text-anchor="end" font-size="11" fill="#5d6b5d">${Math.round(mx*k/1.08)}</text>`);
 a.forEach((v,i)=>{const r=m[i]?avg/v:1;h+=`<rect opacity=".16" class="${m[i]?'sq':''}" x="${X(i)}" y="${Y(v)}" width="1.5" height="${Y(0)-Y(v)}" fill="${m[i]?'#2E7D32':'#cfd4c4'}" style="--r:${r.toFixed(3)}"/>`});
 [['NAAQS',lN],['WHO',lW]].forEach(([s,v])=>{if(v)h+=`<line x1="${l}" x2="${W-5}" y1="${Y(v)}" y2="${Y(v)}" stroke="${COL[s]}" stroke-width="2" stroke-dasharray="7 5"/><text x="${W-8}" y="${Y(v)-4}" text-anchor="end" font-size="12" font-weight="700" fill="${COL[s]}">${s} annual ${v}</text>`});
 h+=`<path id="runp" fill="none" stroke="#164D12" stroke-width="2.5"/><line id="cur" y1="10" y2="${Y(0)}" stroke="#164D12" stroke-width="1.5" stroke-dasharray="3 3"/><circle id="rdot" r="5" fill="#164D12"/><text id="rtxt" font-size="12" font-weight="700" fill="#164D12" opacity="0" style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round"></text>`;
 h+=`<g class="fadein"><line x1="${l}" x2="${W-5}" y1="${Y(avg)}" y2="${Y(avg)}" stroke="#164D12" stroke-width="3"/><text x="${l+6}" y="${Y(avg)-6}" font-weight="700" fill="#164D12" font-size="13">Annual average ${f1(avg)}</text></g>`;
 const el=$('annsvg');svg(el,h);el.classList.remove('squashed');startSweep(a,X,Y,lN,lW);
 $('avail').className='callout';$('avail').innerHTML=`<b>${valid.length} days</b> of data, comfortably above the <b>104 measurements</b> NAAQS requires before an annual average is valid. Continuous monitors make this easy; manual monitors often struggle.`;
 $('gauges').innerHTML=POL.map(p=>{const v=mean(series(p).filter((_,i)=>m[i])),n=STD.NAAQS.annual[p],w=STD.WHO.annual[p],mm=Math.max(v,n,w||0)*1.15;
  const mk=(x,c)=>x?`<div style="position:absolute;left:${x/mm*100}%;top:-4px;bottom:-4px;border-left:3px solid ${c}"></div>`:'';
  return `<div class="card" style="margin:0"><b>${p}</b><div class="big">${f1(v)}</div><div class="bar" style="margin:8px 0;overflow:visible"><i style="width:${v/mm*100}%;background:#2E7D32"></i>${mk(n,COL.NAAQS)}${mk(w,COL.WHO)}</div>
  <div class="muted"><span style="color:${COL.NAAQS}">▍</span>NAAQS ${n} ${ok?stamp(annualOK('NAAQS',p,v)):'?'}<br><span style="color:${COL.WHO}">▍</span>WHO ${w??'–'} ${ok?stamp(w==null?null:annualOK('WHO',p,v)):'?'}</div></div>`}).join('');
 const fN=POL.filter(p=>annualOK('NAAQS',p,mean(series(p)))===false),fW=POL.filter(p=>annualOK('WHO',p,mean(series(p)))===false);
 $('annread').innerHTML=`<b>Reading the results:</b> ${fW.length?`annual averages exceed the WHO guideline for <b>${fW.join(', ')}</b>`:'annual averages meet every WHO guideline'}; ${fN.length?`NAAQS is missed for <b>${fN.join(', ')}</b>, a hint about where policy should focus first`:'NAAQS annual limits are all met'}. SO₂ has no WHO annual guideline, so it shows N/A.`}
const SW={day:0,playing:true,hold:0,tok:0,prev:0,run:[],a:[],X:null,Y:null,lN:0,lW:null};
const SW_DUR=4500;
function runLoop(tok){let last=performance.now();
 const tick=t=>{if(SW.tok!==tok||S.tab!==3)return;const dt=Math.min(t-last,80);last=t;
  if(SW.playing){const svgEl=$('annsvg');
   if(SW.day<N){SW.day=Math.min(N,SW.day+dt/SW_DUR*N);paintSweep();if(SW.day>=N&&svgEl)svgEl.classList.add('squashed')}
   else{SW.hold+=dt;if(SW.hold>5000){if(svgEl)svgEl.classList.remove('squashed');SW.day=0;SW.prev=0;SW.hold=0;paintSweep()}}}
  requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function restartSweep(){const el=$('annsvg');if(el)el.classList.remove('squashed');
 SW.day=0;SW.prev=0;SW.hold=0;SW.playing=true;SW.tok+=1;
 if($('avgbtn'))$('avgbtn').textContent='⏸ Pause';if($('sweep'))$('sweep').value=0;
 paintSweep();runLoop(SW.tok)}
function startSweep(a,X,Y,lN,lW){let s=0;SW.run=a.map((v,i)=>(s+=v)/(i+1));
 Object.assign(SW,{a,X,Y,lN,lW});restartSweep()}
function paintSweep(){const svgEl=$('annsvg');if(!svgEl)return;
 const d=Math.floor(SW.day),bars=svgEl.querySelectorAll('rect.sq');
 const resetAll=d===0||d<SW.prev;
 const lo=resetAll?0:Math.min(d,SW.prev),hi=resetAll?bars.length:Math.max(d,SW.prev);
 for(let i=lo;i<hi&&i<bars.length;i++)bars[i].setAttribute('opacity',i<d?'1':'0.16');
 SW.prev=d;
 const {run,X,Y}=SW;let p='';for(let i=0;i<d;i+=Math.max(1,Math.floor(d/120)))p+=(p?'L':'M')+(X(i)+.75).toFixed(1)+' '+Y(run[i]).toFixed(1);
 if(d>0)p+='L'+(X(d-1)+.75).toFixed(1)+' '+Y(run[d-1]).toFixed(1);
 const runp=$('runp'),cur=$('cur'),rd=$('rdot'),rt=$('rtxt');
 if(runp)runp.setAttribute('d',p);
 if(cur){cur.setAttribute('x1',X(d));cur.setAttribute('x2',X(d))}
 const rx=X(Math.max(d-1,0))+.75,ry=d>0?Y(run[d-1]):Y(0);
 if(rd){rd.setAttribute('cx',rx);rd.setAttribute('cy',ry);rd.setAttribute('opacity',d>0?1:0)}
 if(rt){const flip=rx>510;rt.setAttribute('x',flip?rx-9:rx+9);rt.setAttribute('y',Math.max(22,ry-7));rt.setAttribute('text-anchor',flip?'end':'start');rt.setAttribute('opacity',d>0&&d<N?1:0);rt.textContent=d>0?`Running avg: ${f1(run[d-1])} µg/m³`:''}
 if($('sweep')&&SW.playing)$('sweep').value=d;
 const r=d>0?run[d-1]:0,dt=new Date(2025,0,Math.max(d,1)),ds=dt.getDate()+' '+MN[dt.getMonth()];
 const cmp=(n,l,c)=>l==null?'':`<span style="color:${c};font-weight:700">${n} limit ${l}: ${r<l?'below ✓':'above ✗'}</span>`;
 const msg=d===0?'Press play, or drag the slider, to add days one by one.':d<20?'Only a few days in, so a single high or low day swings the average a lot.':d<180?'More days are added and the running average settles down.':d<N?'Late in the year the line barely moves: each new day changes the average less and less.':'All 365 days are in. The average is the same as pouring every bar into one level line: the <b>annual average</b>. Now compare it with the limits.';}
$('avgbtn').onclick=()=>{if(SW.day>=N&&SW.hold>0){restartSweep();return}SW.playing=!SW.playing;$('avgbtn').textContent=SW.playing?'⏸ Pause':'▶ Play'};
$('avgrep').onclick=()=>restartSweep();
$('sweep').oninput=e=>{SW.playing=false;$('avgbtn').textContent='▶ Play';SW.day=+e.target.value;SW.hold=0;const el=$('annsvg');if(el)el.classList.toggle('squashed',SW.day>=N);paintSweep()};

// ---------- 4 trap
const BADM=[11,0,10,1,9,2],DIM=[31,28,31,30,31,30,31,31,30,31,30,31];
function trapPre(k,H){S.tk=k;S.tH=H;$('tk').value=k;$('tH').value=H;r4()}
$('trapchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 const t=b.dataset.t;trapPre(...(t==='steady'?[2,38]:t==='two'?[2,90]:[4,70]));document.querySelectorAll('[data-t]').forEach(c=>c.classList.toggle('on',c===b))};
$('tk').oninput=e=>{S.tk=+e.target.value;r4()};$('tH').oninput=e=>{S.tH=+e.target.value;r4()};
function r4(){const k=S.tk,A=38;let H=S.tH;const Hmax=(12*A-8*(12-k))/k;H=Math.min(H,Hmax);const L=(12*A-k*H)/(12-k);
 $('tkV').textContent=k;$('tHV').textContent=Math.round(H);const bad=BADM.slice(0,k);
 const vals=MN.map((_,i)=>bad.includes(i)?H:L),mx=170,W=720,Y=v=>200-v/mx*180;let h='';
 vals.forEach((v,i)=>{const x=50+i*54,ex=v>60;h+=`<rect class="sq" x="${x}" y="${Y(v)}" width="40" height="${200-Y(v)}" rx="4" fill="${ex?'#C0392B':'#2E7D32'}" style="--r:1"/><text x="${x+20}" y="${v<18?Y(v)-5:Y(v)+15}" text-anchor="middle" font-size="11" font-weight="700" style="${v<18?'':'stroke:none;'}" fill="${v<18?'#1f2a1f':'#fff'}">${Math.round(v)}</text><text x="${x+20}" y="216" text-anchor="middle" font-size="11" fill="#5d6b5d">${MN[i]}</text>`});
 h+=`<line x1="40" x2="710" y1="${Y(60)}" y2="${Y(60)}" stroke="${COL.NAAQS}" stroke-width="2" stroke-dasharray="7 5"/><text x="708" y="${Y(60)-5}" text-anchor="end" font-size="12" font-weight="700" fill="${COL.NAAQS}">NAAQS 24-hour 60</text>
 <line x1="40" x2="710" y1="${Y(38)}" y2="${Y(38)}" stroke="#164D12" stroke-width="2.5"/><text x="380" y="${Y(38)-6}" text-anchor="middle" font-size="12" font-weight="700" fill="#164D12">annual average 38 (limit 40)</text>`;
 svg($('trap'),h);const days=bad.reduce((s,m)=>s+(H>60?DIM[m]:0),0),fail=days>.02*365;
 $('trapA').innerHTML=`<h3>Annual test</h3><div class="big">38</div><p class="muted">against a limit of 40</p>${stamp(true)}`;
 $('trapD').innerHTML=`<h3>Daily test</h3><div class="big">${days} days</div><p class="muted">above the 60 limit (only ~7 allowed)</p>${stamp(!fail)}`}

// ---------- 5 daily
function r5(){scnBar('scn5');polChips('polchips5');const a=series(S.p),lim=STD[S.std].daily[S.p],o=overArr(a,lim),st=streaks(o),q=S.pq/100;
 $('pqV').textContent=S.pq+'th';let h='';const off=new Date(2025,0,1).getDay();
 a.forEach((v,i)=>{const c=Math.floor((i+off)/7),d=(i+off)%7;h+=`<rect class="cell dot" x="${c*13.5+2}" y="${d*14+2}" width="11.5" height="11.5" rx="2.5" fill="${st[i]&&S.std==='NAAQS'?'#7a1810':o[i]?'#C0392B':'#a9d8a0'}" style="animation-delay:${(c*.025).toFixed(2)}s"><title>Day ${i+1}: ${v}</title></rect>`});
 svg($('cal'),h);
 const s=[...a].sort((x,y)=>x-y),pv=quant(a,q),W=720,mx=Math.max(...a,lim)*1.1,Y=v=>165-v/mx*150,bw=700/N;let g='';
 s.forEach((v,i)=>g+=`<rect x="${10+i*bw}" y="${Y(v)}" width="${bw*.85}" height="${165-Y(v)}" fill="${v>lim?'#C0392B':'#6fb35f'}"/>`);
 const mx2=10+q*(N-1)*bw;g+=`<line x1="10" x2="710" y1="${Y(lim)}" y2="${Y(lim)}" stroke="${COL[S.std]}" stroke-width="2" stroke-dasharray="7 5"/><text x="12" y="${Y(lim)-5}" font-size="12" font-weight="700" fill="${COL[S.std]}">${S.std} limit ${lim}</text>
 <line x1="${mx2}" x2="${mx2}" y1="8" y2="165" stroke="#164D12" stroke-width="2.5" style="transition:.4s"/><circle cx="${mx2}" cy="${Y(pv)}" r="6" fill="#164D12"/><text x="${mx2-8}" y="22" text-anchor="end" font-size="12" font-weight="700" fill="#164D12">${S.pq}th percentile = ${f1(pv)}</text>
 <text x="10" y="182" font-size="11" fill="#5d6b5d">cleanest day →</text><text x="710" y="182" text-anchor="end" font-size="11" fill="#5d6b5d">dirtiest day →</text>`;
 svg($('stairs'),g);const cnt=o.filter(Boolean).length,allow=((1-q)*N),pair=st.some(Boolean),needC=S.std==='NAAQS',ok=pv<lim&&(!needC||!pair);
 const nq=S.std==='NAAQS'?98:99;
 $('dverdict').className='callout '+(ok?'':'warn');
 $('dverdict').innerHTML=`<b>${cnt} days</b> above ${lim} µg/m³ (you may have about <b>${allow.toFixed(1)}</b> at the ${S.pq}th percentile). The ${S.pq}th-percentile day is <b>${f1(pv)}</b>, which is ${pv<lim?'below':'above'} the limit.${needC?` Two bad days in a row: <b>${pair?'yes':'no'}</b>.`:''} ${S.pq!==nq?`<br><i>The rule uses the ${nq}th percentile.</i>`:''}<br>${stamp(ok)}`;
 const sev=(d,al)=>d===0?'#2E7D32':d<=al*N?'#1F6FB2':d<.2*N?'#D98A00':'#C0392B';
 const dn=a.filter(v=>v>STD.NAAQS.daily[S.p]).length,dw=a.filter(v=>v>STD.WHO.daily[S.p]).length;
 $('breathe').innerHTML=`<h3>Another way to see it: days of unhealthy air</h3><p>Instead of a pass/fail stamp, count the days residents breathed air above each limit (${S.p}).</p>
 <div class="grid2"><div><div class="big" style="color:${sev(dn,.02)}">${dn} days</div><div class="muted">above the NAAQS 24-hour limit (${STD.NAAQS.daily[S.p]})</div><div class="bar" style="margin-top:6px"><i style="width:${dn/N*100}%;background:${sev(dn,.02)}"></i></div></div>
 <div><div class="big" style="color:${sev(dw,.01)}">${dw} days</div><div class="muted">above the WHO 24-hour guideline (${STD.WHO.daily[S.p]})</div><div class="bar" style="margin-top:6px"><i style="width:${dw/N*100}%;background:${sev(dw,.01)}"></i></div></div></div>
 <p class="muted"><b style="color:#2E7D32">Green</b>: none. <b style="color:#1F6FB2">Blue</b>: within the allowed few days. <b style="color:#D98A00">Orange</b>: many days. <b style="color:#C0392B">Red</b>: a large share of the year. The more days, the redder.</p><p class="muted">O₃ and CO would use the daily <i>maximum 8-hour</i> average instead of the 24-hour average.</p>`}
$('dailychips').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;S.std=b.dataset.d;S.pq=S.std==='NAAQS'?98:99;$('pq').value=S.pq;
 document.querySelectorAll('[data-d]').forEach(c=>c.classList.toggle('on',c===b));r5()};
$('pq').oninput=e=>{S.pq=+e.target.value;r5()};

// ---------- 6 scorecard
function r6(){scnBar('scn6');const A={},D={};POL.forEach(p=>A[p]=series(p));
 let h='<tr><th>Pollutant</th><th>Annual<br>NAAQS</th><th>Annual<br>WHO</th><th>Daily<br>NAAQS</th><th>Daily<br>WHO</th></tr>';
 POL.forEach(p=>{const a=A[p],av=mean(a);h+=`<tr><td><b>${p}</b></td><td>${stamp(annualOK('NAAQS',p,av))}</td><td>${stamp(annualOK('WHO',p,av))}</td><td>${stamp(dailyOK('NAAQS',p,a))}</td><td>${stamp(dailyOK('WHO',p,a))}</td></tr>`});
 $('score').innerHTML=h;
 $('days').innerHTML='<h3>Days of air above the limit</h3>'+POL.map(p=>{const n=A[p].filter(v=>v>STD.NAAQS.daily[p]).length,w=A[p].filter(v=>v>STD.WHO.daily[p]).length;
  return `<div style="margin:8px 0"><b>${p}</b> <span class="muted">NAAQS ${n} · WHO ${w} days</span><div class="bar"><i style="width:${w/N*100}%;background:${COL.WHO}"></i><i style="width:${n/N*100}%;background:${COL.NAAQS}"></i></div></div>`}).join('');
 const fails=POL.filter(p=>!(annualOK('NAAQS',p,mean(A[p]))!==false&&dailyOK('NAAQS',p,A[p])!==false)),whoOK=POL.filter(p=>annualOK('WHO',p,mean(A[p]))!==false&&dailyOK('WHO',p,A[p])!==false);
 $('insight').innerHTML=`<h3>What this tells a policy maker</h3><p>${fails.length?`This city misses NAAQS for <b>${fails.join(', ')}</b>: that is where to focus first.`:'This city meets every NAAQS test.'}</p><p>${whoOK.length?`It meets WHO guidelines for <b>${whoOk()}</b> only.`:'It meets <b>none</b> of the WHO guidelines.'}</p><p class="muted">With the real 2025 data, SO₂ is the one pollutant that meets WHO. One possible reason: there is no thermal power plant inside Hyderabad city. Drag the pollution level on the data tab and watch the stamps change.</p>`;
 function whoOk(){return whoOK.join(', ')}}
go(0);