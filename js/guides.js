/* Learn: study guides, cheat sheets (per topic + all-topics one-pager), mini calculators. */
window.Guides = (function () {
  var esc = U.esc, icon = Art.icon;
  function readList() { return Store.get('guidesRead', []) || []; }

  /* =========================== Learn hub =========================== */
  function renderHub(main, tab) {
    var read = readList();
    var keys = Object.keys(PFL_GUIDES);
    var nRead = keys.filter(function (k) { return read.indexOf(k) !== -1; }).length;
    var nVocab = keys.reduce(function (n, k) { return n + PFL_GUIDES[k].vocab.length; }, 0);
    var nForm = keys.reduce(function (n, k) { return n + PFL_GUIDES[k].formulas.length; }, 0);
    var next = keys.filter(function (k) { return read.indexOf(k) === -1; })[0] || keys[0];
    var segOn = '';
    keys.forEach(function (k) { segOn += '<i class="' + (read.indexOf(k) !== -1 ? 'on' : '') + '"></i>'; });

    main.innerHTML =
      '<div class="page-head"><div class="ph-text"><h1>Learn</h1></div>' +
        '<div class="ph-actions"><a class="btn" href="#/guides/all/cheat">Open cheat sheet ' + icon('external', 'ico-sm') + '</a></div></div>' +
      '<div class="row" style="margin-bottom:1.4rem;gap:1rem">' +
        '<div class="seg" role="tablist" aria-label="Learn sections">' +
          '<a role="tab" href="#/guides" aria-selected="' + (tab === 'guides') + '">' + icon('book', 'ico-sm') + ' Study guides</a>' +
          '<a role="tab" href="#/guides/sheets" aria-selected="' + (tab === 'sheets') + '">' + icon('print', 'ico-sm') + ' Cheat sheets</a>' +
        '</div><span class="spacer"></span>' +
        '<div class="pill-search" style="max-width:320px"><label for="lnSearch" class="sr-only">Find a lesson</label>' + icon('search') + '<input type="search" id="lnSearch" placeholder="Find a lesson"></div>' +
      '</div>' +
      '<section class="panel">' +
        '<div class="row" style="gap:1rem;margin-bottom:1.3rem"><span class="icon-badge">' + icon('book') + '</span>' +
          '<div class="spacer"><h2 style="margin:0">' + U.esc(EVENT.area) + '</h2><p class="muted" style="margin:0">' + keys.length + ' guides · ' + nVocab + ' key terms · ' + nForm + ' formulas</p></div>' +
          '<a class="btn btn-ghost btn-sm" href="#/info/glossary" aria-label="Open the glossary">' + icon('help', 'ico-sm') + '</a></div>' +
        '<div class="grid-3">' +
          '<div class="stat-card"><div class="stat-label">' + icon('checkCircle') + ' Guides read</div>' +
            '<div class="row"><div class="stat-value">' + nRead + '<small>/ ' + keys.length + '</small></div><span class="spacer"></span><span class="pct-badge">' + Math.round(nRead / keys.length * 100) + '%</span></div>' +
            '<div class="segbar" aria-hidden="true">' + segOn + '</div><div class="stat-foot">' + (keys.length - nRead) + ' guides to go</div></div>' +
          '<div class="stat-card"><div class="stat-label blue">' + icon('target') + ' Key terms</div><div class="stat-value">' + nVocab + '</div>' +
            '<div class="stat-foot">Plus ' + PFL_GLOSSARY.length + ' in the glossary</div></div>' +
          '<div class="stat-card"><div class="stat-label gold">' + icon('flag') + ' Formulas</div><div class="stat-value">' + nForm + '</div>' +
            '<div class="stat-foot">Rule of 72, compound interest, utilization and more</div></div>' +
        '</div>' +
      '</section>' +
      '<section class="resume" style="--tc:' + Art.color(next) + '"><div class="art-mini">' + Art.topicArt(next) + '</div>' +
        '<div class="rs-text"><div class="eyebrow">' + (nRead ? 'Continue reading' : 'Start here') + '</div><h2>' + esc(U.topicName(next)) + '</h2><p>' + esc(PFL_GUIDES[next].intro) + '</p></div>' +
        '<a class="btn btn-gold btn-lg" href="#/guides/' + next + '">' + icon('play', 'ico-sm') + ' Continue ' + icon('arrow', 'ico-sm') + '</a></section>' +
      '<div class="section-head"><h2>' + (tab === 'sheets' ? 'Cheat sheets' : 'All guides') + '</h2></div>' +
      '<div id="lnList"></div>';

    var draw = function () {
      var q = U.$('#lnSearch').value.trim().toLowerCase();
      var list = keys.filter(function (k) {
        if (!q) return true;
        var g = PFL_GUIDES[k];
        var hay = (PFL_TOPICS[k] + ' ' + g.intro + ' ' + g.sections.map(function (s) { return s.h + ' ' + s.body.replace(/<[^>]+>/g, ' '); }).join(' ') + ' ' + g.vocab.map(function (v) { return v.join(' '); }).join(' ') +
          ' ' + g.formulas.map(function (f) { return f.name + ' ' + f.eq; }).join(' ') + ' ' + g.cheat.join(' ')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      var html = list.map(function (k) {
        var g = PFL_GUIDES[k], isRead = read.indexOf(k) !== -1;
        var href = tab === 'sheets' ? '#/guides/' + k + '/cheat' : '#/guides/' + k;
        return '<a class="guide-row" style="--tc:' + Art.color(k) + '" href="' + href + '"><span class="gr-art">' + Art.topicArt(k, { noGrid: true }) + '</span>' +
          '<span class="gr-text"><h3>' + esc(PFL_TOPICS[k]) + (tab === 'sheets' ? ' cheat sheet' : '') + '</h3><p>' + (tab === 'sheets' ? g.cheat.length + ' key points · ' + g.formulas.length + ' formulas · printable' : esc(g.intro)) + '</p></span>' +
          (tab !== 'sheets' && isRead ? '<span class="chip chip-success">' + icon('check', 'ico-sm') + ' Read</span>' : '') +
          '<span class="gr-go">' + icon('arrow') + '</span></a>';
      }).join('');
      if (tab === 'sheets' && !q) html = '<a class="guide-row" style="--tc:var(--gold)" href="#/guides/all/cheat"><span class="gr-art" style="color:var(--gold)">' + icon('print') + '</span><span class="gr-text"><h3>All topics, one page</h3><p>Every topic\'s key points plus the role-play flow, built to print on one sheet</p></span><span class="chip chip-gold">Best for event day</span><span class="gr-go">' + icon('arrow') + '</span></a>' + html;
      U.$('#lnList').innerHTML = html || '<section class="panel empty"><h3>No lessons match</h3><p>Try a different word, or search the <a href="#/info/glossary">glossary</a>.</p></section>';
    };
    U.$('#lnSearch').addEventListener('input', draw);
    draw();
  }

  /* =========================== Guide =========================== */
  function formulaHTML(f) {
    return '<div class="formula"><strong>' + esc(f.name) + '</strong><span class="eq">' + esc(f.eq) + '</span><span class="small muted">Example: ' + esc(f.ex) + '</span></div>';
  }

  function renderGuide(main, key) {
    var g = PFL_GUIDES[key];
    var read = readList();
    if (read.indexOf(key) === -1) { read.push(key); Store.set('guidesRead', read); }
    var keys = Object.keys(PFL_GUIDES), idx = keys.indexOf(key), nextKey = keys[(idx + 1) % keys.length];
    var toc = g.sections.map(function (s, i) { return '<a href="#/guides/' + key + '" data-jump="sec' + i + '">' + esc(s.h) + '</a>'; }).join('') +
      '<a href="#/guides/' + key + '" data-jump="vocab">Key vocabulary</a><a href="#/guides/' + key + '" data-jump="formulas">Formulas</a>';
    main.innerHTML =
      '<div class="crumb"><a href="#/guides">Learn</a> / ' + esc(U.topicName(key)) + '</div>' +
      '<div class="page-head"><div class="ph-text"><h1>' + esc(U.topicName(key)) + '</h1><p>' + esc(g.intro) + '</p></div>' +
        '<div class="ph-actions"><a class="btn" href="#/guides/' + key + '/cheat">' + icon('print', 'ico-sm') + ' Cheat sheet</a><a class="btn btn-primary" href="#/quizzes/' + key + '">Take the quiz ' + icon('arrow', 'ico-sm') + '</a></div></div>' +
      '<div class="guide-layout">' +
        '<nav class="panel guide-toc" aria-label="On this page"><div class="muted small" style="font-weight:800;padding:0 .7rem .4rem">On this page</div>' + toc +
          '<hr class="divider" style="margin:.8rem 0"><a href="#/flashcards" id="gFc">' + icon('cards', 'ico-sm') + ' Flashcards</a></nav>' +
        '<div>' +
          g.sections.map(function (s, i) { return '<section class="panel" id="sec' + i + '"><h2>' + esc(s.h) + '</h2>' + s.body + '</section>'; }).join('') +
          '<section class="panel" id="vocab"><h2>Key vocabulary</h2><dl class="vocab">' + g.vocab.map(function (v) { return '<dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd>'; }).join('') + '</dl></section>' +
          '<section class="panel" id="formulas"><h2>Formulas</h2>' + g.formulas.map(formulaHTML).join('') +
            g.notes.map(function (n) { return '<div class="note">' + esc(n) + '</div>'; }).join('') + (g.calc ? calcHTML(g.calc) : '') + '</section>' +
          '<section class="resume" style="--tc:' + Art.color(nextKey) + '"><div class="art-mini">' + Art.topicArt(nextKey) + '</div><div class="rs-text"><div class="eyebrow">Next guide</div><h2>' + esc(U.topicName(nextKey)) + '</h2></div>' +
            '<a class="btn btn-gold" href="#/guides/' + nextKey + '">Continue ' + icon('arrow', 'ico-sm') + '</a></section>' +
        '</div>' +
      '</div>';
    U.$all('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-jump'));
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      });
    });
    U.$('#gFc').addEventListener('click', function () { Store.set('fcPrefs', { topic: key, learningOnly: false }); });
    if (g.calc) wireCalc(g.calc);
  }

  /* =========================== Calculators =========================== */
  function calcHTML(id) {
    var wrap = function (title, inner, out) { return '<div class="panel-sub" style="margin-top:1.2rem"><h3>' + icon('spark', 'ico-sm') + ' ' + title + '</h3><div class="calc">' + inner + '</div><p class="calc-out" id="' + out + '" aria-live="polite"></p></div>'; };
    if (id === 'compound') return wrap('Try it: compound interest',
      '<div><label for="cP">Deposit ($)</label><input id="cP" type="number" min="0" value="1000"></div>' +
      '<div><label for="cR">Rate (% per year)</label><input id="cR" type="number" min="0" step="0.1" value="5"></div>' +
      '<div><label for="cT">Years</label><input id="cT" type="number" min="0" value="10"></div>' +
      '<div><label for="cN">Compounded</label><select id="cN"><option value="1">Yearly</option><option value="4">Quarterly</option><option value="12" selected>Monthly</option><option value="365">Daily</option></select></div>', 'cOut');
    if (id === 'rule72') return wrap('Try it: Rule of 72', '<div><label for="rR">Yearly return (%)</label><input id="rR" type="number" min="0.1" step="0.1" value="8"></div>', 'rOut');
    if (id === 'utilization') return wrap('Try it: credit utilization',
      '<div><label for="uB">Total card balances ($)</label><input id="uB" type="number" min="0" value="450"></div>' +
      '<div><label for="uL">Total credit limits ($)</label><input id="uL" type="number" min="1" value="1500"></div>', 'uOut');
    return '';
  }
  function money(n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function wireCalc(id) {
    var f;
    if (id === 'compound') f = function () {
      var P = +U.$('#cP').value || 0, r = (+U.$('#cR').value || 0) / 100, t = +U.$('#cT').value || 0, n = +U.$('#cN').value;
      var A = P * Math.pow(1 + r / n, n * t), simple = P * (1 + r * t);
      U.$('#cOut').textContent = 'Compound: ' + money(A) + ' (interest ' + money(A - P) + '). Simple interest would give ' + money(simple) + '.';
    };
    if (id === 'rule72') f = function () {
      var r = +U.$('#rR').value;
      U.$('#rOut').textContent = r > 0 ? 'At ' + r + '% your money roughly doubles in ' + (72 / r).toFixed(1) + ' years.' : 'Enter a rate above 0.';
    };
    if (id === 'utilization') f = function () {
      var b = +U.$('#uB').value || 0, l = +U.$('#uL').value || 0;
      if (l <= 0) { U.$('#uOut').textContent = 'Enter a credit limit above 0.'; return; }
      var u = b / l * 100;
      U.$('#uOut').textContent = 'Utilization: ' + u.toFixed(1) + '%. ' + (u <= 10 ? 'Excellent.' : u <= 30 ? 'Good: under the common 30% guideline.' : 'High: paying it down should help your score.');
    };
    U.$all('.calc input, .calc select').forEach(function (el) { el.addEventListener('input', f); });
    f();
  }

  /* =========================== Cheat sheets =========================== */
  function renderCheat(main, key) {
    var title = key === 'all' ? EVENT.code + ' One-Page Cheat Sheet' : U.topicName(key) + ' Cheat Sheet';
    var body;
    if (key === 'all') {
      body = Object.keys(PFL_GUIDES).map(function (k) {
        return '<section><h3>' + esc(U.topicName(k)) + '</h3><ul>' + PFL_GUIDES[k].cheat.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>';
      }).join('') +
      '<section><h3>Role-play flow</h3><ul><li>Greet and introduce yourself in role</li><li>Restate the judge\'s problem</li><li>Cover all 4 goals in order, with numbers</li><li>Use and explain vocabulary</li><li>Check for understanding</li><li>Summarize, give next steps, thank the judge</li></ul></section>';
    } else {
      var g = PFL_GUIDES[key];
      body = '<section><h3>Key points</h3><ul>' + g.cheat.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>' +
        '<section><h3>Vocabulary</h3><ul>' + g.vocab.map(function (v) { return '<li><strong>' + esc(v[0]) + ':</strong> ' + esc(v[1]) + '</li>'; }).join('') + '</ul></section>' +
        '<section><h3>Formulas</h3><ul>' + g.formulas.map(function (f) { return '<li><strong>' + esc(f.name) + ':</strong> <span class="mono">' + esc(f.eq) + '</span></li>'; }).join('') + '</ul></section>' +
        '<section><h3>Remember</h3><ul>' + g.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></section>';
    }
    main.innerHTML =
      '<div class="crumb no-print"><a href="#/guides">Learn</a> / <a href="#/guides/sheets">Cheat sheets</a> / ' + esc(key === 'all' ? 'All topics' : U.topicName(key)) + '</div>' +
      '<section class="panel">' +
        '<div class="row"><h1 style="margin:0;font-size:clamp(1.5rem,3vw,2rem)">' + esc(title) + '</h1><span class="spacer"></span>' +
        '<button class="btn btn-gold no-print" id="printBtn" aria-label="Print this cheat sheet">' + icon('print', 'ico-sm') + ' Print</button></div>' +
        '<p class="muted small" style="margin:.4rem 0 1.2rem">Rates, limits and tax numbers change, so check current figures.</p>' +
        '<div class="cheat">' + body + '</div>' +
        '<p class="print-footer">Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.</p>' +
      '</section>';
    U.$('#printBtn').addEventListener('click', function () { window.print(); });
  }

  function render(main, params) {
    var key = params[0];
    if (!key) { renderHub(main, 'guides'); return; }
    if (key === 'sheets') { renderHub(main, 'sheets'); return; }
    if (key === 'all' || params[1] === 'cheat') { renderCheat(main, PFL_GUIDES[key] ? key : 'all'); return; }
    if (!PFL_GUIDES[key]) { main.innerHTML = '<section class="panel empty"><h1>Guide not found</h1><a class="btn btn-light" href="#/guides">Back to Learn</a></section>'; return; }
    renderGuide(main, key);
  }

  return { render: render };
})();
