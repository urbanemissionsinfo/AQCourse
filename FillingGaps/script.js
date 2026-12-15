// Data files are read directly; change the paths here if you host them elsewhere.
const FILES = {
  boundary: 'data/DELHI_DISTRICTS.geojson',
  model: 'data/delhi_modelingresults.nc',
  satellite: 'data/2026-03-07-00_00_2026-03-07-23_59_Sentinel-5P_NO2_NO2_(Raw).tiff'
};
const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
const K = Math.cos(28.65 * Math.PI / 180);
const px = lon => (lon - 76.83) * K * 1000, py = lat => (28.89 - lat) * 1000;
const el = (parent, tag, attrs = {}, text) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text) e.textContent = text;
  return parent.appendChild(e);
};

// ---------- tabs ----------
const sections = all('main section');
let current = 0, sweepTimer;
function show(i) {
  current = i;
  // the satellite's day starts by itself when its tab opens
  if (sections[i].querySelector('#sky') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('hour').value = 0.5; drawSky(); playDay();
  }
  clearTimeout(sweepTimer);
  all('.map').forEach(m => m.classList.add('sweep'));
  sweepTimer = setTimeout(() => all('.map').forEach(m => m.classList.remove('sweep')), 2600);
  sections.forEach((s, j) => s.hidden = i !== j);
  all('#tabs button').forEach((b, j) => b.setAttribute('aria-selected', i === j));
  $('prev').disabled = i === 0;
  $('next').disabled = i === sections.length - 1;
}
sections.forEach((s, i) => {
  const b = document.createElement('button');
  b.textContent = s.dataset.tab; b.role = 'tab'; b.onclick = () => show(i);
  $('tabs').appendChild(b);
});
$('prev').onclick = () => { show(current - 1); scrollTo(0, 0); };
$('next').onclick = () => { show(current + 1); scrollTo(0, 0); };
show(0);

// ---------- maps ----------
let rings = [];
const STOPS = [[255,255,204],[254,217,118],[253,141,60],[227,26,28],[128,0,38]];
function colour(v, lo, hi) {
  const t = Math.max(0, Math.min(.999, (v - lo) / (hi - lo))) * 4, i = Math.floor(t);
  return `rgb(${STOPS[i].map((c, k) => Math.round(c + (STOPS[i+1][k] - c) * (t - i)))})`;
}
function inside(lon, lat) {
  let hit = false;
  for (const r of rings)
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, b] = r[i], [c, d] = r[j];
      if ((b > lat) !== (d > lat) && lon < (c - a) * (lat - b) / (d - b) + a) hit = !hit;
    }
  return hit;
}
const path = () => rings.map(r => 'M' + r.map(([a, b]) => `${px(a).toFixed(1)},${py(b).toFixed(1)}`).join('L') + 'Z').join('');
function drawMap(svg, cells, fill, readout) {
  svg.innerHTML = '';
  svg.setAttribute('viewBox', '-5 -5 470 500');
  const clip = el(el(svg, 'defs'), 'clipPath', { id: svg.id + 'Clip' });
  el(clip, 'path', { d: path() });
  const g = el(svg, 'g', { 'clip-path': `url(#${svg.id}Clip)` });
  el(g, 'rect', { x: 0, y: 0, width: 460, height: 490, fill: '#e6e6df' });
  cells.forEach(c => {
    const r = el(g, 'rect', { x: px(c.lon - c.w/2), y: py(c.lat + c.h/2), width: c.w*K*1000 + .4, height: c.h*1000 + .4, fill: fill(c), class: 'cell' });
    // satellite scans top to bottom; other maps grow from the centre
    r.style.animationDelay = (svg.id === 'mapSat' ? py(c.lat) / 300 : Math.hypot(px(c.lon) - 230, py(c.lat) - 245) / 260).toFixed(2) + 's';
    if (readout) r.onpointerenter = r.onclick = () => pick(c, true);
  });
  el(svg, 'path', { d: path(), fill: 'none', stroke: '#1d241c', 'stroke-width': 1, 'pointer-events': 'none' });
  if (svg.id === 'mapSat') el(svg, 'text', { x: 0, y: 0, class: 'flyer' }, '🛰️');
  if (!readout) return;

  // Visible instruction, a marked square and its value on the map itself
  svg.setAttribute('viewBox', '-5 -45 470 540');
  el(svg, 'text', { x: 230, y: -18, 'text-anchor': 'middle', class: 'hint' }, '👆 Point at or tap any square to read it');
  const mark = el(svg, 'g', { 'pointer-events': 'none' });
  function pick(c, byUser) {
    const x = px(c.lon), y = py(c.lat), text = readout(c);
    const w = text.length * 7.5 + 24, left = Math.max(0, Math.min(460 - w, x - w/2)), top = y > 60 ? y - 48 : y + 18;
    mark.innerHTML = '';
    if (!byUser) el(mark, 'circle', { cx: x, cy: y, r: 10, class: 'pulse' });
    el(mark, 'rect', { x: px(c.lon - c.w/2), y: py(c.lat + c.h/2), width: c.w*K*1000, height: c.h*1000, fill: 'none', stroke: '#000', 'stroke-width': 3 });
    el(mark, 'rect', { x: left, y: top, width: w, height: 30, rx: 6, fill: '#164D12' });
    el(mark, 'text', { x: left + w/2, y: top + 20, 'text-anchor': 'middle', class: 'tip' }, text);
  }
  const dist = c => Math.hypot(c.lon - 77.2, c.lat - 28.64);
  pick(cells.reduce((a, b) => dist(b) < dist(a) ? b : a), false);
}

// ---------- data ----------
let model = [], mine = [], revealed = false, mLo, mHi, cityMean;
const mean = a => a.reduce((s, c) => s + c.v, 0) / a.length;
const get = async url => {
  const r = await fetch(encodeURI(url));
  if (!r.ok) throw new Error(url);
  return r;
};

async function start() {
  const geo = await (await get(FILES.boundary)).json();
  geo.features.forEach(f => {
    const g = f.geometry;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(p => rings.push(p[0]));
  });
  loadModel().catch(fail);
  loadSatellite().catch(fail);
}
function fail(e) {
  $('error').hidden = false;
  $('error').textContent = `Could not load a map file (${e.message}). Serve this folder over a web server and check the paths at the top of script.js.`;
}

async function loadSatellite() {
  const tiff = await GeoTIFF.fromArrayBuffer(await (await get(FILES.satellite)).arrayBuffer());
  const img = await tiff.getImage(), data = (await img.readRasters())[0];
  const [w0, , , n0] = img.getBoundingBox(), [dx, dy] = img.getResolution().map(Math.abs);
  const cells = [];
  data.forEach((v, k) => {
    if (!(v > 0)) return;
    const j = k % img.getWidth(), i = Math.floor(k / img.getWidth());
    cells.push({ lon: w0 + (j + .5)*dx, lat: n0 - (i + .5)*dy, w: dx, h: dy, v: v * 1e6 });
  });
  const vals = cells.map(c => c.v), lo = Math.min(...vals), hi = Math.max(...vals);
  drawMap($('mapSat'), cells, c => colour(c.v, lo, hi), c => $('satRead').textContent = `${c.v.toFixed(0)} µmol of NO₂ per m² of ground`);
  $('satEnds').innerHTML = `<span>${lo.toFixed(0)}</span><span>µmol/m²</span><span>${hi.toFixed(0)}</span>`;
}

async function loadModel() {
  const f = new hdf5.File(await (await get(FILES.model)).arrayBuffer(), 'model.nc');
  const lat = f.get('lat').value, lon = f.get('lon').value, v = f.get('PM25').value;
  lat.forEach((la, i) => lon.forEach((lo, j) => {
    const x = v[i*lon.length + j];
    if (x >= 0) model.push({ i, j, lat: la, lon: lo, w: .01, h: .01, v: x, in: inside(lo, la) });
  }));
  const city = model.filter(c => c.in);
  mLo = Math.min(...city.map(c => c.v)); mHi = Math.max(...city.map(c => c.v)); cityMean = mean(city);
  $('modEnds').innerHTML = `<span>${mLo.toFixed(0)}</span><span>µg/m³</span><span>${mHi.toFixed(0)}</span>`;
  drawPlace(); drawModel(1); drawTest();
}

// ---------- tab 1: place monitors ----------
const km = (a, b) => Math.hypot((a.lon - b.lon)*K, a.lat - b.lat) * 111;
let shown = 0;
function drawPlace() {
  const R = +$('radius').value, city = model.filter(c => c.in);
  const near = c => mine.some(m => km(c, m) <= R);
  drawMap($('mapPlace'), model, c => revealed || near(c) ? colour(c.v, mLo, mHi) : '#e6e6df');
  mine.forEach(m => el($('mapPlace'), 'circle', { cx: px(m.lon), cy: py(m.lat), r: 5, fill: '#164D12', stroke: '#fff', 'stroke-width': 2 }));
  mine.slice(shown).forEach((m, i) => [0, .35, .7].forEach(d =>
    el($('mapPlace'), 'circle', { cx: px(m.lon), cy: py(m.lat), r: R / .111, class: 'ripple' }).style.animationDelay = d + i * .15 + 's'));
  shown = mine.length;
  // question marks invite the first click
  if (!mine.length && !revealed) {
    [[77.08,28.76],[77.2,28.72],[77.02,28.6],[77.16,28.62],[77.25,28.55],[77.12,28.52]].forEach(([lon, lat], i) =>
      el($('mapPlace'), 'text', { x: px(lon), y: py(lat), class: 'bob ask' }, '❓').style.animationDelay = i * .25 + 's');
    el($('mapPlace'), 'text', { x: 230, y: 488, 'text-anchor': 'middle', class: 'hint bob' }, '👆 Click to drop your first monitor');
  }
  $('radiusOut').textContent = R + ' km';
  $('nMon').textContent = mine.length;
  $('cover').textContent = (100 * city.filter(near).length / city.length).toFixed(0) + '%';
  $('monAvg').textContent = mine.length ? mean(mine).toFixed(1) + ' µg/m³' : 'No monitors yet';
  $('cityAvg').textContent = revealed ? cityMean.toFixed(1) + ' µg/m³' : 'Reveal to see';
}
function addAt(lon, lat) {
  const c = model.find(c => c.in && Math.abs(c.lon - lon) <= .0051 && Math.abs(c.lat - lat) <= .0051);
  if (c) mine.push(c);
}
$('mapPlace').onclick = e => {
  const svg = $('mapPlace'), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  addAt(76.83 + p.x / (K*1000), 28.89 - p.y / 1000);
  if (model.length) drawPlace();
};
const preset = pts => () => { mine = []; shown = 0; pts.forEach(p => addAt(...p)); drawPlace(); };
$('cluster').onclick = preset([[77.2,28.63],[77.23,28.65],[77.22,28.6],[77.18,28.64],[77.25,28.62],[77.2,28.57]]);
$('spread').onclick = preset([[77.1,28.8],[77.0,28.7],[77.2,28.7],[76.97,28.58],[77.2,28.55],[77.28,28.66]]);
$('clear').onclick = () => { mine = []; shown = 0; revealed = false; $('reveal').textContent = 'Reveal the whole city'; drawPlace(); };
$('reveal').onclick = () => { revealed = !revealed; $('reveal').textContent = revealed ? 'Hide the city' : 'Reveal the whole city'; drawPlace(); };
$('radius').oninput = drawPlace;

// ---------- tab 4: resolution ----------
function drawModel(n) {
  const blocks = {};
  model.forEach(c => (blocks[`${Math.floor(c.i/n)}_${Math.floor(c.j/n)}`] ||= []).push(c));
  const cells = Object.values(blocks).map(b => ({
    lat: (b[0].lat + b[b.length-1].lat)/2, lon: (b[0].lon + b[b.length-1].lon)/2,
    w: b[b.length-1].lon - b[0].lon + .01, h: b[b.length-1].lat - b[0].lat + .01, v: mean(b)
  }));
  drawMap($('mapModel'), cells, c => colour(c.v, mLo, mHi), c => $('modRead').textContent = `${c.v.toFixed(1)} µg/m³ of PM2.5`);
}
all('.res').forEach(b => b.onclick = () => {
  all('.res').forEach(x => x.classList.toggle('on', x === b));
  drawModel(+b.dataset.n);
});

// ---------- tab 5: standards test ----------
function drawTest() {
  const L = +$('limit').value, city = model.filter(c => c.in);
  const ok = city.filter(c => c.v <= L).length;
  drawMap($('mapTest'), model, c => c.v <= L ? '#7bb56f' : '#b83227');
  $('limitOut').textContent = L + ' µg/m³';
  $('testRead').textContent = `${(100*ok/city.length).toFixed(0)}% of Delhi's squares are within this limit`;
}
$('limit').oninput = drawTest;
all('.std').forEach(b => b.onclick = () => { $('limit').value = b.dataset.v; drawTest(); });

// ---------- tab 3: column and clock ----------
function drawSky() {
  const h = +$('hour').value, low = +$('low').value, s = $('sky');
  const pass = Math.abs(h - 13.5) < .5, fire = h >= 17 && h <= 22, night = h < 6 || h >= 19;
  s.innerHTML = '';
  el(s, 'rect', { width: 700, height: 320, fill: night ? '#cfd6e6' : '#e8f3fb' });
  el(s, 'rect', { y: 285, width: 700, height: 35, fill: '#9bb58a' });
  el(s, 'rect', { x: 260, y: 60, width: 130, height: 225, fill: 'none', stroke: '#164D12', 'stroke-dasharray': '4 4' });
  // always on screen: one trip across the sky per day, overhead at 13:30
  const sx = (325 + (h - 13.5) * 700 / 24 + 700) % 700;
  el(s, 'rect', { x: sx - 14, y: 22, width: 28, height: 20, fill: '#1d241c' });
  [-48, 18].forEach(d => el(s, 'rect', { x: sx + d, y: 26, width: 30, height: 12, fill: '#3d6fa5' }));
  if (pass) el(s, 'path', { d: 'M310 45L260 285M340 45L390 285', class: 'flow' });
  // a large clock, so the time of day is easy to follow
  el(s, 'text', { x: 20, y: 310, style: 'font-size:22px' }, `🕒 ${String(Math.floor(h)).padStart(2,'0')}:${h % 1 ? '30' : '00'}`);
  const nLow = low * .6;
  for (let i = 0; i < 60; i++) {
    const ground = i < nLow;
    el(s, 'circle', { cx: 268 + (i*47) % 115, cy: ground ? 245 + (i*13) % 36 : 70 + (i*29) % 150, r: 4, fill: '#a4521f', class: 'drift' }).style.animationDelay = -((Date.now() / 1000 + i * .17) % 2) + 's';
  }
  el(s, 'circle', { cx: 225, cy: 260, r: 9, fill: '#164D12' });
  el(s, 'path', { d: 'M225 269v16M213 274h24', stroke: '#164D12', 'stroke-width': 4 });
  if (fire) {
    el(s, 'path', { d: 'M560 285q-22-30 0-55q2 22 14 20q18 20-2 35z', fill: '#e4671c' });
    [0,1,2,3].forEach(i => el(s, 'circle', { cx: 565 + i*18, cy: 215 - i*20, r: 14 + i*4, fill: '#777', opacity: .55, class: 'drift' }));
  }
  el(s, 'text', { x: 400, y: 180 }, 'What the satellite adds up');
  el(s, 'text', { x: 80, y: 250 }, 'What you breathe');
  const hh = `${String(Math.floor(h)).padStart(2,'0')}:${h % 1 ? '30' : '00'}`;
  $('hourOut').textContent = hh;
  $('lowOut').textContent = low + '%';
  $('skyRead').textContent = pass ? `The satellite is overhead. It counts 60 dots, but only ${nLow} are near the ground.`
    : fire ? 'A stubble fire is burning, and this satellite is not there to see it.'
    : 'The satellite is not over this spot. No picture of it now.';
}
$('low').oninput = drawSky;
let day, resume;
function stopDay() { clearInterval(day); clearTimeout(resume); }
function playDay() {
  stopDay();
  let hold = 0;
  day = setInterval(() => {
    if ($('sky').closest('section').hidden) return stopDay();
    // pause on the overpass so students can see the column being measured
    if (+$('hour').value === 13.5 && ++hold < 7) return;
    hold = 0;
    $('hour').value = (+$('hour').value + 1) % 24; drawSky();
  }, 300);
}
// dragging the clock pauses the loop; it carries on a few seconds after letting go
$('hour').oninput = () => { stopDay(); drawSky(); resume = setTimeout(playDay, 4000); };
drawSky();

// ---------- tab 4: recipe diagram ----------
(() => {
  const s = $('recipe');
  ['Satellite data', 'Ground monitors', 'Emissions inventories', 'Atmospheric models'].forEach((t, i) => {
    el(s, 'text', { x: 20, y: 35 + i*42 }, t);
    el(s, 'path', { d: `M200 ${30 + i*42}C300 ${30 + i*42} 320 93 420 93`, class: 'flow' });
  });
  el(s, 'text', { x: 330, y: 178 }, 'combined, often with machine learning');
  for (let i = 0; i < 25; i++)
    el(s, 'rect', { x: 430 + (i%5)*24, y: 33 + Math.floor(i/5)*24, width: 22, height: 22, fill: colour((i*7) % 25, 0, 25), class: 'glow' }).style.animationDelay = (i % 5 + Math.floor(i/5)) * .2 + 's';
  el(s, 'text', { x: 565, y: 98 }, 'A value per square');
})();

// ---------- tab 1: hazy city hook ----------
(() => {
  const s = $('city');
  const emoji = (x, y, t, cls, delay = 0, size = 24) =>
    el(s, 'text', { x, y, class: cls, style: `font-size:${size}px;animation-delay:${delay}s` }, t);
  el(s, 'rect', { width: 700, height: 170, fill: '#e8f3fb' });
  [60,95,45,80,110,55,90,70,100,50].forEach((h, i) =>
    el(s, 'rect', { x: i * 70 + 6, y: 150 - h, width: 56, height: h, fill: '#b9c2b4' }));
  el(s, 'rect', { y: 150, width: 700, height: 20, fill: '#9bb58a' });
  for (let i = 0; i < 70; i++)
    el(s, 'circle', { cx: (i * 97) % 700, cy: 30 + (i * 41) % 115, r: 3 + i % 5, fill: '#a4521f', opacity: .35, class: 'drift' }).style.animationDelay = -(i % 20) / 10 + 's';
  // one monitor knows its surroundings
  [0, .7, 1.4].forEach(d => el(s, 'circle', { cx: 130, cy: 132, r: 80, class: 'ripple sonar' }).style.animationDelay = d + 's');
  el(s, 'rect', { x: 124, y: 120, width: 12, height: 30, fill: '#164D12' });
  el(s, 'circle', { cx: 130, cy: 116, r: 8, fill: '#164D12' });
  el(s, 'text', { x: 92, y: 98 }, 'Measured ✓');
  // everyone else is left guessing
  [260, 390, 520, 640].forEach((x, i) => {
    emoji(x, 148, ['🚶', '🧒', '🚴', '👵'][i], 'bob', i * .3);
    emoji(x + 4, 112, '❓', 'bob', i * .45);
  });
  el(s, 'text', { x: 350, y: 24, 'text-anchor': 'middle', style: 'font-size:18px' }, 'What are they breathing?');
})();

start().catch(fail);