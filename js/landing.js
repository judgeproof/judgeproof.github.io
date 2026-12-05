/* Landing page event picker. Picking an event saves it and opens the app on that event. */
(function () {
  var CL = { bm: ['Business Management', '--c-bm'], ent: ['Entrepreneurship', '--c-ent'], fin: ['Finance', '--c-fin'], hosp: ['Hospitality', '--c-hosp'], mkt: ['Marketing', '--c-mkt'], pfl: ['Personal Finance', '--c-pfl'] };
  var GROUPS = [
    ['Principles', 'First-year members', 'var(--c-hosp)'],
    ['Individual series', 'Role-play events', 'var(--blue)'],
    ['Team decision making', 'Case studies with a partner', 'var(--c-mkt)'],
    ['Personal finance', 'PFL', 'var(--c-fin)']
  ];
  // [id, code, name, group, cluster]
  var EVENTS = [
    ['pbm', 'PBM', 'Principles of Business Management', 0, 'bm'], ['pfn', 'PFN', 'Principles of Finance', 0, 'fin'],
    ['pht', 'PHT', 'Principles of Hospitality & Tourism', 0, 'hosp'], ['pmk', 'PMK', 'Principles of Marketing', 0, 'mkt'],
    ['act', 'ACT', 'Accounting Applications', 1, 'fin'], ['bfs', 'BFS', 'Business Finance', 1, 'fin'],
    ['hrm', 'HRM', 'Human Resources Management', 1, 'bm'], ['ent', 'ENT', 'Entrepreneurship', 1, 'ent'],
    ['hlm', 'HLM', 'Hotel & Lodging Management', 1, 'hosp'], ['qsrm', 'QSRM', 'Quick Serve Restaurant Management', 1, 'hosp'],
    ['rfsm', 'RFSM', 'Restaurant & Food Service Management', 1, 'hosp'], ['aam', 'AAM', 'Apparel & Accessories Marketing', 1, 'mkt'],
    ['asm', 'ASM', 'Automotive Services Marketing', 1, 'mkt'], ['bsm', 'BSM', 'Business Services Marketing', 1, 'mkt'],
    ['fms', 'FMS', 'Food Marketing', 1, 'mkt'], ['mcs', 'MCS', 'Marketing Communications', 1, 'mkt'],
    ['rms', 'RMS', 'Retail Merchandising', 1, 'mkt'], ['sem', 'SEM', 'Sports & Entertainment Marketing', 1, 'mkt'],
    ['bltdm', 'BLTDM', 'Business Law & Ethics', 2, 'bm'], ['btdm', 'BTDM', 'Buying & Merchandising', 2, 'mkt'],
    ['etdm', 'ETDM', 'Entrepreneurship', 2, 'ent'], ['ftdm', 'FTDM', 'Financial Services', 2, 'fin'],
    ['htdm', 'HTDM', 'Hospitality Services', 2, 'hosp'], ['mtdm', 'MTDM', 'Marketing Management', 2, 'mkt'],
    ['stdm', 'STDM', 'Sports & Entertainment Marketing', 2, 'mkt'], ['ttdm', 'TTDM', 'Travel & Tourism', 2, 'hosp'],
    ['pfl', 'PFL', 'Personal Financial Literacy', 3, 'pfl']
  ];
  var cats = document.getElementById('evCats'), list = document.getElementById('evList'),
      search = document.getElementById('evSearch'), empty = document.getElementById('evEmpty');
  if (!list) return;
  var active = -1;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  cats.innerHTML = '<button type="button" class="cat" style="--cat:var(--ink)" data-g="-1" aria-pressed="true"><b>All events</b><small>' + EVENTS.length + ' events</small><br><span class="pill">Show all</span></button>' +
    GROUPS.map(function (g, i) {
      var n = EVENTS.filter(function (e) { return e[3] === i; }).length;
      return '<button type="button" class="cat" style="--cat:' + g[2] + '" data-g="' + i + '" aria-pressed="false"><b>' + g[0] + '</b><small>' + n + (n === 1 ? ' event' : ' events') + ' · ' + g[1] + '</small><br><span class="pill">View events</span></button>';
    }).join('');

  function render() {
    var q = search.value.trim().toLowerCase(), shown = 0;
    list.innerHTML = GROUPS.map(function (g, i) {
      if (active !== -1 && active !== i) return '';
      var items = EVENTS.filter(function (e) {
        return e[3] === i && (!q || (e[1] + ' ' + e[2] + ' ' + CL[e[4]][0] + ' ' + g[0]).toLowerCase().indexOf(q) !== -1);
      });
      shown += items.length;
      if (!items.length) return '';
      return '<div class="group"><h3>' + g[0] + '</h3><div class="grid">' + items.map(function (e) {
        return '<button type="button" class="ev" data-ev="' + e[0] + '" style="--cl:var(' + CL[e[4]][1] + ')"><span class="code">' + e[1] + '</span><span class="nm">' + esc(e[2]) + '<small>' + CL[e[4]][0] + '</small></span></button>';
      }).join('') + '</div></div>';
    }).join('');
    empty.hidden = shown > 0;
  }

  cats.addEventListener('click', function (e) {
    var b = e.target.closest('[data-g]'); if (!b) return;
    active = +b.getAttribute('data-g');
    cats.querySelectorAll('[data-g]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    render();
  });
  search.addEventListener('input', render);
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ev]'); if (!b) return;
    try { localStorage.setItem('pfl.event', JSON.stringify(b.getAttribute('data-ev'))); } catch (err) {}
    location.href = 'app.html#/';
  });
  render();
})();

/* Sliding pill in the top nav: follows the hovered link, then settles on the section in view. */
(function () {
  var nav = document.getElementById('navPills'); if (!nav) return;
  var glider = nav.querySelector('.glider'), links = [].slice.call(nav.querySelectorAll('a')), current = null;
  function moveTo(a) {
    links.forEach(function (l) { l.classList.toggle('on', l === a); });
    if (!a) { glider.style.opacity = 0; return; }
    glider.style.width = a.offsetWidth + 'px';
    glider.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    glider.style.opacity = 1;
  }
  links.forEach(function (a) {
    a.addEventListener('mouseenter', function () { moveTo(a); });
    a.addEventListener('focus', function () { moveTo(a); });
  });
  nav.addEventListener('mouseleave', function () { moveTo(current); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        current = links.filter(function (l) { return l.getAttribute('href') === '#' + en.target.id; })[0] || null;
        if (!nav.matches(':hover')) moveTo(current);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var t = document.querySelector(l.getAttribute('href')); if (t) io.observe(t); });
    var top = document.getElementById('top'); if (top) io.observe(top);
  }
  window.addEventListener('resize', function () { moveTo(current); });
})();

/* Header turns solid after scrolling, things fade up into view, numbers count up once. */
(function () {
  var nav = document.getElementById('siteNav');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.band h2, .lede, .tile, .split .steps li, .feature .copy, .feature .art, .faq details, .final, .search, .cats');
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  els.forEach(function (el, i) { el.classList.add('reveal'); el.style.transitionDelay = (el.matches('.tile, .steps li') ? (i % 4) * 80 : 0) + 'ms'; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      var n = en.target.querySelector && en.target.querySelector('.num[data-to]');
      if (n) count(n);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });

  function count(n) {
    var to = +n.getAttribute('data-to'), plus = n.hasAttribute('data-plus') ? '+' : '', t0 = null;
    function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1100); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + (k === 1 ? plus : ''); if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
})();

/* Smooth, eased scrolling for wheel and anchor links. Skipped for reduced motion or if the library didn't load. */
(function () {
  if (!window.Lenis || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var lenis = window.lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true });
  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  // Menu and button links don't glide past the sections in between (their reveal
  // animations should only play when you scroll yourself). The page fades out,
  // jumps straight to the section, then fades back in.
  var root = document.documentElement, busy = false;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href'); if (id.length < 2) return;
    var el = document.querySelector(id); if (!el) return;
    e.preventDefault();
    if (busy) return; busy = true;
    root.classList.add('jumping');
    setTimeout(function () {
      lenis.scrollTo(el, { offset: -80, immediate: true, force: true });
      setTimeout(function () { root.classList.remove('jumping'); busy = false; }, 40);
    }, 220);
  });
})();
