'use strict';
/* ================= Pagini ================= */
const gM = v => { const x = S.cur === 'EUR' ? v / S.fx : v; return x >= 1e6 ? (x / 1e6).toFixed(2).replace('.', ',') + ' mil.' : nfmt(Math.round(x / 1000) * 1000); };
const money = n => n + ' ' + S.cur;
const secHead = s => h('div', { class: 'sec-head' }, h('span', { class: 'sec-ic' }, ic(s.icon, 18)), h('div', {}, h('b', {}, s.name), h('small', {}, s.kind + ' · ' + s.size)));

/* ---------- Platformă: toate secțiunile ---------- */
function pageHome() {
  const all = SECTIONS.map(s => ({ s, st: stats(s) }));
  const maxAvg = Math.max(...all.map(x => x.st.avg));
  const hi = all.reduce((a, b) => a.st.avg > b.st.avg ? a : b), lo = all.reduce((a, b) => a.st.avg < b.st.avg ? a : b);
  const cards = all.map(({ s, st }) => h('a', { class: 'card seccard', href: '#/s/' + s.id },
    h('div', { class: 'sc-top' }, h('span', { class: 'sec-ic big' }, ic(s.icon, 22)), h('span', { class: 'chipk' }, s.kind)),
    h('h3', {}, s.name), h('p', {}, s.desc),
    h('div', { class: 'sc-m' }, h('div', {}, h('b', {}, nfmt(st.hc)), h('small', {}, 'angajați')), h('div', {}, h('b', {}, fmtK(st.avg / 1000)), h('small', {}, 'medie ' + (S.mode === 'net' ? 'net' : 'brut'))), h('div', {}, h('b', {}, s.depts.length - 1), h('small', {}, 'departamente')))));
  const cmp = h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Salariul mediu pe angajat'), h('p', {}, 'Media ponderată cu numărul de angajați, în ' + unit()))),
    [...all].sort((a, b) => b.st.avg - a.st.avg).map(({ s, st }) => h('div', { class: 'brow' }, h('span', { class: 'bl' }, s.name), bar(st.avg / maxAvg * 100, s.kind === 'IT' ? 'var(--accent)' : '#8c8082'), h('b', {}, fmtN(st.avg)))),
    impact('un angajat din ', h('b', {}, hi.s.name), ' costă în medie de ', h('b', {}, (hi.st.avg / lo.st.avg).toFixed(1).replace('.', ',') + '×'), ' mai mult decât unul din ', h('b', {}, lo.s.name), '. Diferența explică de ce în IT bugetul de personal se decide prin retenție și nivel de seniority, iar în producție prin volum (câți operatori ai pe linie).'));
  return { title: 'Organigrame pe industrii', sub: 'Platformă pe secțiuni · prima: Producție Automotive', el: h('div', { class: 'page' }, tools(), h('div', { class: 'seccards mt' }, cards), cmp) };
}

/* ---------- Secțiune: prezentare ---------- */
function pageOverview(s) {
  const st = stats(s), top = st.grp.top.hc + st.grp.mgr.hc;
  const dKeys = s.depts.filter(d => st.dept[d].hc);
  const maxD = Math.max(...dKeys.map(d => st.dept[d].gross));
  const topDept = [...dKeys].sort((a, b) => st.dept[b].gross - st.dept[a].gross)[0];
  const opers = st.grp.oper;
  const kp = h('div', { class: 'kp' },
    kpi('Angajați', nfmt(st.hc), s.depts.length - 1 + ' departamente + conducere', true),
    kpi('Masă salarială / lună', gM(S.mode === 'net' ? st.gross * S.nf : st.gross), S.mode === 'net' ? 'net, toți angajații' : 'brut, toți angajații'),
    kpi('Cost angajator / an', gM(st.employer * 12), 'brut + contribuții angajator (CAM)'),
    kpi('Salariu mediu', fmtN(st.avg), unit()),
    kpi('Conducere + manageri', pct(top, st.hc) + '%', 'un lider la ' + (top ? Math.round(st.hc / top) : '–') + ' angajați'));
  const deptCard = h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Cost pe departament'), h('p', {}, 'Cota din masa salarială și din numărul de angajați'))),
    dKeys.sort((a, b) => st.dept[b].gross - st.dept[a].gross).map(d => h('div', { class: 'drow' },
      h('div', { class: 'dn' }, h('b', {}, d), h('small', {}, nfmt(st.dept[d].hc) + ' ang. · ' + pct(st.dept[d].hc, st.hc) + '% din personal')),
      bar(st.dept[d].gross / maxD * 100), h('b', { class: 'dv' }, pct(st.dept[d].gross, st.gross) + '%'))),
    impact('departamentul ', h('b', {}, topDept), ' consumă ', h('b', {}, pct(st.dept[topDept].gross, st.gross) + '%'), ' din masa salarială cu ', h('b', {}, pct(st.dept[topDept].hc, st.hc) + '%'), ' din personal. Orice decizie de recrutare sau majorare aici mișcă cel mai mult bugetul total.'));
  const gKeys = Object.keys(GRP);
  const grpCard = h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Personal vs. cost pe nivel'), h('p', {}, 'Cât din oameni și cât din bani merge pe fiecare nivel'))),
    gKeys.map(g => h('div', { class: 'grow2' }, h('div', { class: 'gl' }, h('i', { style: { background: GRP_C[g] } }), h('b', {}, GRP_S[g])),
      h('div', { class: 'gb' }, h('small', {}, 'Personal ' + pct(st.grp[g].hc, st.hc) + '%'), bar(pct(st.grp[g].hc, st.hc), GRP_C[g]), h('small', {}, 'Cost ' + pct(st.grp[g].gross, st.gross) + '%'), bar(pct(st.grp[g].gross, st.gross), GRP_C[g])))),
    impact('nivelul ', h('b', {}, GRP_S.oper.toLowerCase()), ' are ', h('b', {}, pct(opers.hc, st.hc) + '%'), ' din oameni dar ', h('b', {}, pct(opers.gross, st.gross) + '%'), ' din cost; conducerea are ', h('b', {}, pct(st.grp.top.hc, st.hc) + '%'), ' din oameni și ', h('b', {}, pct(st.grp.top.gross, st.gross) + '%'), ' din cost. Aici vezi unde se duce efectul unei majorări procentuale generale.'));
  const nav = h('div', { class: 'row mt navrow' }, [['org', 'tree', 'Organigramă'], ['grila', 'table', 'Grila salarială'], ['cost', 'calc', 'Cost și scenarii']].map(([r, i, l]) => h('a', { class: 'btn', href: '#/s/' + s.id + '/' + r }, ic(i), l)));
  return { title: s.name, sub: s.desc, el: h('div', { class: 'page' }, tools(), h('div', { class: 'mt' }, kp), nav, deptCard, grpCard, sourcesCard(s)) };
}
function sourcesCard(s) {
  return h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Cum au fost calculate cifrele'), h('p', {}, 'Intervale orientative de piață, nu oferte reale'))),
    h('p', { class: 'small muted' }, 'Salariile sunt brute lunare, estimate din repere de piață și ajustate pentru ' + s.size + '. Netul se obține cu rata din Setări (implicit ' + (S.nf * 100).toFixed(1).replace('.', ',') + '% din brut). Numărul de angajați pe poziție este o ipoteză pe care o poți modifica în „Cost și scenarii”.'),
    h('ul', { class: 'srcs' }, s.src.map(x => h('li', {}, h('a', { href: x.u, target: '_blank', rel: 'noopener' }, x.t, ' ', ic('ext', 12))))));
}

/* ---------- Organigramă ---------- */
function pageOrg(s) {
  const kids = {}; s.pos.forEach(p => (kids[p.parent || ''] = kids[p.parent || ''] || []).push(p));
  Object.values(kids).forEach(a => a.sort((x, y) => midOf(y) - midOf(x)));
  const isOpen = (p, d) => { const v = S.open[s.id + ':' + p.id]; return v == null ? d < 2 : v; };
  const wrap = h('div', { class: 'tree' });
  function node(p, d) {
    const ch = kids[p.id] || [], open = isOpen(p, d), n = hcOf(s, p);
    const row = h('div', { class: 'nrow g-' + p.g + (ch.length ? ' has' : ''), onclick: () => { if (!ch.length) return; S.open[s.id + ':' + p.id] = !open; save(); render(); } },
      h('span', { class: 'caret' + (open ? ' on' : '') }, ch.length ? ic('right', 14) : null),
      h('div', { class: 'nt' }, h('b', {}, p.title), h('small', {}, p.dept + ' · ' + p.level + (n > 1 ? ' · ×' + nfmt(n) : ''))),
      h('div', { class: 'ns' }, h('b', {}, rng(p)), h('small', {}, n > 1 ? '≈ ' + fmtM(midOf(p) * n) + ' / lună' : '')));
    const li = h('li', {}, row);
    if (ch.length && open) li.append(h('ul', {}, ch.map(c => node(c, d + 1))));
    return li;
  }
  wrap.append(h('ul', { class: 'root' }, (kids[''] || []).map(r => node(r, 0))));
  const setAll = v => { s.pos.forEach(p => S.open[s.id + ':' + p.id] = v); save(); render(); };
  const st = stats(s), lead = st.grp.top.hc + st.grp.mgr.hc;
  const legend = h('div', { class: 'legend2' }, Object.keys(GRP).map(g => h('span', {}, h('i', { style: { background: GRP_C[g] } }), GRP_S[g])));
  const ctrl = h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => setAll(true) }, 'Extinde tot'), h('button', { class: 'btn sm ghost', onclick: () => setAll(false) }, 'Restrânge'));
  return { title: 'Organigramă · ' + s.name, sub: 'Atinge o poziție ca să deschizi nivelul de sub ea', el: h('div', { class: 'page' }, tools(ctrl), legend, h('div', { class: 'card mt treecard' }, wrap),
    impact('sunt ', h('b', {}, nfmt(lead)), ' poziții de conducere și management la ', h('b', {}, nfmt(st.hc)), ' angajați, adică un lider la ', h('b', {}, Math.round(st.hc / lead)), ' oameni. Cu cât raportul scade, crește costul de coordonare; cu cât crește, scade timpul de coaching per persoană.'), sourcesCard(s)) };
}

/* ---------- Grila salarială ---------- */
function pageGrid(s) {
  const cur = S.dept[s.id] || '', st = stats(s);
  const maxHi = Math.max(...s.pos.map(p => p.max));
  const rows = s.pos.filter(p => !cur || p.dept === cur).sort((a, b) => midOf(b) - midOf(a));
  const chips = h('div', { class: 'chips' }, [['', 'Toate']].concat(s.depts.map(d => [d, d])).map(([v, l]) => h('button', { class: 'chip' + (cur === v ? ' on' : ''), onclick: () => { S.dept[s.id] = v; save(); render(); } }, l)));
  const tbl = h('div', { class: 'tbl-wrap' }, h('table', { class: 'grid-t' },
    h('thead', {}, h('tr', {}, ['Poziție', 'Nivel', 'Min', 'Mijloc', 'Max', 'Interval', 'Ang.'].map(t => h('th', {}, t)))),
    h('tbody', {}, rows.map(p => h('tr', {}, h('td', {}, h('b', {}, p.title), h('div', { class: 'small muted' }, p.dept)), h('td', {}, h('span', { class: 'lv g-' + p.g }, p.level)),
      h('td', { class: 'num' }, fmtN(p.min * 1000)), h('td', { class: 'num' }, fmtN(midOf(p))), h('td', { class: 'num' }, fmtN(p.max * 1000)),
      h('td', { class: 'rb' }, h('div', { class: 'rtrack' }, h('i', { style: { left: p.min / maxHi * 100 + '%', width: (p.max - p.min) / maxHi * 100 + '%', background: GRP_C[p.g] } }))), h('td', { class: 'num' }, nfmt(hcOf(s, p))))))));
  const avgSpread = Math.round(s.pos.reduce((a, p) => a + (p.max / p.min - 1), 0) / s.pos.length * 100);
  const onePct = Object.keys(GRP).map(g => h('div', { class: 'op' }, h('small', {}, GRP_S[g]), h('b', {}, '+' + fmtM(st.grp[g].gross / 100)), h('small', {}, '/ lună pentru +1%')));
  return { title: 'Grila salarială · ' + s.name, sub: 'Toate pozițiile, de la cel mai bine plătit în jos', el: h('div', { class: 'page' }, tools(), chips, h('div', { class: 'mt' }, tbl),
    impact('intervalele au în medie o lățime de ', h('b', {}, avgSpread + '%'), ' între minim și maxim, deci un angajat poate crește cu atât fără promovare. Pe pozițiile unde mijlocul grilei este sub piață, ai risc de plecări; peste piață, ai cost în plus.'),
    h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Cât costă +1% pe nivel'), h('p', {}, 'La mijlocul grilei, în ' + unit().replace(' / lună', '') + ' pe lună'))), h('div', { class: 'ops' }, onePct),
      impact('o majorare de 1% doar pe nivelul ', h('b', {}, GRP_S.oper.toLowerCase()), ' costă ', h('b', {}, fmtM(st.grp.oper.gross / 100)), ' pe lună; pe conducere costă ', h('b', {}, fmtM(st.grp.top.gross / 100)), '. Folosește asta ca să alegi unde pui bugetul de salarii.'))) };
}

/* ---------- Cost și scenarii ---------- */
function pageCost(s) {
  const base = stats(s), box = h('div', { id: 'sum' });
  const refresh = () => {
    const sc = stats(s, true), d = sc.gross - base.gross, dEmp = d * (1 + S.cam) * 12;
    const best = Object.keys(GRP).map(g => [g, sc.grp[g].gross - base.grp[g].gross]).sort((a, b) => b[1] - a[1])[0];
    box.replaceChildren(h('div', { class: 'kp' },
      kpi('Masă salarială / lună', gM(S.mode === 'net' ? sc.gross * S.nf : sc.gross), S.mode === 'net' ? 'net, scenariu' : 'brut, scenariu', true),
      kpi('Diferență / lună', (d >= 0 ? '+' : '−') + gM(Math.abs(S.mode === 'net' ? d * S.nf : d)), pct(Math.abs(d), base.gross) + '% față de baza'),
      kpi('Cost angajator / an', gM(sc.employer * 12), (dEmp >= 0 ? '+' : '−') + gM(Math.abs(dEmp)) + ' față de bază'),
      kpi('Angajați', nfmt(sc.hc), sc.hc === base.hc ? 'ca în structura de bază' : (sc.hc > base.hc ? '+' : '−') + nfmt(Math.abs(sc.hc - base.hc)) + ' față de bază')),
      impact(d === 0 && sc.hc === base.hc ? 'nu ai modificat nimic încă; mută cursoarele sau schimbă numărul de angajați ca să vezi efectul în buget.' : ['scenariul mută costul anual al angajatorului cu ', h('b', {}, (dEmp >= 0 ? '+' : '−') + gM(Math.abs(dEmp)) + ' ' + S.cur), best[1] > 0 ? [', iar cea mai mare parte vine de la nivelul ', h('b', {}, GRP_S[best[0]].toLowerCase()), '.'] : '.', ' Compară cu ce câștigi în retenție sau productivitate ca să știi dacă merită.']));
  };
  const sliders = h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Majorare salarială pe nivel'), h('p', {}, 'Procent aplicat la mijlocul grilei'))),
    Object.keys(GRP).map(g => { const out = h('b', {}, (S.raise[g] || 0) + '%'); return h('div', { class: 'srow' }, h('div', { class: 'gl' }, h('i', { style: { background: GRP_C[g] } }), h('span', {}, GRP_S[g])),
      h('input', { type: 'range', class: 'range', min: 0, max: 20, step: 0.5, value: S.raise[g] || 0, 'aria-label': 'Majorare ' + GRP_S[g], oninput: e => { S.raise[g] = +e.target.value; out.textContent = S.raise[g] + '%'; save(); refresh(); } }), out); }),
    h('button', { class: 'btn sm ghost', onclick: () => { S.raise = { top: 0, mgr: 0, spec: 0, oper: 0 }; save(); render(); } }, 'Resetează majorările'));
  const hcCard = h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('div', {}, h('h3', {}, 'Structura de personal'), h('p', {}, 'Număr de angajați pe poziție (ipoteză editabilă)'))),
    s.pos.map(p => { const k = s.id + ':' + p.id; const inp = h('input', { type: 'number', class: 'in hc', min: 0, value: hcOf(s, p), 'aria-label': 'Număr ' + p.title, onchange: e => { const v = Math.max(0, Math.floor(+e.target.value || 0)); e.target.value = v; if (v === p.hc) delete S.hc[k]; else S.hc[k] = v; save(); refresh(); } });
      return h('div', { class: 'hrow' }, h('div', { class: 'ht' }, h('b', {}, p.title), h('small', {}, p.dept + ' · ' + rng(p) + ' ' + S.cur)), inp); }),
    h('button', { class: 'btn sm ghost', onclick: () => { Object.keys(S.hc).filter(k => k.startsWith(s.id + ':')).forEach(k => delete S.hc[k]); save(); render(); } }, 'Revino la structura de bază'));
  refresh();
  return { title: 'Cost și scenarii · ' + s.name, sub: 'Simulează majorări și schimbări de personal', el: h('div', { class: 'page' }, tools(), box, sliders, hcCard) };
}

/* ---------- Setări ---------- */
function pageSettings() {
  const num = (label, hint, val, step, on) => h('div', { class: 'fld' }, h('label', {}, label), h('input', { type: 'number', class: 'in', step, value: val, onchange: e => { on(+e.target.value); save(); } }), h('small', { class: 'muted' }, hint));
  return { title: 'Setări', sub: 'Ipotezele de calcul folosite în toată platforma', el: h('div', { class: 'page' },
    h('div', { class: 'card' }, h('div', { class: 'card-h' }, h('h3', {}, 'Parametri de calcul')),
      h('div', { class: 'fgrid' },
        num('Net din brut (%)', 'Standard: CAS 25% + CASS 10% + impozit 10% ≈ 58,5%. Crește-l dacă angajații au scutiri.', +(S.nf * 100).toFixed(1), 0.1, v => { if (v > 30 && v < 100) S.nf = v / 100; }),
        num('Contribuție angajator – CAM (%)', 'Implicit 2,25% din brut.', +(S.cam * 100).toFixed(2), 0.05, v => { if (v >= 0 && v < 20) S.cam = v / 100; }),
        num('Curs RON / EUR', 'Implicit 5,25. Actualizează-l la cursul zilei.', S.fx, 0.01, v => { if (v > 3 && v < 8) S.fx = v; })),
      impact('aceste trei valori mută toate sumele din platformă. Dacă schimbi cursul cu 1%, toate cifrele în EUR se mișcă cu 1%.'),
      h('div', { class: 'row mt' }, h('button', { class: 'btn danger', onclick: () => { if (confirm('Ștergi toate setările și scenariile salvate?')) { S = DEF(); save(); applyTheme(S.theme); render(); } } }, 'Resetează tot'))),
    h('div', { class: 'card mt' }, h('div', { class: 'card-h' }, h('h3', {}, 'Despre platformă')),
      h('p', { class: 'small muted' }, 'Fiecare secțiune descrie o industrie: organigramă de la CEO până la execuție, grilă salarială (net sau brut, RON sau EUR) și simulări de cost. Intervalele sunt estimări orientative construite din repere publice de piață; nu înlocuiesc un studiu salarial al angajatorului. Versiune ' + META.version + ' · actualizat ' + META.updated + '.'))) };
}
