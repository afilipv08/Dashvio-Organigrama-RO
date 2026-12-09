'use strict';
/* ================= Pornire: router · meniu · teme ================= */
const THEMES = [{ id: 'dashivo', name: 'Dashivo Red', desc: 'Meniu roșu · carduri albe' }, { id: 'midnight', name: 'Midnight Orange', desc: 'Albastru închis · portocaliu' }, { id: 'cream', name: 'Cream Pastel', desc: 'Crem cald · meniu negru' }];
function applyTheme(id) {
  const t = THEMES.find(x => x.id === id) || THEMES[0]; S.theme = t.id; document.documentElement.dataset.theme = t.id; save();
  const mc = $('meta[name=theme-color]'); if (mc) mc.content = { dashivo: '#c8000a', midnight: '#0f0e0f', cream: '#1d1b19' }[t.id];
}
const SUBS = [['', 'table', 'Prezentare'], ['org', 'tree', 'Organigramă'], ['grila', 'table', 'Grila salarială'], ['cost', 'calc', 'Cost și scenarii']];
function parseRoute() { const p = location.hash.replace(/^#\/?/, '').split('?')[0].split('/'); return p[0] === 's' && secBy(p[1]) ? { page: 's', sec: secBy(p[1]), sub: p[2] || '' } : { page: p[0] || '' }; }

function buildShell() {
  const side = $('#side'), nav = h('nav', { class: 'nav', 'aria-label': 'Navigare' });
  nav.append(h('a', { href: '#/', 'data-k': 'home', onclick: closeSide }, ic('home'), h('span', {}, 'Toate secțiunile')), h('div', { class: 'nav-g' }, 'SECȚIUNI'));
  SECTIONS.forEach((s, i) => {
    if (i === 1) nav.append(h('div', { class: 'nav-g' }, 'INDUSTRIA IT'));
    nav.append(h('a', { href: '#/s/' + s.id, 'data-k': 's:' + s.id, onclick: closeSide }, ic(s.icon), h('span', {}, s.name)),
      h('div', { class: 'subnav', id: 'sub-' + s.id }, SUBS.map(([r, , l]) => h('a', { href: '#/s/' + s.id + (r ? '/' + r : ''), 'data-r': r, onclick: closeSide }, h('span', {}, l)))));
  });
  nav.append(h('div', { class: 'nav-g' }, 'SISTEM'), h('a', { href: '#/setari', 'data-k': 'setari', onclick: closeSide }, ic('cog2'), h('span', {}, 'Setări')));
  side.replaceChildren(h('button', { class: 'ico-btn side-close', 'aria-label': 'Închide meniul', onclick: closeSide }, ic('x')),
    h('div', { class: 'brand' }, h('div', { class: 'brand-logo' }, h('img', { src: window.__LOGO__, alt: 'Dashivo' })), h('div', { class: 'brand-app' }, 'ORGANIGRAME')), nav,
    h('div', { class: 'side-foot' }, 'DASHIVO', h('br'), 'ORGANIGRAME · v' + META.version));
  const pop = h('div', { class: 'pop', id: 'theme-pop' });
  const drawPop = () => pop.replaceChildren(h('div', { class: 'pop-t' }, 'Alege designul'), THEMES.map(t => h('button', { class: 'ti' + (S.theme === t.id ? ' on' : ''), onclick: () => { applyTheme(t.id); drawPop(); pop.classList.remove('on'); } }, h('b', {}, t.name), h('small', {}, t.desc))));
  $('#top').replaceChildren(h('button', { class: 'ico-btn burger', id: 'side-toggle', 'aria-label': 'Meniu', onclick: toggleSide }, ic('menu')),
    h('div', { class: 'ttl' }, h('h1', { id: 'ttl-h' }), h('p', { id: 'ttl-p' })),
    h('div', { class: 'theme-wrap' }, h('button', { class: 'ico-btn', 'aria-label': 'Alege designul', onclick: e => { e.stopPropagation(); drawPop(); pop.classList.toggle('on'); } }, ic('palette')), pop));
  document.addEventListener('click', e => { if (!e.target.closest('.theme-wrap')) pop.classList.remove('on'); });
}
const isMobile = () => innerWidth <= 960;
function closeSide() { $('#side').classList.remove('on'); $('#back').classList.remove('on'); }
function toggleSide() { if (isMobile()) { $('#side').classList.toggle('on'); $('#back').classList.toggle('on', $('#side').classList.contains('on')); } else document.body.classList.toggle('side-hidden'); }

function render() {
  const r = parseRoute(); let res;
  try {
    if (r.page === 's') res = { '': pageOverview, org: pageOrg, grila: pageGrid, cost: pageCost }[r.sub]?.(r.sec) || pageOverview(r.sec);
    else if (r.page === 'setari') res = pageSettings();
    else res = pageHome();
  } catch (e) { console.error(e); res = { title: 'Eroare', sub: '', el: h('div', { class: 'page' }, h('div', { class: 'card' }, 'A apărut o eroare: ' + e.message)) }; }
  const y = scrollY;
  $('#view').replaceChildren(res.el); $('#ttl-h').textContent = res.title; $('#ttl-p').textContent = res.sub || '';
  document.title = res.title + ' · Dashivo Organigrame';
  const key = r.page === 's' ? 's:' + r.sec.id : r.page || 'home';
  $$('.nav > a').forEach(a => a.classList.toggle('on', a.dataset.k === key));
  $$('.subnav').forEach(el => { const open = r.page === 's' && el.id === 'sub-' + r.sec.id; el.classList.toggle('open', open); if (open) $$('a', el).forEach(a => a.classList.toggle('on', a.dataset.r === r.sub)); });
  closeSide(); if (sameHash) scrollTo(0, y);
}
let lastHash = null, sameHash = false;
addEventListener('hashchange', () => { sameHash = location.hash === lastHash; lastHash = location.hash; render(); if (!sameHash) scrollTo(0, 0); });

loadState(); applyTheme(S.theme); buildShell(); lastHash = location.hash; render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
