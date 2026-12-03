/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- Icons (inline SVG) ---------- */
const P = {
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  locate:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  alert:'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  map:'<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/>',
  list:'<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
  sliders:'<line x1="4" x2="20" y1="8" y2="8"/><line x1="4" x2="20" y1="16" y2="16"/><circle cx="9" cy="8" r="2.5"/><circle cx="15" cy="16" r="2.5"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  thermo:'<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  drops:'<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.42 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.42 1.41"/><path d="M22 22H2"/><path d="m16 5-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'
};
const ic = (n, s = 20, extra = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n]}</svg>`;
const hydrate = () => $$('[data-ic]').forEach(e => { if (!e.dataset.done) { e.innerHTML = ic(e.dataset.ic, e.classList.contains('nav-i') ? 24 : 20); e.dataset.done = 1; } });

/* ---------- Weather illustrations ---------- */
const CLOUD = '<path d="M18 46h28a10 10 0 0 0 1-19.9A14 14 0 0 0 20 28a9 9 0 0 0-2 18z"';
const SUN = '<circle cx="32" cy="32" r="11" fill="url(#gSun)"/><g stroke="#ffc94d" stroke-width="3" stroke-linecap="round" class="spin-slow"><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M15 49l4-4M45 19l4-4"/></g>';
const MOON = '<path d="M42 12A19 19 0 1 0 52 44 15 15 0 0 1 42 12z" fill="url(#gMoon)"/>';
function wx(cat, day, s = 40){
  const c = (t = '', f = 'gCloud') => `<g transform="${t}">${CLOUD} fill="url(#${f})"/></g>`;
  const body = {
    clear: day ? SUN : MOON + '<circle cx="20" cy="16" r="1.2" fill="#fff"/><circle cx="52" cy="22" r="1" fill="#fff"/>',
    partly: `<g transform="translate(-8 -8) scale(.85)">${day ? SUN : MOON}</g>` + c('translate(4 4)'),
    cloud: c('translate(-4 -2) scale(.8)', 'gCloudD') + c('translate(4 4)'),
    fog: c('translate(0 -6)') + '<path d="M16 46h32M20 53h26M16 60h32" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-linecap="round"/>',
    rain: c('translate(0 -8)', 'gCloudD') + '<path d="M24 42l-2 8M33 42l-2 8M42 42l-2 8M28 52l-2 7M38 52l-2 7" stroke="#7cc4ff" stroke-width="2.6" stroke-linecap="round"/>',
    snow: c('translate(0 -8)') + '<g fill="#fff"><circle cx="24" cy="46" r="2.4"/><circle cx="33" cy="52" r="2.4"/><circle cx="42" cy="46" r="2.4"/><circle cx="28" cy="58" r="2"/><circle cx="38" cy="58" r="2"/></g>',
    storm: c('translate(0 -9)', 'gCloudD') + '<polygon points="35 34 26 48 33 48 30 60 42 44 35 44" fill="#ffd25a"/>'
  }[cat] || c('translate(4 4)');
  return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" style="overflow:visible">${body}</svg>`;
}

/* ---------- Weather codes ---------- */
function info(code, day){
  const m = {0:['clear','Clear'],1:['clear','Mostly Clear'],2:['partly','Partly Cloudy'],3:['cloud','Overcast'],45:['fog','Fog'],48:['fog','Freezing Fog'],
    51:['rain','Light Drizzle'],53:['rain','Drizzle'],55:['rain','Heavy Drizzle'],56:['rain','Freezing Drizzle'],57:['rain','Freezing Drizzle'],
    61:['rain','Light Rain'],63:['rain','Rain'],65:['rain','Heavy Rain'],66:['rain','Freezing Rain'],67:['rain','Freezing Rain'],
    71:['snow','Light Snow'],73:['snow','Snow'],75:['snow','Heavy Snow'],77:['snow','Snow Grains'],
    80:['rain','Rain Showers'],81:['rain','Rain Showers'],82:['rain','Violent Showers'],85:['snow','Snow Showers'],86:['snow','Snow Showers'],
    95:['storm','Thunderstorm'],96:['storm','Thunderstorm'],99:['storm','Severe Thunderstorm']}[code] || ['cloud','Cloudy'];
  let label = m[1];
  if (!day && (code === 0 || code === 1)) label = 'Clear';
  return { cat: m[0], label };
}

/* ---------- Backgrounds ---------- */
const THEMES = {
  clear:'linear-gradient(180deg,#1766d1 0%,#3f9bea 55%,#8ec9f7 100%)',
  partly:'linear-gradient(180deg,#2a5fb5 0%,#5a93d4 55%,#9dc1e6 100%)',
  cloud:'linear-gradient(180deg,#38465c 0%,#5a6d86 55%,#8396ad 100%)',
  fog:'linear-gradient(180deg,#46535f 0%,#76868f 55%,#a3afb7 100%)',
  rain:'linear-gradient(180deg,#0a1731 0%,#16305a 55%,#24497f 100%)',
  storm:'linear-gradient(180deg,#080d1f 0%,#1a2347 55%,#2d3260 100%)',
  snow:'linear-gradient(180deg,#4b6d99 0%,#86a7cc 55%,#c4d9ee 100%)',
  night:'linear-gradient(180deg,#030816 0%,#0b1a3d 55%,#162c5e 100%)'
};
Object.entries(THEMES).forEach(([k, v]) => { const d = document.createElement('div'); d.className = 'bg-layer'; d.id = 'bg-' + k; d.style.background = v; $('#bgs').appendChild(d); });
(() => { let h = ''; for (let i = 0; i < 90; i++) h += `<i style="left:${Math.random()*100}%;top:${Math.random()*70}%;animation-delay:${(Math.random()*4).toFixed(1)}s;transform:scale(${1+Math.random()*1.4})"></i>`; $('#stars').innerHTML = h; })();
function setTheme(cat, day){
  const key = !day && ['clear','partly','cloud','fog'].includes(cat) ? 'night' : cat;
  $$('.bg-layer').forEach(l => l.classList.toggle('on', l.id === 'bg-' + key));
  $('#stars').classList.toggle('on', !day && ['clear','partly'].includes(cat));
  document.documentElement.style.background = THEMES[key].match(/#[0-9a-f]{6}/i)[0];
}

/* ---------- State ---------- */
const DEFAULTS = [
  {name:'Islamabad',country:'Pakistan',lat:33.6844,lon:73.0479},
  {name:'London',country:'United Kingdom',lat:51.5072,lon:-0.1276},
  {name:'New York',country:'United States',lat:40.7128,lon:-74.006},
  {name:'Tokyo',country:'Japan',lat:35.6762,lon:139.6503}
];
const S = {
  unit: store.get('wx.unit', 'c'), h24: store.get('wx.h24', false),
  saved: store.get('wx.saved', DEFAULTS), place: store.get('wx.place', DEFAULTS[0]), data: null
};
const T = c => Math.round(S.unit === 'f' ? c * 9 / 5 + 32 : c);
const WS = k => S.unit === 'f' ? Math.round(k * 0.621371) + ' mph' : Math.round(k) + ' km/h';
const fmtTime = iso => {
  let h = +iso.slice(11, 13); const m = iso.slice(14, 16);
  if (S.h24) return String(h).padStart(2, '0') + ':' + m;
  const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + m + ' ' + ap;
};
const fmtHour = iso => { let h = +iso.slice(11, 13); if (S.h24) return String(h).padStart(2, '0'); return (h % 12 || 12) + ' ' + (h >= 12 ? 'PM' : 'AM'); };
const dparse = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));

/* ---------- Open-Meteo APIs ---------- */
const OM = {
  geo: 'https://geocoding-api.open-meteo.com/v1/search',
  forecast: 'https://api.open-meteo.com/v1/forecast',
  air: 'https://air-quality-api.open-meteo.com/v1/air-quality'
};

async function getJSON(url){
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function geocode(name, n = 5){
  const params = new URLSearchParams({ name, count: String(n), language: 'en', format: 'json' });
  const j = await getJSON(`${OM.geo}?${params.toString()}`);
  return (j.results || []).map(r => ({
    name: r.name,
    country: r.country || '',
    admin: r.admin1 || '',
    lat: Number(r.latitude),
    lon: Number(r.longitude)
  }));
}
function fcURL(p, cur){
  const params = new URLSearchParams({
    latitude: String(p.lat),
    longitude: String(p.lon),
    timezone: 'auto',
    forecast_days: '7'
  });
  if (cur) {
    params.set('current', 'temperature_2m,weather_code,is_day');
  } else {
    params.set('current', 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m');
    params.set('hourly', 'temperature_2m,weather_code,precipitation_probability,is_day,visibility,uv_index');
    params.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max');
  }
  return `${OM.forecast}?${params.toString()}`;
}
function aqURL(p){
  const params = new URLSearchParams({
    latitude: String(p.lat),
    longitude: String(p.lon),
    current: 'us_aqi,pm2_5'
  });
  return `${OM.air}?${params.toString()}`;
}

/* ---------- Load & render ---------- */
const loader = $('#loader');
const showLoader = () => { loader.style.opacity = 1; loader.style.pointerEvents = 'auto'; loader.hidden = false; };
const hideLoader = () => { loader.style.opacity = 0; loader.style.pointerEvents = 'none'; };
function showError(msg){ $('#errmsg').textContent = msg; $('#err').classList.remove('hidden'); }
const clearError = () => $('#err').classList.add('hidden');

async function load(place){
  showLoader(); clearError();
  try {
    const [w, aq] = await Promise.all([
      getJSON(fcURL(place)),
      getJSON(aqURL(place)).catch(() => null)
    ]);
    S.place = { ...place, lat: Number(place.lat), lon: Number(place.lon) };
    store.set('wx.place', S.place);
    S.data = { w, aq: aq && aq.current ? aq.current : null, at: new Date() };
    render();
  } catch (e) {
    showError('Weather data could not be loaded. Check your connection and try again.');
  } finally { setTimeout(hideLoader, 250); }
}

function tween(el, to){
  const from = parseFloat(el.dataset.v); el.dataset.v = to;
  if (isNaN(from) || from === to) { el.textContent = to; return; }
  const t0 = performance.now(), dur = 700;
  (function step(t){ const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); })(t0);
}

const uvLabel = u => u < 3 ? 'Low' : u < 6 ? 'Moderate' : u < 8 ? 'High' : u < 11 ? 'Very high' : 'Extreme';
const aqLabel = a => a <= 50 ? 'Good' : a <= 100 ? 'Moderate' : a <= 150 ? 'Unhealthy for sensitive groups' : a <= 200 ? 'Unhealthy' : a <= 300 ? 'Very unhealthy' : 'Hazardous';
const compass = d => ['N','NE','E','SE','S','SW','W','NW'][Math.round(d / 45) % 8];

function render(){
  const { w, aq } = S.data, c = w.current, h = w.hourly, d = w.daily;
  const day = !!c.is_day, cur = info(c.weather_code, day);
  setTheme(cur.cat, day);

  $('#city').textContent = S.place.name;
  const dt = new Date(+c.time.slice(0, 4), +c.time.slice(5, 7) - 1, +c.time.slice(8, 10));
  $('#date').textContent = dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  tween($('#temp'), T(c.temperature_2m));
  $('#deg').innerHTML = '&deg;';
  $('#cond').textContent = cur.label;
  $('#hl').textContent = `H: ${T(d.temperature_2m_max[0])}°  L: ${T(d.temperature_2m_min[0])}°`;
  $('#hero').innerHTML = wx(cur.cat, day, 288).replace('width="288" height="288"', 'width="100%" height="100%"');

  const idx = Math.max(0, h.time.findIndex(t => t.slice(0, 13) === c.time.slice(0, 13)));
  let hh = '';
  for (let i = idx; i < Math.min(idx + 25, h.time.length); i++) {
    const inf = info(h.weather_code[i], h.is_day[i]), p = h.precipitation_probability[i];
    hh += `<div class="snap shrink-0 w-[72px] rounded-2xl py-3 flex flex-col items-center gap-2 transition hover:bg-white/10 ${i === idx ? 'bg-white/15' : ''}">
      <span class="text-[13px] ${i === idx ? 'font-semibold' : 'text-white/75'}">${i === idx ? 'Now' : fmtHour(h.time[i])}</span>
      ${wx(inf.cat, h.is_day[i], 36)}
      <span class="text-[17px] font-medium">${T(h.temperature_2m[i])}&deg;</span>
      <span class="text-[11px] h-3 font-medium text-sky-200">${p >= 20 && ['rain','snow','storm'].includes(inf.cat) ? p + '%' : ''}</span></div>`;
  }
  $('#hourly').innerHTML = hh; $('#hourly').scrollLeft = 0;

  const mins = d.temperature_2m_min, maxs = d.temperature_2m_max, lo = Math.min(...mins), hi = Math.max(...maxs), span = hi - lo || 1;
  $('#daily').innerHTML = d.time.map((t, i) => {
    const inf = info(d.weather_code[i], 1), l = (mins[i] - lo) / span * 100, wd = (maxs[i] - mins[i]) / span * 100;
    const dot = i === 0 ? `<span class="absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white ring-2 ring-white/40" style="left:calc(${Math.min(100, Math.max(0, (c.temperature_2m - mins[0]) / ((maxs[0] - mins[0]) || 1) * 100))}% - 5px)"></span>` : '';
    const p = d.precipitation_probability_max[i];
    return `<div class="flex items-center gap-3 sm:gap-4 py-3 rounded-xl transition hover:bg-white/5 px-1">
      <span class="w-14 sm:w-20 text-[15px] font-medium">${i === 0 ? 'Today' : dparse(t).toLocaleDateString('en-US', { weekday: 'short' })}</span>
      <span class="w-10 flex flex-col items-center">${wx(inf.cat, 1, 30)}<span class="text-[10px] h-3 text-sky-200 font-medium">${p >= 30 && ['rain','snow','storm'].includes(inf.cat) ? p + '%' : ''}</span></span>
      <span class="w-9 text-right text-white/60 text-[15px]">${T(mins[i])}&deg;</span>
      <div class="relative flex-1 h-1.5 rounded-full bg-black/20"><div class="absolute h-full rounded-full" style="left:${l}%;width:${Math.max(wd, 6)}%;background:linear-gradient(90deg,#5ec8f5,#9be28a 50%,#ffc94d 80%,#ff8a4c)"></div>${dot}</div>
      <span class="w-9 text-[15px] font-medium">${T(maxs[i])}&deg;</span></div>`;
  }).join('');

  const uv = Math.round((h.uv_index[idx] ?? d.uv_index_max[0]) * 10) / 10, vis = (h.visibility[idx] ?? 10000) / 1000;
  const feel = c.apparent_temperature - c.temperature_2m;
  const hum = c.relative_humidity_2m, pr = Math.round(c.pressure_msl);
  const aqi = aq && aq.us_aqi != null ? Math.round(aq.us_aqi) : null;
  const card = (icon, title, val, sub) => `<div class="glass glass-hover rounded-3xl p-4 min-h-[128px] flex flex-col">
    <div class="flex items-center gap-2 text-white/65 text-[13px] font-medium">${ic(icon, 16)}<span>${title}</span></div>
    <p class="mt-2 text-[30px] font-light tracking-tight leading-none">${val}</p><p class="mt-auto pt-2 text-[12px] text-white/70 leading-snug">${sub}</p></div>`;
  $('#cards').innerHTML =
    card('thermo', 'Feels like', T(c.apparent_temperature) + '&deg;', Math.abs(feel) < 1.5 ? 'Similar to the actual temperature' : feel > 0 ? 'Feels warmer because of humidity' : 'Feels cooler because of wind') +
    card('drops', 'Humidity', hum + '%', hum < 30 ? 'Dry air' : hum < 60 ? 'Comfortable' : 'Humid') +
    card('wind', 'Wind', `<span class="text-[26px]">${WS(c.wind_speed_10m)}</span>`, `From the ${compass(c.wind_direction_10m)}`) +
    card('sun', 'UV index', uv, uvLabel(uv)) +
    card('eye', 'Visibility', S.unit === 'f' ? Math.round(vis * 0.621) + ' mi' : Math.round(vis) + ' km', vis >= 10 ? 'Clear view' : vis >= 4 ? 'Reduced by haze' : 'Poor visibility') +
    card('gauge', 'Pressure', pr + '<span class="text-sm text-white/60 ml-1">hPa</span>', pr < 1000 ? 'Low' : pr > 1020 ? 'High' : 'Steady') +
    `<div class="glass glass-hover rounded-3xl p-4 min-h-[128px] flex flex-col">
      <div class="flex items-center gap-2 text-white/65 text-[13px] font-medium">${ic('sunrise', 16)}<span>Sun</span></div>
      <div class="mt-2 space-y-1.5 text-[15px]"><div class="flex items-center justify-between"><span class="flex items-center gap-1.5 text-white/70">${ic('sunrise', 15)}Rise</span><b class="font-medium">${fmtTime(d.sunrise[0])}</b></div>
      <div class="flex items-center justify-between"><span class="flex items-center gap-1.5 text-white/70">${ic('sunset', 15)}Set</span><b class="font-medium">${fmtTime(d.sunset[0])}</b></div></div></div>` +
    card('leaf', 'Air quality', aqi ?? '--', aqi != null ? aqLabel(aqi) : 'Not available here');

  $('#content').classList.remove('opacity-0');
  const sv = S.saved.some(p => p.name === S.place.name && Math.abs(p.lat - S.place.lat) < .05);
  $('#pin').innerHTML = ic('pin', 20, sv ? 'fill="currentColor" fill-opacity=".9"' : '');
  $('#pin').setAttribute('aria-label', sv ? 'Remove from locations' : 'Save this location');
  $('#updated').textContent = 'Updated ' + S.data.at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  updateMap();
}

/* ---------- Search ---------- */
let sTimer;
const q = $('#q'), sug = $('#sug');
function hideSug(){ sug.classList.add('hidden'); }
q.addEventListener('input', () => {
  $('#qclear').classList.toggle('hidden', !q.value);
  clearTimeout(sTimer);
  if (q.value.trim().length < 2) return hideSug();
  sTimer = setTimeout(async () => {
    try {
      const r = await geocode(q.value.trim());
      sug.innerHTML = r.length ? r.map((p, i) => `<button data-i="${i}" class="w-full text-left px-4 py-3 hover:bg-white/10 transition flex items-center gap-3 border-b border-white/5 last:border-0"><span class="text-white/60">${ic('pin', 16)}</span><span><span class="font-medium">${esc(p.name)}</span><span class="block text-xs text-white/60">${esc([p.admin, p.country].filter(Boolean).join(', '))}</span></span></button>`).join('')
        : '<p class="px-4 py-3 text-sm text-white/70">No matching cities found.</p>';
      sug.classList.remove('hidden');
      sug._r = r;
    } catch { hideSug(); }
  }, 280);
});
sug.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) pick(sug._r[+b.dataset.i]); });
function pick(p){ q.value = ''; $('#qclear').classList.add('hidden'); hideSug(); go('weather'); load(p); }
q.addEventListener('keydown', async e => {
  if (e.key !== 'Enter' || !q.value.trim()) return;
  clearTimeout(sTimer);
  try {
    const r = await geocode(q.value.trim(), 1);
    if (!r.length) { hideSug(); return showError(`No results for “${q.value.trim()}”. Check the spelling or try a nearby city.`); }
    pick(r[0]);
  } catch { showError('Search is unavailable right now. Check your connection and try again.'); }
});
$('#qclear').onclick = () => { q.value = ''; hideSug(); $('#qclear').classList.add('hidden'); q.focus(); };
document.addEventListener('click', e => { if (!e.target.closest('#sug') && e.target !== q) hideSug(); });

/* ---------- Geolocation ---------- */
function locate(){
  if (!navigator.geolocation) return showError('Location is not supported in this browser. Search for a city instead.');
  showLoader();
  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = Number(pos.coords.latitude.toFixed(4));
    const lon = Number(pos.coords.longitude.toFixed(4));
    const label = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
    go('weather');
    load({ name: label, country: '', lat, lon });
  }, err => {
    hideLoader();
    showError(err.code === 1 ? 'Location permission was denied. Allow access in your browser settings or search for a city.' : 'Your location could not be determined. Try again or search for a city.');
  }, { timeout: 12000, maximumAge: 300000 });
}
$('#locate').onclick = () => { go('weather'); locate(); };
$('#retry').onclick = () => load(S.place);

/* ---------- Saved locations ---------- */
function togglePin(){
  const i = S.saved.findIndex(p => p.name === S.place.name && Math.abs(p.lat - S.place.lat) < .05);
  if (i >= 0) S.saved.splice(i, 1); else S.saved.push(S.place);
  store.set('wx.saved', S.saved); if (S.data) render();
}
$('#pin').onclick = togglePin;
$('#addcur').onclick = () => { if (!S.saved.some(p => p.name === S.place.name)) { S.saved.push(S.place); store.set('wx.saved', S.saved); } renderLocs(); };
$('#reset').onclick = () => { S.saved = [...DEFAULTS]; store.set('wx.saved', S.saved); renderLocs(); if (S.data) render(); };

async function renderLocs(){
  const box = $('#locs');
  if (!S.saved.length) { box.innerHTML = '<p class="text-white/70 text-sm">No saved locations. Search for a city and tap the pin to save it.</p>'; return; }
  box.innerHTML = S.saved.map((p, i) => `<div class="relative"><button data-open="${i}" class="glass glass-hover w-full rounded-3xl p-5 text-left flex items-center justify-between gap-3 h-[104px]">
    <div class="min-w-0"><p class="text-xl font-medium truncate">${esc(p.name)}</p><p class="text-sm text-white/65 truncate">${esc(p.country)}</p><p class="loc-c text-sm text-white/80 mt-2 h-4"><span class="shimmer inline-block h-3 w-20 rounded"></span></p></div>
    <div class="flex items-center gap-3"><span class="loc-i"></span><span class="loc-t text-4xl font-extralight w-16 text-right"></span></div></button>
    <button data-del="${i}" class="absolute top-2.5 right-2.5 h-7 w-7 rounded-full grid place-items-center text-white/50 hover:text-white hover:bg-white/15 transition" aria-label="Remove ${esc(p.name)}">${ic('x', 14)}</button></div>`).join('');
  const rows = $$('#locs > div');
  S.saved.forEach(async (p, i) => {
    try {
      const j = await getJSON(fcURL(p, true)), inf = info(j.current.weather_code, j.current.is_day);
      rows[i].querySelector('.loc-c').textContent = inf.label;
      rows[i].querySelector('.loc-i').innerHTML = wx(inf.cat, j.current.is_day, 40);
      rows[i].querySelector('.loc-t').innerHTML = T(j.current.temperature_2m) + '&deg;';
    } catch { rows[i] && (rows[i].querySelector('.loc-c').textContent = 'Unavailable'); }
  });
}
$('#locs').addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), d = e.target.closest('[data-del]');
  if (d) { S.saved.splice(+d.dataset.del, 1); store.set('wx.saved', S.saved); renderLocs(); if (S.data) render(); }
  else if (o) { go('weather'); load(S.saved[+o.dataset.open]); }
});

/* ---------- Map / Coordinates Link ---------- */
function updateMap(){
  const lat = Number(S.place.lat) || 0;
  const lon = Number(S.place.lon) || 0;
  const fullName = `${S.place.name}${S.place.country ? ', ' + S.place.country : ''}`;
  $('#mapplace').textContent = fullName;
  $('#mapcoords').textContent = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  $('#maplat').textContent = `${lat.toFixed(4)}°`;
  $('#maplon').textContent = `${lon.toFixed(4)}°`;
  $('#mapsub').textContent = `${fullName} • ${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  $('#maplink').href = `https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat)}&mlon=${encodeURIComponent(lon)}#map=11/${encodeURIComponent(lat)}/${encodeURIComponent(lon)}`;
}
$('#mapback').onclick = () => go('weather');

/* ---------- Settings ---------- */
function syncSettings(){
  $$('[data-unit]').forEach(b => b.classList.toggle('on', b.dataset.unit === S.unit));
  $('#t24').classList.toggle('on', S.h24); $('#t24').setAttribute('aria-checked', S.h24);
}
$$('[data-unit]').forEach(b => b.onclick = () => { S.unit = b.dataset.unit; store.set('wx.unit', S.unit); syncSettings(); if (S.data) render(); });
$('#t24').onclick = () => { S.h24 = !S.h24; store.set('wx.h24', S.h24); syncSettings(); if (S.data) render(); };
$('#refresh').onclick = () => { go('weather'); load(S.place); };

/* ---------- Navigation ---------- */
function go(v){
  $$('.view').forEach(e => e.classList.toggle('active', e.id === 'v-' + v));
  $$('.nav').forEach(b => { const on = b.dataset.view === v; b.classList.toggle('bg-white/20', on); b.classList.toggle('text-white', on); b.classList.toggle('text-white/55', !on); });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (v === 'locs') renderLocs();
}
$$('.nav').forEach(b => b.onclick = () => go(b.dataset.view));

/* ---------- Init ---------- */
hydrate(); syncSettings(); go('weather'); load(S.place);
