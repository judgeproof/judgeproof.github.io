/* App shell: router, sidebar, theme, and the dashboard / info / settings / progress / about pages. */
window.App = (function () {
  var esc = U.esc, icon = Art.icon;
  var main = document.getElementById('main');
  var cleanupFn = null;

  /* ---------- Stats ---------- */
  function stats() {
    var mastered = Store.get('fcMastered', []) || [];
    var valid = PFL_FLASHCARDS.filter(function (c) { return mastered.indexOf(c.id) !== -1; });
    var m = valid.length;
    var fcPct = Math.round(m / PFL_FLASHCARDS.length * 100);
    var sc = Store.get('quizScores', {}) || {};
    var keys = Object.keys(PFL_QUIZZES);
    var taken = keys.filter(function (k) { return sc[k]; });
    var qAvg = taken.length ? Math.round(taken.reduce(function (n, k) { return n + sc[k].best; }, 0) / taken.length) : null;
    var qPct = Math.round(keys.reduce(function (n, k) { return n + (sc[k] ? sc[k].best : 0); }, 0) / keys.length);
    var h = Store.get('rpHistory', {}) || {};
    var rpDone = PFL_SCENARIOS.filter(function (s) { return h[s.id]; }).length;
    var rpPct = Math.round(rpDone / PFL_SCENARIOS.length * 100);
    var topics = {};
    Object.keys(PFL_TOPICS).forEach(function (k) {
      var cards = PFL_FLASHCARDS.filter(function (c) { return c.topic === k; });
      var cm = cards.filter(function (c) { return mastered.indexOf(c.id) !== -1; }).length;
      var fc = cards.length ? cm / cards.length * 100 : 0;
      var qz = sc[k] ? sc[k].best : 0;
      topics[k] = { cards: cards.length, mastered: cm, quiz: sc[k] ? sc[k].best : null, pct: Math.round((fc + qz) / 2) };
    });
    return { mastered: m, fcPct: fcPct, qAvg: qAvg, qTaken: taken.length, qPct: qPct, rpDone: rpDone, rpPct: rpPct, topics: topics, history: h, overall: Math.round((fcPct + qPct + rpPct) / 3) };
  }

  function segbar(n, on, cls) {
    var s = '<div class="segbar ' + (cls || '') + '" aria-hidden="true">';
    for (var i = 0; i < n; i++) s += '<i class="' + (i < on ? 'on' : '') + '"></i>';
    return s + '</div>';
  }

  /* ---------- Dashboard ---------- */
  function dashboard() {
    var st = stats();
    var name = Settings.get().name;
    var nQ = Object.keys(PFL_QUIZZES).reduce(function (n, k) { return n + PFL_QUIZZES[k].length; }, 0);
    var next = PFL_SCENARIOS.filter(function (s) { return !st.history[s.id]; })[0] || PFL_SCENARIOS[0];
    var segOn = Math.round(st.mastered / PFL_FLASHCARDS.length * 12);

    var topicCards = Object.keys(PFL_TOPICS).map(function (k) {
      var t = st.topics[k];
      return '<a class="art-card" style="--tc:' + Art.color(k) + '" href="#/guides/' + k + '">' +
        '<div class="ac-top"><span class="chip chip-alt">' + t.pct + '% ready</span><span class="ac-count">' + t.cards + ' cards</span></div>' +
        '<div class="art">' + Art.topicArt(k) + '</div>' +
        '<div class="ac-body"><h3>' + esc(PFL_TOPICS[k]) + '</h3><div class="progress green" aria-hidden="true"><span style="width:' + t.pct + '%"></span></div></div></a>';
    }).join('');

    main.innerHTML =
      '<div class="page-head"><div class="ph-text"><h1>' + (name ? 'Hey, ' + esc(name) : 'Dashboard') + '</h1>' +
        '<p>Practice Personal Financial Literacy role-plays, then lock in the concepts.</p></div>' +
        '<div class="ph-actions"><a class="btn" href="#/progress">' + icon('chart', 'ico-sm') + ' Your progress</a></div></div>' +

      '<section class="panel" aria-labelledby="readyH">' +
        '<div class="row" style="gap:1rem;margin-bottom:1.3rem"><span class="icon-badge">' + icon('chart') + '</span>' +
          '<div class="spacer"><h2 id="readyH" style="margin:0">Event readiness</h2><p class="muted" style="margin:0">' + PFL_FLASHCARDS.length + ' cards · ' + nQ + ' questions · ' + PFL_SCENARIOS.length + ' role-plays</p></div>' +
          '<a class="btn btn-ghost btn-sm" href="#/info" aria-label="How a role-play works">' + icon('help', 'ico-sm') + '</a></div>' +
        '<div class="grid-3">' +
          '<div class="stat-card"><div class="stat-label">' + icon('checkCircle') + ' Cards mastered</div>' +
            '<div class="row"><div class="stat-value">' + st.mastered + '<small>/ ' + PFL_FLASHCARDS.length + '</small></div><span class="spacer"></span><span class="pct-badge">' + st.fcPct + '%</span></div>' +
            segbar(12, segOn) + '<div class="stat-foot">' + (PFL_FLASHCARDS.length - st.mastered) + ' cards to go</div></div>' +
          '<div class="stat-card"><div class="stat-label blue">' + icon('target') + ' Quiz accuracy</div>' +
            (st.qAvg === null ? '<div class="stat-value text">Not yet</div>' : '<div class="stat-value">' + st.qAvg + '<small>%</small></div>') +
            '<div class="progress" aria-hidden="true"><span style="width:' + (st.qAvg || 0) + '%"></span></div>' +
            '<div class="stat-foot">' + (st.qTaken ? 'Best scores across ' + st.qTaken + ' of 7 topics' : 'No quiz results yet') + '</div></div>' +
          '<div class="stat-card"><div class="stat-label gold">' + icon('flag') + ' Role-plays done</div>' +
            '<div class="stat-value">' + st.rpDone + '<small>/ ' + PFL_SCENARIOS.length + '</small></div>' +
            '<div class="dots" aria-hidden="true">' + PFL_SCENARIOS.map(function (s) { return '<i class="' + (st.history[s.id] ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
            '<div class="stat-foot">4 goals scored per role-play</div></div>' +
        '</div>' +
        '<div class="level-row">' + ['Beginner', 'Intermediate', 'Advanced'].map(function (lv) {
          var all = PFL_SCENARIOS.filter(function (s) { return s.level === lv; });
          var d = all.filter(function (s) { return st.history[s.id]; }).length;
          return '<div><div class="lv-head"><span>' + lv + ' role-plays</span><span>' + d + '/' + all.length + '</span></div><div class="progress gold"><span style="width:' + (all.length ? d / all.length * 100 : 0) + '%"></span></div></div>';
        }).join('') + '</div>' +
      '</section>' +

      '<section class="resume" style="--tc:' + Art.color(next.topic) + '">' +
        '<div class="art-mini">' + Art.topicArt(next.topic) + '</div>' +
        '<div class="rs-text"><div class="eyebrow">' + (st.rpDone ? 'Up next' : 'Start here') + ' · ' + esc(U.topicName(next.topic)) + ' · ' + esc(next.level) + '</div>' +
          '<h2>' + esc(next.title) + '</h2><p>' + esc(next.judge) + '</p></div>' +
        '<a class="btn btn-gold btn-lg" href="#/roleplays/' + next.id + '">' + icon('play', 'ico-sm') + ' Start ' + icon('arrow', 'ico-sm') + '</a>' +
      '</section>' +

      '<div class="section-head"><div><h2>Study by topic</h2><p>Readiness mixes flashcards mastered and your best quiz score.</p></div><span class="spacer"></span><a class="btn btn-sm" href="#/guides">All guides</a></div>' +
      '<div class="grid">' + topicCards + '</div>' +

      '<div class="section-head"><h2>Quick practice</h2></div>' +
      '<div class="grid-3">' +
        quick('#/roleplays/random', 'mic', 'gold', 'Random role-play', 'Full timed run with a judge persona') +
        quick('#/quizzes/mixed', 'shuffle', '', 'Mixed quiz', '15 questions from every topic') +
        quick('#/flashcards', 'cards', 'green', 'Flashcards', 'Pick up where you left off') +
        quick('#/guides/all/cheat', 'print', '', 'Cheat sheet', 'One printable page, all topics') +
      '</div>';
  }
  function quick(href, ic, cls, title, text) {
    return '<a class="tile" href="' + href + '"><span class="ti ' + cls + '">' + icon(ic) + '</span><span><h3>' + title + '</h3><p>' + text + '</p></span></a>';
  }

  /* ---------- Event info + glossary ---------- */
  function info(params) {
    var tab = params[0] === 'glossary' ? 'glossary' : 'event';
    main.innerHTML =
      '<div class="page-head"><div class="ph-text"><h1>Event info</h1><p>How the role-play works, how to prepare, and every key term in plain English.</p></div></div>' +
      '<div class="seg" role="tablist" aria-label="Info sections" style="margin-bottom:1.4rem">' +
        '<a role="tab" href="#/info" aria-selected="' + (tab === 'event') + '">' + icon('clock', 'ico-sm') + ' Event day</a>' +
        '<a role="tab" href="#/info/glossary" aria-selected="' + (tab === 'glossary') + '">' + icon('book', 'ico-sm') + ' Glossary</a>' +
      '</div><div id="infoBody"></div>';
    var body = U.$('#infoBody');
    if (tab === 'event') {
      body.innerHTML =
        '<section class="panel"><h2>How a PFL role-play works</h2>' +
          '<div class="grid-3">' +
            step(1, 'Read & prep', 'About 10 minutes', 'You get a scenario, a role and a list of goals (performance indicators). Plan and take notes.') +
            step(2, 'Present', 'Up to 10 minutes', 'Meet the judge, who plays a character like a client, parent or boss. Explain, advise and use numbers.') +
            step(3, 'Judge Q&A', 'Near the end', 'The judge asks follow-up questions to check your understanding. Take a breath, then answer with a reason.') +
          '</div><p class="muted small" style="margin:1rem 0 0">Formats can vary by event and year. Always check your official event guidelines.</p></section>' +
        '<div class="grid-2">' +
          infoCard('🌙 The night before', ['Skim your cheat sheet once, then stop. Late cramming hurts more than it helps.', 'Do one timed practice role-play out loud, then relax.', 'Lay out your professional outfit and check it fits.', 'Pack your bag and charge your phone.', 'Check your schedule, location and travel time. Plan to arrive early.', 'Sleep. Your brain files away what you studied overnight.']) +
          infoCard('🎒 What to bring', ['Any ID or name badge your event requires', 'Two pens or pencils (check what is allowed in prep)', 'A simple calculator, if permitted', 'Water and a snack for long waits', 'A watch, since phones are often not allowed', 'Your schedule and room info']) +
          infoCard('🧭 What to expect', ['A waiting area, then you are called in to prep.', 'A judge who stays in character. Treat them like a real client.', 'Follow-up questions near the end. It is fine to pause before answering.', 'A friendly greeting at the start and a thank-you at the end.']) +
          infoCard('😮‍💨 Handling nerves', ['Box breathing: in 4, hold 4, out 4, hold 4. Repeat three times.', 'Call the jitters excitement. Your body reacts the same way to both.', 'Memorize your first two sentences so you start strong.', 'If you blank, restate the problem and move to the next goal.', 'Slow down. Pauses sound confident.', 'The judge wants you to do well.']) +
        '</div>';
    } else {
      var sorted = PFL_GLOSSARY.slice().sort(function (a, b) { return a[0].localeCompare(b[0]); });
      body.innerHTML =
        '<div class="filter-bar"><label for="gSearch" class="sr-only">Search the glossary</label><div class="pill-search">' + icon('search') + '<input type="search" id="gSearch" placeholder="Search ' + sorted.length + ' terms"></div><span class="muted small" id="gCount" aria-live="polite"></span></div>' +
        '<section class="panel" id="gList"></section>';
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
        U.$('#gList').innerHTML = html || '<p class="empty">No terms match.</p>';
        U.$('#gCount').textContent = list.length + ' of ' + sorted.length + ' terms';
      };
      U.$('#gSearch').addEventListener('input', draw);
      draw();
    }
  }
  function step(n, t, sub, text) {
    return '<div class="stat-card" style="min-height:0"><div class="row"><span class="chip chip-gold">Step ' + n + '</span><span class="muted small">' + sub + '</span></div><h3 style="margin:.2rem 0 0">' + t + '</h3><p class="muted" style="margin:0">' + text + '</p></div>';
  }
  function infoCard(title, items) {
    return '<section class="panel" style="margin:0"><h2>' + title + '</h2><ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></section>';
  }

  /* ---------- Settings ---------- */
  function settings() {
    var s = Settings.get();
    var theme = document.documentElement.getAttribute('data-theme');
    main.innerHTML =
      '<div class="page-head"><div class="ph-text"><h1>Settings</h1><p>Everything saves in this browser only. No account needed.</p></div></div>' +
      '<section class="panel"><h2>Profile &amp; look</h2>' +
        setting('Display name', 'Shown in the sidebar and on your dashboard.', '<input type="text" id="sName" maxlength="30" placeholder="Your first name" value="' + esc(s.name) + '">') +
        setting('Dark mode', 'Switch between the dark and light theme.', sw('sDark', theme !== 'light')) +
        setting('Reduce motion', 'Turns off the flashcard flip animation and other movement.', sw('sMotion', s.reduceMotion)) +
      '</section>' +
      '<section class="panel"><h2>Role-play timers</h2>' +
        setting('Prep time (minutes)', 'Real events give about 10 minutes.', '<input type="number" id="sPrep" min="1" max="30" value="' + s.prepMin + '">') +
        setting('Presentation time (minutes)', 'Real events allow up to 10 minutes.', '<input type="number" id="sPresent" min="1" max="30" value="' + s.presentMin + '">') +
        setting('Warning at (minutes left)', 'When the "wrap it up" alert appears.', '<input type="number" id="sWarn" min="1" max="10" value="' + s.warnMin + '">') +
        setting('Start presenting when prep ends', 'Moves you to the presentation automatically, like the real event.', sw('sAuto', s.autoAdvance)) +
        setting('Speech-to-text language', 'Used by the mic in the Speak tab.', '<div class="pill-select"><select id="sLang">' +
          [['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['en-CA', 'English (Canada)'], ['en-IN', 'English (India)'], ['es-US', 'Spanish (US)']].map(function (l) { return '<option value="' + l[0] + '"' + (s.speechLang === l[0] ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('') + '</select></div>') +
        '<div class="row" style="margin-top:1rem"><button class="btn btn-sm" id="sDefaults">' + icon('reset', 'ico-sm') + ' Restore timer defaults</button></div>' +
      '</section>' +
      '<section class="panel"><h2>Your data</h2>' +
        setting('Back up progress', 'Download a file with your scores and notes, to move to another device.', '<button class="btn btn-sm" id="sExport">Download backup</button>') +
        setting('Restore from backup', 'Load a backup file you downloaded earlier.', '<label class="btn btn-sm" style="margin:0">Choose file<input type="file" id="sImport" accept="application/json,.json" class="sr-only"></label>') +
        setting('Reset all progress', 'Clears flashcards, quiz scores, role-play scores and notes on this device.', '<button class="btn btn-sm btn-danger" id="sReset">Reset</button>') +
      '</section>';

    var save = function () {
      var clamp = function (v, lo, hi, d) { v = parseInt(v, 10); return isNaN(v) ? d : Math.min(hi, Math.max(lo, v)); };
      var ns = Settings.set({
        name: U.$('#sName').value.trim().slice(0, 30),
        prepMin: clamp(U.$('#sPrep').value, 1, 30, 10),
        presentMin: clamp(U.$('#sPresent').value, 1, 30, 10),
        warnMin: clamp(U.$('#sWarn').value, 1, 10, 2),
        autoAdvance: U.$('#sAuto').checked,
        reduceMotion: U.$('#sMotion').checked,
        speechLang: U.$('#sLang').value
      });
      document.documentElement.classList.toggle('reduce-motion', ns.reduceMotion);
      updateProgress();
      return ns;
    };
    U.$all('#main input[type="text"], #main input[type="number"]').forEach(function (el) { el.addEventListener('change', function () { save(); U.toast('Saved'); }); });
    ['#sAuto', '#sMotion', '#sLang'].forEach(function (id) { U.$(id).addEventListener('change', function () { save(); U.toast('Saved'); }); });
    U.$('#sDark').addEventListener('change', function (e) { setTheme(e.target.checked ? 'dark' : 'light'); });
    U.$('#sDefaults').addEventListener('click', function () {
      var d = Settings.DEFAULTS;
      U.$('#sPrep').value = d.prepMin; U.$('#sPresent').value = d.presentMin; U.$('#sWarn').value = d.warnMin; U.$('#sAuto').checked = d.autoAdvance;
      save(); U.toast('Timer defaults restored');
    });
    U.$('#sExport').addEventListener('click', function () {
      var data = { app: 'pfl-prep', version: 1, exported: new Date().toISOString(), data: {} };
      DATA_KEYS().forEach(function (k) { var v = Store.get(k, null); if (v !== null) data.data[k] = v; });
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pfl-prep-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    U.$('#sImport').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var obj = JSON.parse(r.result);
          if (!obj || obj.app !== 'pfl-prep' || typeof obj.data !== 'object') throw new Error('bad file');
          var allowed = DATA_KEYS();
          Object.keys(obj.data).forEach(function (k) { if (allowed.indexOf(k) !== -1) Store.set(k, obj.data[k]); });
          U.toast('Backup restored');
          route();
        } catch (err) { U.toast('That file is not a PFL Prep backup'); }
      };
      r.readAsText(f);
    });
    U.$('#sReset').addEventListener('click', resetAll);
  }
  function DATA_KEYS() { return ['fcMastered', 'fcPrefs', 'quizScores', 'quizPrefs', 'rpHistory', 'rpFilters', 'guidesRead', 'settings'].concat(PFL_SCENARIOS.map(function (s) { return 'rpNotes.' + s.id; })); }
  function setting(title, sub, control) {
    return '<div class="setting"><div class="st-text"><strong>' + title + '</strong><span>' + sub + '</span></div>' + control + '</div>';
  }
  function sw(id, on) { return '<label class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span></span><span class="sr-only">Toggle</span></label>'; }
  function resetAll() {
    if (!confirm('Reset ALL progress on this device? This cannot be undone.')) return;
    ['fcMastered', 'fcPrefs', 'quizScores', 'quizPrefs', 'rpHistory', 'rpFilters', 'guidesRead'].forEach(Store.remove);
    PFL_SCENARIOS.forEach(function (s) { Store.remove('rpNotes.' + s.id); });
    U.toast('All progress reset');
    route();
  }

  /* ---------- Progress ---------- */
  function progress() {
    var st = stats();
    var sc = Store.get('quizScores', {}) || {};
    main.innerHTML =
      '<div class="crumb"><a href="#/">Dashboard</a> / Progress</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Your progress</h1><p>Saved only in this browser on this device.</p></div>' +
        '<div class="ph-actions"><a class="btn" href="#/settings">Back up or reset</a></div></div>' +
      '<section class="panel"><div class="row" style="gap:1.5rem"><div class="result-ring" style="--p:' + st.overall + '"><div><span><strong>' + st.overall + '%</strong><span class="muted small">ready</span></span></div></div>' +
        '<div class="spacer"><h2 style="margin:0 0 .3rem">Overall readiness</h2><p class="muted" style="margin:0">Average of flashcards mastered (' + st.fcPct + '%), quiz best scores (' + st.qPct + '%) and role-plays completed (' + st.rpPct + '%).</p></div></div></section>' +
      '<div class="grid-2">' +
        '<section class="panel" style="margin:0"><h2>Topics</h2>' + Object.keys(PFL_TOPICS).map(function (k) {
          var t = st.topics[k];
          return '<div style="margin-bottom:1rem"><div class="lv-head row" style="font-size:.95rem"><strong>' + esc(PFL_TOPICS[k]) + '</strong><span class="spacer"></span><span class="muted">' + t.mastered + '/' + t.cards + ' cards · quiz ' + (t.quiz === null ? '–' : t.quiz + '%') + '</span></div><div class="progress green"><span style="width:' + t.pct + '%"></span></div></div>';
        }).join('') + (sc.mixed ? '<p class="muted small">Mixed quiz best: ' + sc.mixed.best + '%</p>' : '') + '</section>' +
        '<section class="panel" style="margin:0"><h2>Role-plays</h2>' + PFL_SCENARIOS.map(function (s) {
          var r = st.history[s.id];
          return '<div class="row" style="padding:.55rem 0;border-bottom:1px solid var(--border-soft)"><a href="#/roleplays/' + s.id + '" style="color:var(--text);text-decoration:none;font-weight:700" class="spacer">' + esc(s.title) + '</a>' +
            (r ? '<span class="chip chip-gold">' + r.best + '/4 best</span><span class="muted small">' + r.tries + ' tr' + (r.tries === 1 ? 'y' : 'ies') + '</span>' : '<span class="muted small">Not yet</span>') + '</div>';
        }).join('') + '</section>' +
      '</div>';
  }

  /* ---------- About ---------- */
  function about() {
    main.innerHTML =
      '<div class="page-head"><div class="ph-text"><h1>About</h1><p>A free, student-made study project.</p></div></div>' +
      '<section class="panel"><p>PFL Prep helps students practice Personal Financial Literacy role-plays: timed prep and presentation, speaking or typing your answer, scoring yourself on the goals, and drilling the concepts with flashcards, quizzes and study guides.</p>' +
      '<p><strong>Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.</strong> All flashcards, scenarios, quiz questions and explanations are original. Nothing here is copied from official exams, practice tests, past role-plays or official performance indicators. For official rules and materials, use your chapter advisor and official event guidelines.</p>' +
      '<p>Financial figures such as interest rates, deposit insurance limits, tax brackets and contribution limits change over time. Always check current figures from official sources. Nothing on this site is personal financial advice.</p>' +
      '<h2>Privacy</h2><p>No accounts, no tracking, no server. Progress is stored only in this browser. Speech-to-text uses your browser\'s built-in feature; some browsers send audio to their own service to transcribe it. Fonts load from Google Fonts.</p>' +
      '<h2>Contribute</h2><p>All content lives in simple files in the <code>data/</code> folder, so adding a flashcard, scenario or quiz question means copying one entry and editing it.</p>' +
      '<a class="btn" href="https://github.com/sourishde17-netizen/pfl-prep" target="_blank" rel="noopener">View source / suggest content ' + icon('external', 'ico-sm') + '</a></section>';
  }

  function notFound() {
    main.innerHTML = '<section class="panel empty"><h1>Page not found</h1><p>That page doesn\'t exist.</p><a class="btn btn-light" href="#/">Go to dashboard</a></section>';
  }

  /* ---------- Sidebar progress ---------- */
  function updateProgress() {
    var st = stats();
    var s = Settings.get();
    var av = document.getElementById('sbAvatar');
    if (av) av.style.setProperty('--p', st.overall);
    var nm = s.name || 'Student';
    document.getElementById('sbName').textContent = nm;
    document.getElementById('sbInitial').textContent = nm.charAt(0).toUpperCase();
    document.getElementById('sbProgress').textContent = st.overall + '% ready · ' + st.mastered + ' cards';
  }

  /* ---------- Router ---------- */
  var routes = {
    '': dashboard,
    roleplays: function (p) { return RolePlay.render(main, p); },
    flashcards: function () { return Flashcards.render(main); },
    guides: function (p) { return Guides.render(main, p); },
    quizzes: function (p) { return Quiz.render(main, p); },
    info: info, settings: settings, progress: progress, about: about
  };
  var titles = { '': 'Dashboard', roleplays: 'Role-plays', flashcards: 'Flashcards', guides: 'Learn', quizzes: 'Quizzes', info: 'Event info', settings: 'Settings', progress: 'Your progress', about: 'About' };

  function route() {
    if (typeof cleanupFn === 'function') { try { cleanupFn(); } catch (e) {} }
    cleanupFn = null;
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    var name = parts[0] || '';
    var fn = routes[name];
    var prevHash = location.hash;
    if (!fn) { notFound(); name = null; }
    else cleanupFn = fn(parts.slice(1)) || null;
    if (location.hash !== prevHash) return;
    document.title = (name === null ? 'Not found' : titles[name]) + ' · PFL Prep';
    U.$all('#siteNav a').forEach(function (a) {
      var target = a.getAttribute('href').replace(/^#\/?/, '');
      var active = target === name || (name === 'progress' && target === '');
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeMenu();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    updateProgress();
  }

  /* ---------- Sidebar + theme ---------- */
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
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var next = t === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    document.getElementById('themeLabel').textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0d1420' : '#f3f6fb');
    Store.set('theme', t);
    var sd = document.getElementById('sDark');
    if (sd) sd.checked = t === 'dark';
  }
  themeBtn.addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
  setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  window.addEventListener('hashchange', route);
  route();

  return { updateProgress: updateProgress, route: route, stats: stats };
})();
