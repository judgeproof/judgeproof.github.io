/* Event switcher (temporary until the landing page): each event pack registers itself in
   PFL_EVENTS, and the chosen one is swapped into the PFL_* globals the app already reads.
   Loads after every data file and before storage.js. Progress is saved per event (see storage.js). */
window.PFL_EVENTS = window.PFL_EVENTS || {};
(function () {
  var E = PFL_EVENTS;
  E.pfl = {
    id: 'pfl', code: 'PFL', name: 'Personal Financial Literacy', area: 'Personal finance topics',
    blurb: 'Practice Personal Financial Literacy role-plays like the real event, then lock in the concepts.',
    exam: 'the online PFL exam',
    topics: window.PFL_TOPICS, flashcards: window.PFL_FLASHCARDS, scenarios: window.PFL_SCENARIOS,
    quizzes: window.PFL_QUIZZES, guides: window.PFL_GUIDES, glossary: window.PFL_GLOSSARY, openers: window.PFL_JUDGE_OPENERS, look: window.PFL_LOOK || {}, blueprint: window.PFL_BLUEPRINT
  };
  var TAG = { pfl: 'Finance', pfn: 'Finance', pbm: 'Business Management', pht: 'Hospitality', pmk: 'Marketing' };
  var SHORT = { 'Business Management & Administration': 'Business Management', 'Hospitality & Tourism': 'Hospitality' };
  function tagOf(e) { return e.cluster ? (SHORT[e.cluster] || e.cluster) : TAG[e.id]; }
  var ORDER = ['pfl', 'pbm', 'pen', 'pfn', 'pht', 'pmk', 'act', 'bfs', 'hrm', 'ent', 'hlm', 'qsrm', 'rfsm', 'aam', 'asm', 'bsm', 'fms', 'mcs', 'rms', 'sem', 'bltdm', 'btdm', 'etdm', 'ftdm', 'htdm', 'mtdm', 'stdm', 'ttdm', 'ji', 'sell'];
  ['pbm', 'pfn', 'pht', 'pmk'].forEach(function (k) { if (E[k] && !E[k].group) E[k].group = 'Principles'; });
  E.pfl.group = 'Personal finance';
  var id = null;
  try { id = JSON.parse(localStorage.getItem('pfl.event')); } catch (e) {}
  if (!E[id]) id = 'pfl';
  var ev = E[id];
  /* Packs can skip a glossary: it is built from their flashcards and guide vocabulary. */
  if (!ev.glossary) {
    var seen = {}, g = [];
    function add(t, d) { var k = t.toLowerCase(); if (!seen[k]) { seen[k] = 1; g.push([t, d]); } }
    ev.flashcards.forEach(function (f) { add(f.term, f.def); });
    Object.keys(ev.guides).forEach(function (k) { ev.guides[k].vocab.forEach(function (v) { add(v[0], v[1]); }); });
    ev.glossary = g;
  }
  /* New packs were written with the answer often in slot B; rotate options by a fixed amount
     per question so answers spread across A-D (stable, so Mistake review stays consistent). */
  if (ev.id !== 'pfl') {
    Object.keys(ev.quizzes).forEach(function (k) {
      ev.quizzes[k].forEach(function (q, i) {
        var n = q.o.length, r = (i * 3 + k.length) % n;
        if (!r) return;
        q.o = q.o.slice(r).concat(q.o.slice(0, r));
        q.a = (q.a - r + n) % n;
      });
    });
  }
  window.PFL_TOPICS = ev.topics;
  window.PFL_FLASHCARDS = ev.flashcards;
  window.PFL_SCENARIOS = ev.scenarios;
  window.PFL_QUIZZES = ev.quizzes;
  window.PFL_GUIDES = ev.guides;
  window.PFL_GLOSSARY = ev.glossary;
  window.PFL_JUDGE_OPENERS = ev.openers || {};
  ev.list = ORDER.filter(function (k) { return E[k]; }).map(function (k) { return E[k]; });
  window.EVENT = ev;

  /* Header: brand shows the event code, with a caret menu to switch. */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var caret = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5 12 15l5.5-5.5"/></svg>';
  var check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var n = 0;
  function build(brand) {
    var label = brand.querySelector('span:not(.brand-mark)');
    if (label) label.innerHTML = 'GlassReady <small class="brand-ev">' + esc(ev.code) + '</small>';
    brand.setAttribute('aria-label', 'GlassReady, ' + ev.code + ' dashboard');
    var i = n++;
    var wrap = document.createElement('div');
    wrap.className = 'ev-switch' + (brand.closest('.sidebar') ? ' sb-label' : '');
    wrap.innerHTML = '<button type="button" class="ev-btn" aria-haspopup="true" aria-expanded="false" aria-controls="evMenu' + i + '" title="Switch event">' + caret + '<span class="sr-only">Switch event</span></button>' +
      '<div class="ev-menu" id="evMenu' + i + '" role="menu" hidden><p class="ev-title">Choose your event</p>' +
      ev.list.map(function (e, j) {
        var head = (j === 0 || ev.list[j - 1].group !== e.group) ? '<p class="ev-head">' + esc(e.group) + '</p>' : '';
        return head + '<button type="button" role="menuitemradio" aria-checked="' + (e.id === ev.id) + '" data-ev="' + e.id + '"><span class="ev-code">' + esc(e.code) + '</span><span class="ev-name">' + esc(e.name) + (tagOf(e) ? '<small class="ev-tag">' + esc(tagOf(e)) + '</small>' : '') + '</span>' + (e.id === ev.id ? check : '') + '</button>';
      }).join('') + '</div>';
    brand.parentNode.insertBefore(wrap, brand.nextSibling);
    var btn = wrap.querySelector('.ev-btn'), menu = wrap.querySelector('.ev-menu');
    function open(on) { menu.hidden = !on; btn.setAttribute('aria-expanded', String(on)); if (on) { var c = menu.querySelector('[aria-checked="true"]'); if (c) c.focus(); } }
    btn.addEventListener('click', function (e) { e.stopPropagation(); open(menu.hidden); });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ev]'); if (!b) return;
      var to = b.getAttribute('data-ev');
      open(false);
      if (to === ev.id) return;
      try { localStorage.setItem('pfl.event', JSON.stringify(to)); } catch (err) {}
      location.hash = '#/';
      location.reload();
    });
    menu.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(menu.querySelectorAll('[data-ev]')), k = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(k + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Escape') { open(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) open(false); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.topbar .brand, .sb-top .brand'), build);
})();
