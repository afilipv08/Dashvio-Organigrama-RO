'use strict';
/* ================= Dashivo Organigrame · core ================= */
const SECTIONS = window.__SECTIONS__, META = window.__META__;
const GRP = { top: 'Conducere (CEO, C-level, directori)', mgr: 'Manageri', spec: 'Specialiști și ingineri', oper: 'Execuție / junior' };
const GRP_S = { top: 'Conducere', mgr: 'Manageri', spec: 'Specialiști', oper: 'Execuție' };
const GRP_C = { top: '#c8000a', mgr: '#d9703f', spec: '#2f6fb8', oper: '#8c8082' };

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'checked' || k === 'value' || k === 'disabled') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  (function add(list) { for (const c of list) { if (c == null || c === false) continue; if (Array.isArray(c)) add(c); else e.append(c.nodeType ? c : document.createTextNode(String(c))); } })(kids);
  return e;
}
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  cloud: '<path d="M7 18a4 4 0 01-.5-8A6 6 0 0118 11a3.5 3.5 0 01-.5 7z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 100 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3a1.5 1.5 0 011-2.7H17a5 5 0 005-5c0-5-4.5-9-10-9z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M17 4.5a3.5 3.5 0 010 7M22 20c0-2.6-1.7-4.6-4.5-5.5"/>',
  tree: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',
  right: '<path d="M9 5l7 7-7 7"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  cog2: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'
};
function ic(name, size) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICONS[name] || '';
  if (size) { s.style.width = size + 'px'; s.style.height = size + 'px'; }
  return s;
}

/* ---- stare (localStorage cu fallback în memorie) ---- */
const KEY = 'dashivo-organigrame-v1';
const DEF = () => ({ v: 1, theme: 'dashivo', mode: 'net', cur: 'RON', nf: 0.585, cam: 0.0225, fx: 5.25, hc: {}, raise: { top: 0, mgr: 0, spec: 0, oper: 0 }, open: {}, dept: {} });
let memStore = null, S = DEF();
function loadState() {
  let raw = null; try { raw = localStorage.getItem(KEY); } catch (e) { raw = memStore; }
  if (raw) { try { S = Object.assign(DEF(), JSON.parse(raw)); S.raise = Object.assign(DEF().raise, S.raise); } catch (e) { S = DEF(); } }
}
let saveT = null;
function save() { clearTimeout(saveT); saveT = setTimeout(() => { const s = JSON.stringify(S); try { localStorage.setItem(KEY, s); } catch (e) { memStore = s; } }, 120); }

/* ---- calcule ---- */
const secBy = id => SECTIONS.find(s => s.id === id);
const hcOf = (s, p) => { const v = S.hc[s.id + ':' + p.id]; return v == null ? p.hc : v; };
const midOf = p => (p.min + p.max) / 2 * 1000;           /* RON brut / lună */
const conv = v => { let x = S.mode === 'net' ? v * S.nf : v; if (S.cur === 'EUR') x /= S.fx; return x; };
const nfmt = n => Math.round(n).toLocaleString('ro-RO');
const fmtK = v => { const x = conv(v * 1000) / 1000; const t = (S.cur === 'EUR' ? x.toFixed(2) : x.toFixed(1)).replace('.', ','); return t.replace(/,00$|,0$/, '') + 'k'; };
const rng = p => fmtK(p.min) + '–' + fmtK(p.max);
const fmtN = v => nfmt(S.cur === 'EUR' ? Math.round(conv(v) / 10) * 10 : Math.round(conv(v) / 50) * 50);
const fmtM = v => { const x = conv(v); return x >= 1e6 ? (x / 1e6).toFixed(2).replace('.', ',') + ' mil.' : nfmt(Math.round(x / 1000) * 1000); };
const unit = () => S.cur + ' ' + (S.mode === 'net' ? 'net' : 'brut') + ' / lună';

function stats(s, withRaise) {
  const r = { hc: 0, gross: 0, dept: {}, grp: {} };
  Object.keys(GRP).forEach(g => r.grp[g] = { hc: 0, gross: 0 });
  s.depts.forEach(d => r.dept[d] = { hc: 0, gross: 0 });
  s.pos.forEach(p => {
    const n = hcOf(s, p), f = withRaise ? 1 + (S.raise[p.g] || 0) / 100 : 1, c = n * midOf(p) * f;
    r.hc += n; r.gross += c; r.dept[p.dept].hc += n; r.dept[p.dept].gross += c; r.grp[p.g].hc += n; r.grp[p.g].gross += c;
  });
  r.employer = r.gross * (1 + S.cam); r.avg = r.hc ? r.gross / r.hc : 0;
  return r;
}
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const go = p => { location.hash = '#/' + p; };

/* ---- piese de interfață ---- */
function impact(...t) { return h('div', { class: 'impact' }, ic('info', 16), h('div', {}, h('b', {}, 'Impact: '), t)); }
function tools(extra) {
  const seg = (key, opts) => h('div', { class: 'seg', role: 'group' }, opts.map(([v, l]) => h('button', { class: S[key] === v ? 'on' : '', onclick: () => { S[key] = v; save(); render(); } }, l)));
  return h('div', { class: 'row tools-row' }, seg('mode', [['net', 'Net'], ['brut', 'Brut']]), seg('cur', [['RON', 'RON'], ['EUR', 'EUR']]), extra, h('span', { class: 'muted small' }, unit()));
}
function bar(p, color) { return h('div', { class: 'pbar' }, h('i', { style: { width: Math.max(2, Math.min(100, p)) + '%', background: color || null } })); }
function kpi(l, v, s, hot) { return h('div', { class: 'card kpi' + (hot ? ' hot' : '') }, h('div', { class: 'l' }, l), h('div', { class: 'v' }, v), h('div', { class: 's' }, s)); }
