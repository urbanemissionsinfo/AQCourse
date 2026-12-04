// CPCB breakpoints: [BPlo, BPhi, Ilo, Ihi]
const BP={
 "PM2.5":[[0,30,0,50],[30,60,50,100],[60,90,100,200],[90,120,200,300],[120,250,300,400],[250,500,400,500]],
 "PM10":[[0,50,0,50],[50,100,50,100],[100,250,100,200],[250,350,200,300],[350,430,300,400],[430,600,400,500]],
 "NO2":[[0,40,0,50],[40,80,50,100],[80,180,100,200],[180,280,200,300],[280,400,300,400],[400,800,400,500]],
 "O3":[[0,50,0,50],[50,100,50,100],[100,168,100,200],[168,208,200,300],[208,748,300,400],[748,1000,400,500]],
 "CO":[[0,1,0,50],[1,2,50,100],[2,10,100,200],[10,17,200,300],[17,34,300,400],[34,50,400,500]],
 "SO2":[[0,40,0,50],[40,80,50,100],[80,380,100,200],[380,800,200,300],[800,1600,300,400],[1600,2620,400,500]],
 "NH3":[[0,200,0,50],[200,400,50,100],[400,800,100,200],[800,1200,200,300],[1200,1800,300,400],[1800,2400,400,500]],
 "Pb":[[0,.5,0,50],[.5,1,50,100],[1,2,100,200],[2,3,200,300],[3,3.5,300,400],[3.5,5,400,500]]};
const P=[
 {k:"PM2.5",n:"PM<sub>2.5</sub>",avg:"24-hour average",u:"µg/m³",tip:"Fine particles under 2.5 µm. They reach deep into the lungs and bloodstream. Use the 24-hour mean."},
 {k:"PM10",n:"PM<sub>10</sub>",avg:"24-hour average",u:"µg/m³",tip:"Coarse and fine dust under 10 µm. Use the 24-hour mean."},
 {k:"NO2",n:"NO<sub>2</sub>",avg:"24-hour average",u:"µg/m³",f:{"µg/m³":1,"ppb":1.9123},tip:"Nitrogen dioxide, mainly from vehicles and combustion. Use the 24-hour mean."},
 {k:"O3",n:"O<sub>3</sub>",avg:"8-hour (max of rolling)",u:"µg/m³",f:{"µg/m³":1,"ppb":1.9954},tip:"Ground-level ozone forms from sunlight reacting with other pollutants. Use the highest rolling 8-hour average in the last 24 h."},
 {k:"CO",n:"CO",avg:"8-hour (max of rolling)",u:"mg/m³",f:{"mg/m³":1,"ppm":1.164},tip:"Carbon monoxide from incomplete combustion. Note the unit: mg/m³, not µg/m³. Use the highest rolling 8-hour average."},
 {k:"SO2",n:"SO<sub>2</sub>",avg:"24-hour average",u:"µg/m³",f:{"µg/m³":1,"ppb":2.6647},tip:"Sulphur dioxide from coal and fuel burning. Use the 24-hour mean."},
 {k:"NH3",n:"NH<sub>3</sub>",avg:"24-hour average",u:"µg/m³",tip:"Ammonia, largely from agriculture and waste. Use the 24-hour mean."},
 {k:"Pb",n:"Pb (lead)",avg:"24-hour average",u:"µg/m³",tip:"Lead particles in air. Usually measured by filter sampling. Use the 24-hour mean."}];
const CATS=[{l:"Good",lo:0,hi:50,c:"#00b050",t:"#fff",h:"Minimal impact"},
 {l:"Satisfactory",lo:51,hi:100,c:"#92d050",t:"#1f2a1d",h:"May cause minor breathing discomfort to sensitive people"},
 {l:"Moderately Polluted",lo:101,hi:200,c:"#f9e4d6",t:"#1f2a1d",h:"May cause breathing discomfort to people with lung disease such as asthma, and discomfort to people with heart disease, children and older adults"},
 {l:"Poor",lo:201,hi:300,c:"#ffc000",t:"#1f2a1d",h:"May cause breathing discomfort to people on prolonged exposure, and discomfort to people with heart disease"},
 {l:"Very Poor",lo:301,hi:400,c:"#ff0000",t:"#fff",h:"May cause respiratory illness to people on prolonged exposure. Effect may be more pronounced in people with lung and heart diseases"},
 {l:"Severe",lo:401,hi:500,c:"#c00000",t:"#fff",h:"May cause respiratory effects even on healthy people and serious health impacts on people with lung/heart diseases. Health impacts may be experienced even during light physical activity"}];
const cat=i=>CATS.find(c=>i<=c.hi)||CATS[5];
const $=s=>document.querySelector(s);

function subIndex(k,c){
 const b=BP[k];
 for(const [bl,bh,il,ih] of b) if(c>=bl&&c<=bh)
   return {I:Math.round((ih-il)/(bh-bl)*(c-bl)+il),seg:[bl,bh,il,ih]};
 return {I:500,seg:b[b.length-1],capped:true};
}
// Build input table
$("#inBody").innerHTML=P.map((p,i)=>`<tr>
 <td><b>${p.n}</b><span class="tip" tabindex="0" data-tip="${p.tip}">?</span></td>
 <td>${p.avg}</td>
 <td><input type="number" min="0" step="any" id="c${i}" placeholder="e.g."></td>
 <td>${p.f?`<select id="u${i}">${Object.keys(p.f).map(u=>`<option>${u}</option>`).join("")}</select>`:p.u}</td>
</tr>`).join("");

function read(){
 return P.map((p,i)=>{
  const raw=parseFloat($("#c"+i).value);
  if(isNaN(raw)) return {p,state:"none"};
  const unit=p.f?$("#u"+i).value:p.u, c=raw*(p.f?p.f[unit]:1);
  if(raw<0) return {p,state:"none"};
  return {p,state:"ok",raw,unit,c,...subIndex(p.k,c)};
 });
}
function validity(r){
 const ok=r.filter(x=>x.state==="ok"),pm=ok.some(x=>["PM2.5","PM10"].includes(x.p.k));
 const enough=$("#enough").checked;return {ok,pm,enough,valid:ok.length>=3&&pm&&enough};
}
function renderInputMsg(){
 const r=read(),v=validity(r);
 const el=$("#inMsg");
 if(!r.some(x=>x.state!=="none")){el.className="note";el.innerHTML="";return}
 let m=`${v.ok.length} pollutant(s) entered. `;
 if(!v.enough)m+="Each pollutant needs at least 16 hours of data. ";
 if(!v.pm)m+="PM2.5 or PM10 is required. ";
 if(v.ok.length<3)m+="At least 3 pollutants are required. ";
 el.className="note "+(v.valid?"ok":"warn");
 el.innerHTML=v.valid?m+"You can calculate a valid AQI.":m+"Add more data for a valid AQI.";
}
const fmt=n=>(+n.toPrecision(5)).toString();
function renderSub(){
 const r=read(),v=validity(r);let h="";
 if(!r.some(x=>x.state!=="none")) h='<div class="note warn">Enter at least one concentration in Step 1 first.</div>';
 else{
  h=(v.valid?"":`<div class="note warn">Not yet a valid AQI: you need 3+ pollutants (with PM2.5 or PM10), each with 16+ hours of data. You can still see sub-indices below.</div>`);
  h+=r.filter(x=>x.state!=="none").map(x=>{
   const [bl,bh,il,ih]=x.seg,c=cat(x.I),conv=x.p.f&&x.unit!==x.p.u?` (${fmt(x.raw)} ${x.unit} × ${x.p.f[x.unit]} = ${fmt(x.c)} ${x.p.u})`:"";
   const calc=x.capped?`C = ${fmt(x.c)} is above the top breakpoint (${bh}), so the sub-index is capped at 500.`
    :`I = (${ih}−${il}) / (${bh}−${bl}) × (${fmt(x.c)}−${bl}) + ${il} = ${x.I}`;
   return `<div class="sicard"><div><b>${x.p.n}</b> · ${fmt(x.c)} ${x.p.u}${conv}<br><span class="small">${c.l} segment: ${bl}–${bh} ${x.p.u} → AQI ${il}–${ih}</span></div>
   <div class="big" style="background:${c.c};color:${c.t}">${x.I}</div>
   <div class="bar"><i style="width:${x.I/5}%;background:${c.c}"></i></div><div class="calc">${calc}</div></div>`;}).join("");
 }
 $("#subOut").innerHTML=h;
 $("#bpTable").innerHTML=`<thead><tr><th>Pollutant (unit)</th>${CATS.map(c=>`<th><span class="chip" style="background:${c.c}"></span>${c.l}<br><span class="small">${c.lo}–${c.hi}</span></th>`).join("")}</tr></thead><tbody>`+
  P.map(p=>{const x=r.find(y=>y.p===p),hit=x&&x.state==="ok"?x.seg:null;
   return `<tr><td><b>${p.n}</b> (${p.u})</td>${BP[p.k].map(b=>`<td class="${hit&&hit[0]===b[0]?"hit":""}">${b[0]}–${b[1]}</td>`).join("")}</tr>`}).join("")+"</tbody>";
}
let aqiTimers=[];
function renderAQI(){
 aqiTimers.forEach(clearTimeout);aqiTimers=[];
 const r=read(),v=validity(r);
 if(!v.ok.length){$("#aqiOut").innerHTML='<div class="note warn">Enter concentrations in Step 1 to see your AQI.</div>';$("#cats").innerHTML="";return}
 const top=v.ok.reduce((a,b)=>b.I>a.I?b:a),c=cat(top.I);
 const ties=v.ok.filter(x=>x.I===top.I&&x!==top).map(x=>x.p.n);
 let h=v.valid?"":`<div class="note warn">Not a valid AQI by CPCB rules (need 3+ pollutants including PM2.5 or PM10, each with 16+ hours of data). Shown for learning only.</div>`;
 const ax=c.hi,grid=[0,50,100,200,300,400,500].filter(g=>g<=ax).map(g=>`<div class="gl" style="bottom:${g/ax*100}%"><span>${g}</span></div>`).join("");
 const cols=v.ok.map((x,i)=>{const k=cat(x.I);return `<div class="col${x.I===top.I?" win":""}" style="--h:${Math.max(x.I/ax*100,1)}%;--d:${i*110}ms">
  <div class="val">${x.I}</div><div class="vb" style="background:${k.c}"></div><div class="nm">${x.p.n}</div></div>`}).join("");
 h+=`<div class="split"><div class="left"><div class="chartbar"><h3 style="margin:0">Compare the sub-indices</h3><button class="btn ghost sm" id="replay">↻ Replay</button></div>
 <div class="plot" id="plot"><div class="grid-l">${grid}</div><div class="maxline" style="bottom:${top.I/ax*100}%"><span>MAX = ${top.I}</span></div><div class="cols">${cols}</div></div></div>
 <div id="reveal" class="reveal">
 <div class="result" style="background:${c.c};color:${c.t}"><div class="num" id="num" data-v="${top.I}">0</div><div><div class="lab">${c.l}</div>
 <p>Prominent pollutant: <b>${top.p.n}</b>${ties.length?` (tied with ${ties.join(", ")})`:""}</p><p>${c.h}.</p></div></div>
 <div class="scale">${CATS.map(k=>`<div style="flex:${k.hi-k.lo+1};background:${k.c}"></div>`).join("")}<span class="pin" style="left:${Math.min(top.I,500)/5}%">${top.I}</span></div>
 <p class="small">Formula: AQI = max(${v.ok.map(x=>x.I).join(", ")}) = ${top.I}</p></div></div>`;
 $("#aqiOut").innerHTML=h;
 $("#cats").innerHTML=CATS.map(k=>`<div class="cat ${k===c?"on":""}" style="background:${k.c};color:${k.t}"><b>${k.l} (${k.lo}–${k.hi})</b><span>${k.h}</span></div>`).join("");
 $("#replay").onclick=()=>playAQI(top.I);
 playAQI(top.I);
}
function playAQI(target){
 aqiTimers.forEach(clearTimeout);aqiTimers=[];
 const plot=$("#plot"),rev=$("#reveal"),num=$("#num");if(!plot)return;
 plot.className="plot";rev.className="reveal";num.textContent="0";
 const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const at=(ms,f)=>still?f():aqiTimers.push(setTimeout(f,ms));
 at(60,()=>plot.classList.add("grow"));
 at(1500,()=>plot.classList.add("line"));
 at(2300,()=>plot.classList.add("pick"));
 at(2800,()=>{rev.classList.add("on");
  if(still){num.textContent=target;return}
  const t0=performance.now();(function s(t){const p=Math.min((t-t0)/900,1);num.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(t0)});
}
function go(i){
 document.querySelectorAll(".tab").forEach((t,j)=>t.classList.toggle("active",j===i));
 document.querySelectorAll(".panel").forEach((t,j)=>t.classList.toggle("active",j===i));
 if(i===1)renderSub();if(i===2)renderAQI();if(i===3)drawCov();
 window.scrollTo({top:document.getElementById("tabs").offsetTop-10,behavior:"smooth"});
}
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>go(+t.dataset.i));
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(+b.dataset.go)});
$("#inBody").addEventListener("input",renderInputMsg);
$("#inBody").addEventListener("change",renderInputMsg);$("#enough").addEventListener("change",renderInputMsg);
$("#clearAll").onclick=()=>{$("#enough").checked=true;P.forEach((p,i)=>{$("#c"+i).value="";if(p.f)$("#u"+i).value=p.u});renderInputMsg()};
$("#loadEx").onclick=()=>{$("#enough").checked=true; // Puducherry (Jawahar Nagar), 2 Mar 2026 4 PM, from the notebook; ppb gases already converted
 const ex={"PM2.5":[59.21,20],"PM10":[81.68,19.75],"NO2":[22.96,20],"O3":[72.41,19.5],"CO":[1.028,20.25],"SO2":[17.83,16.5]};
 P.forEach((p,i)=>{const e=ex[p.k];$("#c"+i).value=e?e[0]:"";if(p.f)$("#u"+i).value=p.u});renderInputMsg()};

// Floating tooltips (not clipped by scrolling tables)
(function(){const box=$("#tipbox");let cur=null;
 function show(t){cur=t;box.textContent=t.dataset.tip;box.classList.add("on");
  const r=t.getBoundingClientRect(),w=box.offsetWidth,hh=box.offsetHeight;
  let x=r.left+r.width/2-w/2;x=Math.max(8,Math.min(x,innerWidth-w-8));
  let y=r.top-hh-8;if(y<8)y=r.bottom+8;
  box.style.left=x+"px";box.style.top=y+"px";}
 function hide(){cur=null;box.classList.remove("on")}
 document.addEventListener("mouseover",e=>{const t=e.target.closest(".tip");t?show(t):hide()});
 document.addEventListener("focusin",e=>{const t=e.target.closest(".tip");t?show(t):hide()});
 document.addEventListener("focusout",hide);
 document.addEventListener("click",e=>{const t=e.target.closest(".tip");t?(cur===t?hide():show(t)):hide()});
 addEventListener("scroll",hide,true);
})();

// ---- Coverage ----
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
function drawCov(){
 const A=+$("#covA").value,N=+$("#covN").value,side=Math.sqrt(A),R=2,s=328/Math.sqrt(3000),W=side*s,o=(360-W)/2;
 $("#covAv").textContent=A.toLocaleString("en-IN");$("#covNv").textContent=N;
 const pts=[...Array(N)].map((_,i)=>[hal(i+1,2)*side,hal(i+1,3)*side]);
 let hit=0;const g=60;
 for(let x=0;x<g;x++)for(let y=0;y<g;y++){const px=(x+.5)/g*side,py=(y+.5)/g*side;if(pts.some(p=>(p[0]-px)**2+(p[1]-py)**2<=R*R))hit++}
 const cov=hit/(g*g)*100;
 $("#covSvg").innerHTML=`<defs><clipPath id="cvc"><rect x="${o}" y="${o}" width="${W}" height="${W}"/></clipPath></defs><rect x="${o}" y="${o}" width="${W}" height="${W}" fill="#fff" stroke="#164D12" stroke-width="1.5"/><g clip-path="url(#cvc)">${pts.map(p=>`<circle cx="${o+p[0]*s}" cy="${o+p[1]*s}" r="${R*s}" fill="#164D12" fill-opacity=".3" stroke="#164D12" stroke-width="1"/>`).join("")}</g><line x1="10" x2="${10+10*s}" y1="355" y2="355" stroke="#5d6b59" stroke-width="2"/><text x="${16+10*s}" y="358.5" font-size="11" fill="#5d6b59">10 km</text><text x="${o+W/2}" y="${Math.max(o-4,10)}" font-size="11" text-anchor="middle" fill="#5d6b59">${side.toFixed(0)} km × ${side.toFixed(0)} km</text>`;
 $("#covOut").className="note "+(cov>=75?"ok":"warn");
 $("#covOut").innerHTML=`<b>${cov.toFixed(0)}%</b> of the city lies within 2 km of a station (about ${Math.round(cov/100*A).toLocaleString("en-IN")} km²). <b>${(100-cov).toFixed(0)}%</b> is further away, yet still counts in the "city average".`}
$("#covA").oninput=$("#covN").oninput=drawCov;
$("#covDelhi").onclick=()=>{$("#covA").value=1480;$("#covN").value=56;drawCov()};