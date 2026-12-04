/* Study guides, per-topic cheat sheets, an all-topics one-page cheat sheet, and mini calculators. */
window.Guides = (function () {
  var esc = U.esc;

  function renderList(main) {
    var tiles = Object.keys(PFL_GUIDES).map(function (k) {
      var g = PFL_GUIDES[k];
      return '<a class="tile" href="#/guides/' + k + '"><span class="tile-icon" aria-hidden="true">' + g.icon + '</span><h3>' + esc(U.topicName(k)) + '</h3><p>' + esc(g.intro) + '</p></a>';
    }).join('');
    main.innerHTML =
      '<div class="page-head"><h1>Study guides &amp; cheat sheets</h1><p>One guide per topic, with key ideas, vocabulary and formulas. Every guide has a printable cheat-sheet view.</p></div>' +
      '<div class="row" style="margin-bottom:1rem"><a class="btn btn-primary" href="#/guides/all/cheat">🖨️ All-topics one-page cheat sheet</a></div>' +
      '<div class="grid">' + tiles + '</div>';
  }

  function formulaHTML(f) {
    return '<div class="formula"><strong>' + esc(f.name) + '</strong><span class="eq">' + esc(f.eq) + '</span><span class="small muted">Example: ' + esc(f.ex) + '</span></div>';
  }

  function renderGuide(main, key) {
    var g = PFL_GUIDES[key];
    var toc = g.sections.map(function (s, i) { return '<a href="#/guides/' + key + '" data-jump="sec' + i + '">' + esc(s.h) + '</a>'; }).join('') +
      '<a href="#/guides/' + key + '" data-jump="vocab">Key vocabulary</a><a href="#/guides/' + key + '" data-jump="formulas">Formulas</a>';
    main.innerHTML =
      '<p><a href="#/guides">← All guides</a></p>' +
      '<div class="page-head"><h1>' + g.icon + ' ' + esc(U.topicName(key)) + '</h1><p>' + esc(g.intro) + '</p>' +
      '<div class="row"><a class="btn btn-primary" href="#/guides/' + key + '/cheat">Cheat sheet view</a><a class="btn" href="#/quizzes/' + key + '">Take the quiz</a><a class="btn" href="#/flashcards" id="gFc">Flashcards</a></div></div>' +
      '<div class="guide-layout">' +
        '<nav class="card guide-toc" aria-label="On this page"><strong class="small muted">On this page</strong>' + toc + '</nav>' +
        '<div>' +
          g.sections.map(function (s, i) { return '<section class="card" id="sec' + i + '"><h2 style="margin-top:0">' + esc(s.h) + '</h2>' + s.body + '</section>'; }).join('') +
          '<section class="card" id="vocab"><h2 style="margin-top:0">Key vocabulary</h2><dl class="vocab">' +
            g.vocab.map(function (v) { return '<dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd>'; }).join('') + '</dl></section>' +
          '<section class="card" id="formulas"><h2 style="margin-top:0">Formulas</h2>' + g.formulas.map(formulaHTML).join('') +
            g.notes.map(function (n) { return '<div class="note">' + esc(n) + '</div>'; }).join('') +
            (g.calc ? calcHTML(g.calc) : '') + '</section>' +
        '</div>' +
      '</div>';
    U.$all('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-jump'));
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      });
    });
    U.$('#gFc').addEventListener('click', function () {
      Store.set('fcPrefs', { topic: key, learningOnly: false });
    });
    if (g.calc) wireCalc(g.calc);
  }

  /* ---------- Calculators ---------- */
  function calcHTML(id) {
    if (id === 'compound') return '<h3>Try it: compound interest calculator</h3><div class="calc">' +
      '<div><label for="cP">Deposit ($)</label><input id="cP" type="number" min="0" value="1000"></div>' +
      '<div><label for="cR">Rate (% per year)</label><input id="cR" type="number" min="0" step="0.1" value="5"></div>' +
      '<div><label for="cT">Years</label><input id="cT" type="number" min="0" value="10"></div>' +
      '<div><label for="cN">Compounded</label><select id="cN"><option value="1">Yearly</option><option value="4">Quarterly</option><option value="12" selected>Monthly</option><option value="365">Daily</option></select></div>' +
      '</div><p class="calc-out" id="cOut" aria-live="polite"></p>';
    if (id === 'rule72') return '<h3>Try it: Rule of 72</h3><div class="calc">' +
      '<div><label for="rR">Yearly return (%)</label><input id="rR" type="number" min="0.1" step="0.1" value="8"></div>' +
      '</div><p class="calc-out" id="rOut" aria-live="polite"></p>';
    if (id === 'utilization') return '<h3>Try it: credit utilization</h3><div class="calc">' +
      '<div><label for="uB">Total card balances ($)</label><input id="uB" type="number" min="0" value="450"></div>' +
      '<div><label for="uL">Total credit limits ($)</label><input id="uL" type="number" min="1" value="1500"></div>' +
      '</div><p class="calc-out" id="uOut" aria-live="polite"></p>';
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

  /* ---------- Cheat sheets ---------- */
  function renderCheat(main, key) {
    var keys = key === 'all' ? Object.keys(PFL_GUIDES) : [key];
    var title = key === 'all' ? 'PFL One-Page Cheat Sheet' : U.topicName(key) + ' Cheat Sheet';
    var body;
    if (key === 'all') {
      body = keys.map(function (k) {
        var g = PFL_GUIDES[k];
        return '<section><h3>' + g.icon + ' ' + esc(U.topicName(k)) + '</h3><ul>' + g.cheat.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>';
      }).join('') +
      '<section><h3>🗣️ Role-play flow</h3><ul><li>Greet and introduce yourself in role</li><li>Restate the judge\'s problem</li><li>Cover all 4 goals in order, with numbers</li><li>Use and explain vocabulary</li><li>Check for understanding</li><li>Summarize, give next steps, thank the judge</li></ul></section>';
    } else {
      var g = PFL_GUIDES[key];
      body = '<section><h3>Key points</h3><ul>' + g.cheat.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>' +
        '<section><h3>Vocabulary</h3><ul>' + g.vocab.map(function (v) { return '<li><strong>' + esc(v[0]) + ':</strong> ' + esc(v[1]) + '</li>'; }).join('') + '</ul></section>' +
        '<section><h3>Formulas</h3><ul>' + g.formulas.map(function (f) { return '<li><strong>' + esc(f.name) + ':</strong> <span class="mono">' + esc(f.eq) + '</span></li>'; }).join('') + '</ul></section>' +
        '<section><h3>Remember</h3><ul>' + g.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></section>';
    }
    main.innerHTML =
      '<p class="no-print"><a href="' + (key === 'all' ? '#/guides' : '#/guides/' + key) + '">← Back</a></p>' +
      '<div class="card">' +
        '<div class="row"><h1 style="margin:0">' + esc(title) + '</h1><span class="spacer"></span>' +
        '<button class="btn btn-primary no-print" id="printBtn" aria-label="Print this cheat sheet">🖨️ Print</button></div>' +
        '<p class="muted small" style="margin-top:.4rem">Rates, limits and tax numbers change, so check current figures.</p>' +
        '<div class="cheat">' + body + '</div>' +
        '<p class="print-footer">Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.</p>' +
      '</div>';
    U.$('#printBtn').addEventListener('click', function () { window.print(); });
  }

  function render(main, params) {
    var key = params[0];
    if (!key) { renderList(main); return; }
    if (key === 'all' || params[1] === 'cheat') {
      if (key !== 'all' && !PFL_GUIDES[key]) key = 'all';
      renderCheat(main, key);
      return;
    }
    if (!PFL_GUIDES[key]) { main.innerHTML = '<div class="card"><h1>Guide not found</h1><p><a href="#/guides">Back to guides</a></p></div>'; return; }
    renderGuide(main, key);
  }

  return { render: render };
})();
