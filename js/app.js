/* App shell: hash router, sidebar, theme, and the simple pages (home, info, about, progress). */
window.App = (function () {
  var esc = U.esc;
  var main = document.getElementById('main');
  var cleanupFn = null;

  /* ---------- Pages ---------- */
  function home() {
    var nCards = PFL_FLASHCARDS.length, nScen = PFL_SCENARIOS.length;
    var nQ = Object.keys(PFL_QUIZZES).reduce(function (n, k) { return n + PFL_QUIZZES[k].length; }, 0);
    main.innerHTML =
      '<section class="hero">' +
        '<span class="chip">Free · No sign-up · Works on your phone</span>' +
        '<h1 style="margin-top:.6rem">Get ready for your Personal Financial Literacy role-play</h1>' +
        '<p>Practice real-feeling scenarios with a timer, study the money concepts judges expect, and check yourself with flashcards and quizzes. Everything here is original and free.</p>' +
        '<div class="row"><a class="btn btn-primary" href="#/roleplays/random">🎤 Start a practice role-play</a><a class="btn" href="#/flashcards">Study flashcards</a></div>' +
      '</section>' +
      '<h2>How a PFL role-play works</h2>' +
      '<div class="steps">' +
        '<div class="card step"><h3>Read &amp; prep · 10 min</h3><p class="muted">You get a scenario, a role to play and a list of goals (performance indicators). Plan your talk and take notes.</p></div>' +
        '<div class="card step"><h3>Present · up to 10 min</h3><p class="muted">Meet the judge, who plays a character like a client or parent. Explain, advise and use real numbers.</p></div>' +
        '<div class="card step"><h3>Judge Q&amp;A</h3><p class="muted">The judge asks follow-up questions to test how well you understand the topic. Stay calm and give reasons.</p></div>' +
        '<div class="card step"><h3>Scored on goals</h3><p class="muted">Judges score how well you covered each goal, plus how clearly and professionally you communicated.</p></div>' +
      '</div>' +
      '<h2>Study tools</h2>' +
      '<div class="grid">' +
        tile('#/roleplays', '🎭', 'Practice role-plays', nScen + ' original scenarios with prep and presentation timers, speech-to-text and self-scoring.') +
        tile('#/flashcards', '🃏', 'Flashcards', nCards + ' cards across 7 topics. Flip, shuffle and track what you have mastered.') +
        tile('#/guides', '📚', 'Study guides', 'Key ideas, vocabulary, formulas and printable cheat sheets for every topic.') +
        tile('#/quizzes', '✅', 'Quizzes', nQ + ' multiple-choice questions with explanations and a retry-missed mode.') +
        tile('#/info', '🧭', 'Info &amp; glossary', 'Night-before tips, handling nerves, and a plain-English glossary.') +
        tile('#/progress', '📊', 'Your progress', 'See your scores. Everything saves privately in this browser.') +
      '</div>';
  }
  function tile(href, icon, title, text) {
    return '<a class="tile" href="' + href + '"><span class="tile-icon" aria-hidden="true">' + icon + '</span><h3>' + title + '</h3><p>' + text + '</p></a>';
  }

  function info() {
    var sorted = PFL_GLOSSARY.slice().sort(function (a, b) { return a[0].localeCompare(b[0]); });
    main.innerHTML =
      '<div class="page-head"><h1>Event info &amp; glossary</h1><p>Practical advice for the days around your event, plus every key term in plain English.</p></div>' +
      '<div class="grid-2">' +
        '<div class="card"><h2 style="margin-top:0">🌙 The night before</h2><ul>' +
          '<li>Skim your cheat sheet once, then stop. Cramming late hurts more than it helps.</li>' +
          '<li>Do one timed practice role-play out loud, then go easy on yourself.</li>' +
          '<li>Lay out your professional outfit and check it fits and is clean.</li>' +
          '<li>Pack your bag (list below) and charge your phone.</li>' +
          '<li>Check your schedule, location and travel time. Plan to arrive early.</li>' +
          '<li>Get a full night of sleep. Your brain files away what you studied while you sleep.</li></ul></div>' +
        '<div class="card"><h2 style="margin-top:0">🎒 What to bring</h2><ul>' +
          '<li>Any ID or name badge your event requires</li>' +
          '<li>Two pens or pencils (check what is allowed in prep)</li>' +
          '<li>A simple calculator, if your event permits one</li>' +
          '<li>Water and a snack for long waits</li>' +
          '<li>A watch, since phones are often not allowed in the room</li>' +
          '<li>Your event schedule and room info</li></ul>' +
          '<p class="small muted">Rules differ by event and year. Check your official event guidelines for what is allowed.</p></div>' +
        '<div class="card"><h2 style="margin-top:0">🧭 What to expect</h2><ul>' +
          '<li>A waiting area, then you are called in to prep with your scenario.</li>' +
          '<li>A judge who stays in character. Treat them like a real client or boss.</li>' +
          '<li>Follow-up questions near the end. It\'s fine to take a breath before answering.</li>' +
          '<li>A firm handshake (or a friendly greeting) at the start and a thank-you at the end.</li></ul></div>' +
        '<div class="card"><h2 style="margin-top:0">😮‍💨 Handling nerves</h2><ul>' +
          '<li><strong>Box breathing:</strong> in for 4, hold 4, out for 4, hold 4. Repeat three times.</li>' +
          '<li>Reframe the jitters as excitement. Your body reacts the same way to both.</li>' +
          '<li>Have your first two sentences memorized so you start strong.</li>' +
          '<li>If you blank, glance at your notes, restate the problem, and move to the next goal.</li>' +
          '<li>Slow down. Pausing makes you sound confident, not lost.</li>' +
          '<li>Remember: the judge wants you to do well.</li></ul></div>' +
      '</div>' +
      '<div class="card"><h2 style="margin-top:0" id="glossary">📖 Glossary</h2>' +
        '<label for="gSearch" class="sr-only">Search the glossary</label>' +
        '<input type="search" id="gSearch" placeholder="Search ' + sorted.length + ' terms…">' +
        '<p class="small muted" id="gCount" aria-live="polite"></p>' +
        '<div id="gList"></div></div>';
    var draw = function () {
      var q = U.$('#gSearch').value.trim().toLowerCase();
      var list = sorted.filter(function (g) { return !q || g[0].toLowerCase().indexOf(q) !== -1 || g[1].toLowerCase().indexOf(q) !== -1; });
      var html = '', letter = '';
      list.forEach(function (g) {
        var L = g[0].charAt(0).toUpperCase();
        if (L !== letter) { if (letter) html += '</dl>'; letter = L; html += '<h3 class="gloss-letter">' + L + '</h3><dl class="gloss-list">'; }
        html += '<dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd>';
      });
      if (letter) html += '</dl>';
      U.$('#gList').innerHTML = html || '<p>No terms match.</p>';
      U.$('#gCount').textContent = list.length + ' of ' + sorted.length + ' terms';
    };
    U.$('#gSearch').addEventListener('input', draw);
    draw();
  }

  function about() {
    main.innerHTML =
      '<div class="page-head"><h1>About this site</h1></div>' +
      '<div class="card"><p>This is a free, student-made study project for anyone preparing for a Personal Financial Literacy role-play. It started as a way to practice with a timer and get comfortable explaining money topics out loud.</p>' +
      '<p><strong>Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.</strong> All flashcards, scenarios, quiz questions and explanations are original. Nothing here is copied from official exams, practice tests, past role-plays or official performance indicators. For official rules and materials, use your chapter advisor and official event guidelines.</p>' +
      '<p>Financial figures such as interest rates, deposit insurance limits, tax brackets and contribution limits change over time. Always check current figures from official sources. Nothing on this site is personal financial advice.</p>' +
      '<h2>Privacy</h2><p>No accounts, no tracking, no server. Your progress (flashcards mastered, quiz scores, role-play notes) is stored only in this browser\'s local storage. Speech-to-text uses your browser\'s built-in feature; some browsers send audio to their own service to transcribe it.</p>' +
      '<h2>Contribute</h2><p>All content lives in simple files in the <code>data/</code> folder, so adding a flashcard, scenario or quiz question is a matter of copying one line and editing it.</p>' +
      '<p><a class="btn" href="https://github.com/sourishde17-netizen/pfl-prep" target="_blank" rel="noopener">View source / suggest content on GitHub ↗</a></p></div>';
  }

  function progress() {
    var p = stats();
    var sc = Store.get('quizScores', {}) || {};
    var rows = Object.keys(PFL_QUIZZES).concat(['mixed']).map(function (k) {
      var r = sc[k];
      return '<li>' + esc(k === 'mixed' ? 'Mixed quiz' : U.topicName(k)) + ': ' + (r ? '<strong>' + r.best + '%</strong> best, ' + r.last + '% last' : '<span class="muted">not taken yet</span>') + '</li>';
    }).join('');
    var h = Store.get('rpHistory', {}) || {};
    var rp = PFL_SCENARIOS.filter(function (s) { return h[s.id]; }).map(function (s) {
      return '<li>' + esc(s.title) + ': best <strong>' + h[s.id].best + '/4</strong> (' + h[s.id].tries + ' tr' + (h[s.id].tries === 1 ? 'y' : 'ies') + ')</li>';
    }).join('');
    main.innerHTML =
      '<div class="page-head"><h1>Your progress</h1><p>Saved only in this browser on this device.</p></div>' +
      '<div class="card"><div class="row"><span class="score-big">' + p.overall + '%</span><span class="muted">overall readiness (average of the three areas below)</span></div>' +
      '<div class="progress" role="progressbar" aria-label="Overall progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p.overall + '"><span style="width:' + p.overall + '%"></span></div></div>' +
      '<div class="grid-2">' +
        '<div class="card"><h2 style="margin-top:0">🃏 Flashcards</h2><p><strong>' + p.mastered + '</strong> of ' + PFL_FLASHCARDS.length + ' mastered (' + p.fcPct + '%)</p><a class="btn" href="#/flashcards">Keep studying</a></div>' +
        '<div class="card"><h2 style="margin-top:0">✅ Quizzes</h2><ul>' + rows + '</ul></div>' +
        '<div class="card"><h2 style="margin-top:0">🎭 Role-plays</h2><p><strong>' + p.rpDone + '</strong> of ' + PFL_SCENARIOS.length + ' completed</p>' + (rp ? '<ul>' + rp + '</ul>' : '') + '<a class="btn" href="#/roleplays">Practice</a></div>' +
      '</div>' +
      '<div class="card"><h2 style="margin-top:0">Reset</h2><p class="muted">Clears flashcards, quiz scores, role-play scores and notes on this device.</p><button class="btn btn-danger" id="resetAll">Reset all progress</button></div>';
    U.$('#resetAll').addEventListener('click', function () {
      if (!confirm('Reset ALL progress on this device? This cannot be undone.')) return;
      ['fcMastered', 'fcPrefs', 'quizScores', 'rpHistory'].forEach(Store.remove);
      PFL_SCENARIOS.forEach(function (s) { Store.remove('rpNotes.' + s.id); });
      U.toast('All progress reset');
      route();
    });
  }

  function stats() {
    var m = (Store.get('fcMastered', []) || []).filter(function (id) { return PFL_FLASHCARDS.some(function (c) { return c.id === id; }); }).length;
    var fcPct = Math.round(m / PFL_FLASHCARDS.length * 100);
    var sc = Store.get('quizScores', {}) || {};
    var keys = Object.keys(PFL_QUIZZES);
    var qPct = Math.round(keys.reduce(function (n, k) { return n + (sc[k] ? sc[k].best : 0); }, 0) / keys.length);
    var h = Store.get('rpHistory', {}) || {};
    var rpDone = PFL_SCENARIOS.filter(function (s) { return h[s.id]; }).length;
    var rpPct = Math.round(rpDone / PFL_SCENARIOS.length * 100);
    return { mastered: m, fcPct: fcPct, qPct: qPct, rpDone: rpDone, rpPct: rpPct, overall: Math.round((fcPct + qPct + rpPct) / 3) };
  }

  function updateProgress() {
    var p = stats();
    var av = document.getElementById('sbAvatar');
    var tx = document.getElementById('sbProgress');
    if (av) av.textContent = p.overall + '%';
    if (tx) tx.textContent = p.mastered + ' cards · ' + p.rpDone + ' role-plays';
  }

  /* ---------- Router ---------- */
  var routes = {
    '': home,
    roleplays: function (params) { return RolePlay.render(main, params); },
    flashcards: function () { return Flashcards.render(main); },
    guides: function (params) { return Guides.render(main, params); },
    quizzes: function (params) { return Quiz.render(main, params); },
    info: info,
    about: about,
    progress: progress
  };
  var titles = { '': 'Home', roleplays: 'Role-plays', flashcards: 'Flashcards', guides: 'Study guides', quizzes: 'Quizzes', info: 'Info & glossary', about: 'About', progress: 'Your progress' };

  function route() {
    if (typeof cleanupFn === 'function') { try { cleanupFn(); } catch (e) {} }
    cleanupFn = null;
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var name = parts[0] || '';
    var fn = routes[name];
    if (!fn) { name = ''; fn = home; }
    var prevHash = location.hash;
    cleanupFn = fn(parts.slice(1)) || null;
    if (location.hash !== prevHash) return; // the page redirected (e.g. random scenario)
    document.title = titles[name] + ' · PFL Role-Play Prep';
    U.$all('#siteNav a').forEach(function (a) {
      var target = a.getAttribute('href').replace(/^#\/?/, '');
      if (target === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeMenu();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    updateProgress();
  }

  /* ---------- Sidebar & theme ---------- */
  var sidebar = document.getElementById('sidebar');
  var menuBtn = document.getElementById('menuBtn');
  var scrim = document.getElementById('scrim');
  function openMenu() { sidebar.classList.add('open'); scrim.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.setAttribute('aria-label', 'Close menu'); var f = sidebar.querySelector('a'); if (f) f.focus(); }
  function closeMenu() { sidebar.classList.remove('open'); scrim.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); }
  menuBtn.addEventListener('click', function () { if (sidebar.classList.contains('open')) closeMenu(); else openMenu(); });
  scrim.addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sidebar.classList.contains('open')) { closeMenu(); menuBtn.focus(); } });

  var collapseBtn = document.getElementById('collapseBtn');
  function setCollapsed(c) {
    document.documentElement.classList.toggle('sb-collapsed', c);
    collapseBtn.setAttribute('aria-label', c ? 'Expand sidebar' : 'Collapse sidebar');
    collapseBtn.setAttribute('title', c ? 'Expand sidebar' : 'Collapse sidebar');
    collapseBtn.setAttribute('aria-expanded', String(!c));
    Store.set('sidebarCollapsed', c);
  }
  collapseBtn.addEventListener('click', function () { setCollapsed(!document.documentElement.classList.contains('sb-collapsed')); });
  setCollapsed(document.documentElement.classList.contains('sb-collapsed'));

  var themeBtn = document.getElementById('themeBtn');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var next = t === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    document.getElementById('themeLabel').textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
  }
  themeBtn.addEventListener('click', function () {
    var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(t);
    Store.set('theme', t);
  });
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

  window.addEventListener('hashchange', route);
  route();

  return { updateProgress: updateProgress, route: route, stats: stats };
})();
