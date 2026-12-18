const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const COL = {Traffic:'#d1495b',Transport:'#d1495b',Industry:'#5b5f97',Industrial:'#5b5f97',Dust:'#c99a3b',
  'Homes and biomass burning':'#e8772e',Residential:'#e8772e',Waste:'#8e2c6b','Diesel Genset':'#6d4c41',
  'Brick Kiln':'#a8431f','Sea Salt':'#2a9d8f',External:'#8d99ae',Other:'#9b7fb5','Garbage burning':'#8e2c6b'};
const txt = (x,y,t,a='middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" fill="#1d261c">${t}</text>`;

/* tabs */
const secs = $$('section'), nav = $('nav');
let at = 0;
secs.forEach((s,i) => { const b = document.createElement('button'); b.textContent = s.dataset.tab; b.role = 'tab'; b.onclick = () => show(i, true); nav.append(b); });
function show(i, scroll) {
  at = i;
  secs.forEach((s,j) => { s.hidden = i !== j; nav.children[j].setAttribute('aria-selected', i === j); });
  $('#next').textContent = i === secs.length - 1 ? 'Start again' : 'Next: ' + secs[i+1].dataset.tab;
  if (scroll) nav.scrollIntoView();
}
$('#next').onclick = () => show((at + 1) % secs.length, true);
show(0);

/* hook: cartoon city */
const src = [['Traffic',90],['Industry',250],['Homes and biomass burning',410],['Dust',560]];
let city = `<path d="M0 260H640V300H0Z" fill="#cfd4c8"/><g class="hide">
<g fill="#d1495b"><rect x="55" y="238" width="70" height="18" rx="6"/><rect x="72" y="224" width="36" height="16" rx="6"/></g>
<circle cx="70" cy="258" r="7"/><circle cx="110" cy="258" r="7"/>
<path d="M215 260V215l25 15v-15l25 15V170h20v90Z" fill="#5b5f97"/>
<path d="M385 260v-35l25-22 25 22v35Z" fill="#e8772e"/><path d="M520 260q40-40 85 0Z" fill="#c99a3b"/></g>`;
[[90,232,30],[275,165,45],[410,205,30],[560,238,22]].forEach(([x,y,n],k) => {
  for (let i = 0; i < n; i++) city += `<circle class="p" data-c="${COL[src[k][0]]}" cx="${x}" cy="${y}" r="${2+Math.random()*3}" style="--x:${Math.random()*220-80}px;--y:${-40-Math.random()*(y-60)}px;animation-delay:${-Math.random()*6}s"/>`;
});
city += '<g class="hide">' + src.map(([n,x],k) => txt(x, 285, k === 2 ? 'Homes' : n)).join('') + '</g>';
city += '<text class="ask" x="320" y="285" text-anchor="middle">Something is making this haze. But what?</text>';
$('#city').innerHTML = city;
$('#legend').innerHTML = src.map(([n]) => `<span style="background:${COL[n]}"></span>${n}`).join('');
/* before the glasses: particles drift anywhere; after: they rise from their source */
const attrs = ['cx','cy','style'];
const home = $$('.p').map(p => attrs.map(a => p.getAttribute(a)));
const haze = () => [Math.random()*640, 40+Math.random()*210, `--x:${Math.random()*80-40}px;--y:${-Math.random()*40}px;animation-delay:${-Math.random()*6}s`];
function place(p, v) { const fill = p.style.fill; attrs.forEach((a,i) => p.setAttribute(a, v[i])); p.style.fill = fill; }
$$('.p').forEach(p => place(p, haze()));
let seen = false;
$('#reveal').onclick = e => {
  seen = !seen;
  $('#city').classList.toggle('seen', seen);
  $$('.p').forEach((p,i) => { p.style.fill = seen ? p.dataset.c : ''; place(p, seen ? home[i] : haze()); });
  $('#legend').hidden = !seen;
  e.target.textContent = seen ? 'Take the glasses off' : 'Put on detective glasses';
};

/* two methods */
const dots = (x,y,dx,dy,n=12) => Array.from({length:n}, (_,i) => `<circle class="m" cx="${x}" cy="${y+i%3*9}" r="4" fill="${['#d1495b','#5b5f97','#c99a3b'][i%3]}" style="--x:${dx}px;--y:${dy}px;animation-delay:${-i/4}s"/>`).join('');
const box = (x,t) => `<rect x="${x}" y="70" width="130" height="90" rx="10" fill="#eef1ea" stroke="#164D12"/>` + txt(x+65,185,t);
/* top-down: grey on the filter, coloured in the lab, named by the model */
const grey = '#8b8d88', kinds = [['Traffic',COL.Traffic],['Industry',COL.Industry],['Dust',COL.Dust]];
const dot = (x,y,c,extra='') => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" ${extra}/>`;
const move = (x,dist,colour) => Array.from({length:9}, (_,i) => dot(x, 100+i%3*14, colour(i), `class="m" style="--x:${dist}px;--y:0px;animation-delay:${-i/3}s"`)).join('');
const caught = colour => Array.from({length:12}, (_,i) => dot(i%4*22, Math.floor(i/4)*22, colour(i))).join('');
const topDown = box(40,'1. Filter catches air') + move(8,60,() => grey) + `<g transform="translate(72,93)">${caught(() => grey)}</g>` +
  '<g class="st2">' + box(255,'2. Lab finds chemicals') + move(178,70,() => grey) + `<g transform="translate(287,93)">${caught(i => kinds[i%4%3][1])}</g></g>` +
  '<g class="st3">' + box(470,'3. Model names sources') + move(393,70,i => kinds[i%3][1]) + kinds.map(([n,c],i) => dot(492,93+i*22,c) + txt(507,98+i*22,n,'start')).join('') + '</g>';
const M = {
  top: [topDown,
    'Collect particles on a filter, then measure what they are made of. Sources leave chemical <b>fingerprints</b>, and a statistical model uses them to work backwards from the air to the culprits.'],
  bot: ['', 'This is the <b>bottom-up</b> way: count the activity, multiply by an emission rate, then use weather to model where it goes. Because you can change the inputs, you can <b>forecast</b> what happens next.']
};
function method(k) {
  $('#method').innerHTML = M[k][0]; $('#method').style.display = k === 'top' ? '' : 'none'; $('#lab').hidden = k === 'top'; $('#mtext').innerHTML = M[k][1];
  $$('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === k));
}
$$('[data-m]').forEach(b => b.onclick = () => method(b.dataset.m));
method('top');

/* bottom-up: emissions = activity × emission factor (made-up rates) */
const BILL = [['Traffic','vehicles','each vehicle',20,2000,800,30],['Industry','factories','each factory',2000,10,4,100],['Garbage burning','garbage fires','each fire',200,100,30,170]];
$('#bill').innerHTML = BILL.map(([n,u,each,g,max,v]) => `<div class="src"><h3><i style="background:${COL[n]}"></i>${n}</h3><div class="eq"><span></span>×<span></span>=<span></span></div>
<label>Activity: number of ${u}<input type="range" max="${max}" step="${max > 100 ? 10 : 1}" value="${v}"></label>
<label>Emission factor: grams from ${each} a day<input type="range" max="${g*2}" step="${g/20}" value="${g}"></label></div>`).join('');
let puffs = '<path d="M0 210H640V230H0Z" fill="#cfd4c8"/>';
BILL.forEach(([n,u,each,g,max,v,y]) => {
  for (let i = 0; i < 30; i++) puffs += `<circle class="m" data-s="${n}" cx="150" cy="${y+9}" r="5" fill="${COL[n]}" style="--x:${60+Math.random()*420}px;--y:${8+Math.random()*190-(y+9)}px;animation-duration:6s;animation-delay:${-i/5}s"/>`;
});
BILL.forEach(([n,u,each,g,max,v,y]) => puffs += `<rect x="112" y="${y}" width="34" height="18" rx="4" fill="${COL[n]}"/>` + txt(104,y+14,u,'end'));
$('#plume').innerHTML = puffs;
const clouds = $$('#plume .m');
function bill() {
  const inp = $$('#bill input'), tiles = $$('#bill .eq span');
  const kg = BILL.map((b,i) => inp[i*2].value * inp[i*2+1].value / 1000), total = kg.reduce((a,b) => a + b, 0);
  BILL.forEach(([n,u,each],i) => {
    tiles[i*3].innerHTML = `<b>${inp[i*2].value}</b>${u}`;
    tiles[i*3+1].innerHTML = `<b>${inp[i*2+1].value} g</b>per day, ${each}`;
    tiles[i*3+2].innerHTML = `<b>${kg[i].toFixed(1)} kg</b>emissions a day`;
    clouds.slice(i*30, i*30+30).forEach((c,j) => c.style.display = j < Math.ceil(kg[i]) ? '' : 'none');
  });
  $('#stack').innerHTML = BILL.map((b,i) => `<div title="${b[0]}" style="width:${total ? kg[i]/total*100 : 0}%;background:${COL[b[0]]}">${total && kg[i]/total > .08 ? Math.round(kg[i]/total*100) + '%' : ''}</div>`).join('');
  $('#total').innerHTML = `City total: <b>${total.toFixed(1)} kg of PM2.5 a day</b>. The bar shows each source's share.`;
}
$$('#bill input').forEach(el => el.oninput = bill);
bill();

/* data */
async function csv(file) {
  const r = await fetch('data/' + file);
  if (!r.ok) throw new Error(r.status);
  const t = await r.text(), rows = [[]];
  let v = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c !== '"') v += c; else if (t[i+1] === '"') { v += c; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ',') { rows.at(-1).push(v); v = ''; }
    else if (c === '\n') { rows.at(-1).push(v); v = ''; rows.push([]); }
    else if (c !== '\r') v += c;
  }
  rows.at(-1).push(v);
  const head = rows.shift().map(h => h.trim().replace(/^\uFEFF/, ''));
  return rows.filter(x => x.length > 1).map(x => Object.fromEntries(head.map((h,i) => [h, (x[i] || '').trim()])));
}
const num = s => parseFloat(String(s ?? '').replace(/[%,]/g, ''));
const uniq = a => [...new Set(a)].sort();
const fill = (el, list, val) => { el.innerHTML = list.map(x => `<option>${x}</option>`).join(''); if (list.includes(val)) el.value = val; };

function pie(parts) {
  const sum = parts.reduce((a,p) => a + p[1], 0);
  let off = 25;
  return parts.map(([n,v]) => {
    const s = v / sum * 100, c = `<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${COL[n]}" stroke-width="9" pathLength="100" stroke-dasharray="${s} ${100-s}" stroke-dashoffset="${off}"><title>${n}: ${v}%</title></circle>`;
    off -= s; return c;
  }).join('');
}
const bars = (parts, total) => parts.slice().sort((a,b) => b[1]-a[1]).map(([n,v]) =>
  `<div class="row"><b><i style="background:${COL[n]}"></i>${n}<span>${v.toFixed(1)}%${total ? ' = ' + (v*total/100).toFixed(1) + ' µg/m³' : ''}</span></b><div class="bar"><div style="width:${Math.min(v,100)}%;background:${COL[n]}"></div></div></div>`).join('');
const fail = (el, f) => $(el).textContent = `Could not load data/${f}. Check that the file is there and that the page is opened through a web server, not by double-clicking it.`;

/* WHO */
const WF = 'database_source_apport_studies_v2_0_26_9_2015.csv';
const WS = [['SEA SALT%','Sea Salt'],['DUST%','Dust'],['TRAFFIC%','Traffic'],['INDUSTRY%','Industry'],['BIOM. BURN./RES.%','Homes and biomass burning'],['OTHER (unspecified-human origin)%','Other']];
csv(WF).then(all => {
  const parts = r => WS.map(([k,n]) => [n, num(r[k])]).filter(p => p[1] > 0);
  const db = all.filter(r => r['Site Location'] && parts(r).length);
  const city = $('#wcity'), study = $('#wstudy');
  let list = [];
  const draw = () => {
    const r = list[study.value], p = parts(r);
    const key = Object.keys(r).find(k => k.startsWith('PM2.5')), pm = num(r[key]);
    $('#wpie').innerHTML = pie(p); $('#wbars').innerHTML = bars(p, pm);
    $('#wnote').textContent = `${r['Site Location']}, ${r.Country}. Site: ${r['Site typology'] || 'not stated'}. Method: ${r.Methodology || 'not stated'}. ` +
      (pm ? `Total PM2.5: ${pm} µg/m³, ${(pm/5).toFixed(1)} times the WHO annual guideline.` : 'This study has no PM2.5 total, so only shares are shown.');
  };
  const studies = () => {
    list = db.filter(r => r['Site Location'] === city.value);
    study.innerHTML = list.map((r,i) => `<option value="${i}">${r['Study year']}, ${r.Season || 'season not stated'}, ${r.Methodology || ''} (${i+1})</option>`).join('');
    const i = list.findIndex(r => r['Study year'] === '2010'); study.value = Math.max(i, 0); draw();
  };
  fill(city, uniq(db.map(r => r['Site Location'])), 'Beijing');
  city.onchange = studies; study.onchange = draw; studies();
}).catch(() => fail('#wnote', WF));

/* APnA and Mumbai */
const AF = 'APnA_50airsheds_PM25_Source_Apportionment_CAMxOutputs.csv';
const AS = ['Transport','Residential','Industrial','Dust','Waste','Diesel Genset','Brick Kiln','Sea Salt','External'];
const PLAN = [30,40,35,50,60,50,80,0,0], TOTAL = 51.5;
csv(AF).then(db => {
  const parts = c => { const r = db.find(x => x.City === c); return AS.map(k => [k, num(r[k]) || 0]); };
  const names = uniq(db.map(r => r.City));
  fill($('#a1'), names, 'Mumbai'); fill($('#a2'), names, 'Patna');
  const compare = () => [1,2].forEach(i => {
    const c = $('#a'+i).value, p = parts(c);
    $('#f'+i).innerHTML = `<h3>${c}</h3><svg viewBox="0 0 42 42" role="img" aria-label="${c} source shares">${pie(p)}</svg>${bars(p)}`;
  });
  $('#a1').onchange = $('#a2').onchange = compare; compare();
  $('#anote').textContent = 'Shares of annual PM2.5 from the APnA dataset.';

  const base = parts('Mumbai').map(p => p[1] * TOTAL / 100);
  $('#sliders').innerHTML = AS.map((s,i) => `<label class="row"><b><i style="background:${COL[s]}"></i>${s}<span></span></b><input type="range" max="100" value="${PLAN[i]}" aria-label="Cut in ${s}, percent"></label>`).join('');
  const inp = $$('#sliders input'), Y = v => 240 - v * 4;
  $('#tank').innerHTML = `<rect id="water" x="40" width="100"/><path d="M40 20V240H140V20" fill="none" stroke="#1d261c" stroke-width="3"/>` +
    [[40,'NAAQS 40'],[5,'WHO 5']].map(([v,t]) => `<path d="M30 ${Y(v)}H150" stroke="#1d261c" stroke-dasharray="5 4"/>` + txt(154, Y(v)+4, t, 'start')).join('');
  const update = () => {
    let total = 0;
    inp.forEach((el,i) => { const v = base[i] * (1 - el.value/100); total += v; el.previousElementSibling.lastElementChild.textContent = `cut ${el.value}%, leaves ${v.toFixed(1)}`; });
    const w = $('#water');
    w.setAttribute('y', Y(total)); w.setAttribute('height', total * 4);
    w.style.fill = total > 40 ? '#d1495b' : total > 5 ? '#e8a317' : '#2a9d8f';
    $('#verdict').innerHTML = `<b>${total.toFixed(1)} µg/m³.</b> ` + (total > 40 ? `Still ${(total-40).toFixed(1)} above India's standard.` : total > 5 ? `Meets India's standard, but not the WHO guideline.` : 'Meets the WHO guideline.');
  };
  inp.forEach(el => el.oninput = update);
  $$('[data-p]').forEach(b => b.onclick = () => {
    inp.forEach((el,i) => el.value = b.dataset.p === 'plan' ? PLAN[i] : b.dataset.p === 'local' && i < 7 ? 100 : 0);
    update();
  });
  update();
}).catch(() => { fail('#anote', AF); fail('#verdict', AF); });