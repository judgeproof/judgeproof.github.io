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

  /* ---------- Dashboard (bento) ---------- */
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function daysUntil(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return null;
    var p = iso.split('-'), t = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date();
    n = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((t - n) / 86400000);
  }
  function greeting() { var h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }

  function dashboard() {
    var st = stats();
    var set = Settings.get();
    var name = set.name;
    var keys = Object.keys(PFL_TOPICS);
    var sc = Store.get('quizScores', {}) || {};
    var next = PFL_SCENARIOS.filter(function (s) { return !st.history[s.id]; })[0] || PFL_SCENARIOS[0];
    // Quiz pick for today's plan: an untried topic first, else the lowest best score.
    var qTopic = keys.filter(function (k) { return !sc[k]; })[0] ||
      keys.slice().sort(function (a, b) { return sc[a].best - sc[b].best; })[0];
    var left = PFL_FLASHCARDS.length - st.mastered;
    var mCount = Quiz.mistakes.count();
    var tk = todayKey();
    var done = Store.get('plan.' + tk, {}) || {};
    var plan = [
      { id: 'fc', href: '#/flashcards', title: left ? 'Review flashcards' : 'Flashcard refresher', sub: (left ? left + ' still learning' : 'All mastered') + ' · about 8 min' },
      mCount >= 3
        ? { id: 'qz', href: '#/quizzes/mistakes', title: 'Mistake review', sub: Math.min(mCount, 15) + ' questions you missed · about 6 min' }
        : { id: 'qz', href: '#/quizzes/' + qTopic, title: 'Quiz: ' + PFL_TOPICS[qTopic], sub: PFL_QUIZZES[qTopic].length + ' questions · about 7 min' },
      { id: 'rp', href: '#/roleplays/' + next.id, title: 'Role-play: ' + next.title, sub: 'About 20 min · timed like the event' }
    ];
    var firstOpen = plan.filter(function (p) { return !done[p.id]; })[0];

    var days = daysUntil(set.eventDate);
    var countdown = days === null
      ? '<span class="bt-label">Competition countdown</span><p class="bt-title" style="color:#fff">Set your event date</p>' +
        '<div class="date-set"><label class="sr-only" for="evDate">Event date</label><input type="date" id="evDate"><button class="btn btn-sm btn-light" id="evSave">Save</button></div>'
      : '<span class="bt-label">Competition countdown</span>' +
        '<p class="bt-big">' + (days < 0 ? 'Done' : days) + (days >= 0 ? '<small> ' + (days === 1 ? 'day' : 'days') + '</small>' : '') + '</p>' +
        '<span class="bt-foot">' + esc(new Date(set.eventDate + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })) + ' · <button class="linkish" id="evEdit">change</button></span>';

    // Last 8 practiced role-plays by date.
    var recent = PFL_SCENARIOS.filter(function (s) { return st.history[s.id]; })
      .sort(function (a, b) { return (st.history[a.id].date || '').localeCompare(st.history[b.id].date || ''); }).slice(-8);
    var bars = '';
    for (var i = 0; i < 8; i++) {
      var r = recent[i];
      if (r) { var v = st.history[r.id].last; bars += '<i class="' + (i >= recent.length - 2 ? 'hi' : '') + '" style="height:' + Math.max(v / 4 * 100, 6) + '%" title="' + esc(r.title) + ': ' + v + '/4"></i>'; }
      else bars += '<i class="empty" style="height:12%"></i>';
    }
    var avg = recent.length ? (recent.reduce(function (n, r) { return n + st.history[r.id].last; }, 0) / recent.length).toFixed(1) : null;
    var best = recent.slice().sort(function (a, b) { return st.history[b.id].best - st.history[a.id].best; })[0];

    var term = PFL_GLOSSARY[Math.floor(Date.now() / 86400000) % PFL_GLOSSARY.length];

    var topicCards = keys.map(function (k) {
      var t = st.topics[k];
      return '<a class="bt topic-card" style="--tc:' + Art.color(k) + '" href="#/guides/' + k + '"><span class="tc-top"><strong>' + esc(PFL_TOPICS[k]) + '</strong><span>' + t.pct + '%</span></span>' +
        '<span class="tc-sub">' + t.mastered + '/' + t.cards + ' cards · ' + (t.quiz === null ? 'no quiz yet' : 'quiz best ' + t.quiz + '%') + '</span>' +
        '<span class="thin" aria-hidden="true"><span style="width:' + t.pct + '%"></span></span></a>';
    }).join('');

    var lib = PFL_SCENARIOS.slice(0, 6).map(function (s) {
      var h = st.history[s.id];
      return '<li style="--tc:' + Art.color(s.topic) + '"><span class="t">' + esc(s.title) + '</span><span class="m">' + esc(U.topicName(s.topic)) + '</span><span class="m">' + esc(s.level) + '</span>' +
        '<span class="m keep">' + (h ? 'Best ' + h.best + '/4' : 'Not tried') + '</span><a class="go" href="#/roleplays/' + s.id + '" aria-label="Start ' + esc(s.title) + '">Start</a></li>';
    }).join('');

    main.innerHTML =
      '<section class="dash-banner" aria-labelledby="helloH"><div class="db-in">' +
        '<h1 id="helloH">' + greeting() + (name ? ', ' + esc(name) : '') + '.</h1>' +
        '<p>' + esc(EVENT.blurb) + '</p>' +
        '<div class="db-actions"><a class="btn-outline-w" href="#/roleplays/random">' + icon('mic', 'ico-sm') + ' Start a role-play</a>' +
          '<a class="more-link" href="#/cram">Cram mode <span class="mc">' + icon('arrow') + '</span></a></div></div>' +
        '<svg class="db-art" viewBox="0 0 200 200" aria-hidden="true"><path d="M20 150l45-45 30 30 70-80" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="165" cy="55" r="12" fill="#fff"/></svg>' +
        '<div class="stripe" aria-hidden="true"></div></section>' +
      (days !== null && days >= 0 && days <= 3
        ? '<a class="cram-banner" href="#/cram"><span class="cb-icon">' + icon('flag') + '</span><span class="spacer"><strong>' + (days === 0 ? 'Your event is today.' : days === 1 ? 'Your event is tomorrow.' : 'Your event is in ' + days + ' days.') + '</strong> Open cram mode for a focused plan, judge drill and every formula.</span>' + icon('arrow') + '</a>'
        : '') +
      '<div class="bento">' +
        '<section class="bt bt-plan" aria-labelledby="planH">' +
          '<div class="bt-head"><h2 id="planH">Today\'s plan</h2><span class="muted small">About 35 min</span></div>' +
          plan.map(function (p) {
            return '<div class="plan-item' + (done[p.id] ? ' done' : '') + '"><input type="checkbox" data-plan="' + p.id + '" aria-label="Mark done: ' + esc(p.title) + '"' + (done[p.id] ? ' checked' : '') + '>' +
              '<a href="' + p.href + '"><strong>' + esc(p.title) + '</strong><span>' + esc(p.sub) + '</span></a></div>';
          }).join('') +
          (firstOpen ? '<a class="plan-go" href="' + firstOpen.href + '">' + (Object.keys(done).length ? 'Continue plan' : 'Start plan') + icon('arrow', 'ico-sm') + '</a>'
                     : '<p class="plan-go" style="cursor:default">' + icon('check', 'ico-sm') + ' Plan done for today</p>') +
        '</section>' +
        '<section class="bt bt-hero" aria-label="Competition countdown">' + countdown + '</section>' +
        '<section class="bt" aria-label="Event readiness"><span class="bt-label">Event readiness</span>' +
          '<div class="ring" style="--p:' + st.overall + '" role="img" aria-label="' + st.overall + '% ready"><span>' + st.overall + '%</span></div>' +
          '<span class="bt-foot">Cards, quizzes and role-plays</span></section>' +
        '<section class="bt bt-gold" aria-label="Term of the day"><span class="bt-label">Term of the day</span>' +
          '<p class="bt-title" style="font-size:1.45rem">' + esc(term[0]) + '</p><span class="small" style="color:var(--text-2);line-height:1.5">' + esc(term[1]) + '</span>' +
          '<a href="#/info/glossary" style="margin-top:auto;font-weight:700">Open glossary</a></section>' +
        '<section class="bt" aria-label="Flashcards"><span class="bt-label">Flashcards</span>' +
          '<p class="bt-big" style="font-size:2.8rem">' + left + '</p><span class="small muted">still learning of ' + PFL_FLASHCARDS.length + '</span>' +
          '<a class="pill-link" href="#/flashcards">Review now</a></section>' +
        '<section class="bt bt-wide" aria-labelledby="scoreH"><div class="bt-head"><h2 id="scoreH" style="font-size:1.1rem">Role-play scores</h2><span class="muted small">Goals covered, last 8</span></div>' +
          '<div class="bars" role="img" aria-label="' + (recent.length ? 'Goals covered in your last ' + recent.length + ' role-plays' : 'No role-plays yet') + '">' + bars + '</div>' +
          '<span class="bt-foot">' + (avg ? 'Average ' + avg + ' / 4 · best: ' + esc(best.title) : 'Finish a role-play to see your scores here') + '</span></section>' +
        (mCount
          ? '<a class="bt" href="#/quizzes/mistakes"><span class="bt-icon">' + icon('reset') + '</span><span class="bt-tile-title">Mistake review</span><span class="small muted">' + mCount + ' question' + (mCount === 1 ? '' : 's') + ' to fix</span></a>'
          : '<a class="bt" href="#/quizzes/mixed"><span class="bt-icon">' + icon('shuffle') + '</span><span class="bt-tile-title">Mixed quiz</span><span class="small muted">15 random questions</span></a>') +
        '<a class="bt" href="#/guides/all/cheat"><span class="bt-icon gold">' + icon('print') + '</span><span class="bt-tile-title">Cheat sheet</span><span class="small muted">One printable page</span></a>' +
      '</div>' +
      '<section class="dash-section" aria-labelledby="topicsH"><div class="bt-head"><h2 id="topicsH">Topics</h2><a class="more-link" href="#/guides">Study guides <span class="mc">' + icon('arrow') + '</span></a></div>' +
        '<div class="topic-grid">' + topicCards + '</div></section>' +
      '<section class="dash-section" aria-labelledby="libH"><div class="bt-head"><h2 id="libH">Role-play library</h2><a class="more-link" href="#/roleplays">All ' + PFL_SCENARIOS.length + ' scenarios <span class="mc">' + icon('arrow') + '</span></a></div>' +
        '<ul class="rp-lib">' + lib + '</ul></section>';

    U.$all('[data-plan]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        Sfx.play(cb.checked ? 'check' : 'uncheck');
        var d = Store.get('plan.' + tk, {}) || {};
        if (cb.checked) d[cb.getAttribute('data-plan')] = true; else delete d[cb.getAttribute('data-plan')];
        Store.set('plan.' + tk, d);
        dashboard();
        var again = U.$('[data-plan="' + cb.getAttribute('data-plan') + '"]'); if (again) again.focus();
      });
    });
    var sv = U.$('#evSave');
    if (sv) sv.addEventListener('click', function () {
      var v = U.$('#evDate').value;
      if (!v) { U.toast('Pick a date first'); return; }
      Settings.set({ eventDate: v }); Sfx.play('save'); dashboard(); U.toast('Event date saved');
    });
    var ed = U.$('#evEdit');
    if (ed) ed.addEventListener('click', function () { Settings.set({ eventDate: '' }); dashboard(); var d = U.$('#evDate'); if (d) d.focus(); });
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
        '<section class="panel"><h2>How a ' + EVENT.code + ' role-play works</h2>' +
          '<div class="grid-3">' +
            step(1, 'Read & prep', 'About ' + (EVENT.prepMin || 10) + ' minutes', (EVENT.team ? 'You and your partner get a case study' : 'You get a scenario') + ', a role and a list of goals (performance indicators). Plan and take notes.') +
            step(2, 'Present', 'Up to ' + (EVENT.presentMin || 10) + ' minutes', 'Meet the judge, who plays a character like a client, parent or boss. Explain, advise and use numbers.') +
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
      '<div class="page-head"><div class="ph-text"><h1>Settings</h1><p>' + (ACCOUNTS ? 'Your progress saves to your account, so it works on any device.' : 'Everything saves in this browser only.') + '</p></div></div>' +
      (ACCOUNTS ? '<section class="panel" id="acctPanel"><h2>Account</h2><p class="muted">Loading your account…</p></section>' : '') +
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
        setting('Sound effects', 'Chimes for right and wrong answers, card flips, timers and more.', sw('sSound', s.sound !== false)) +
        setting('Sound volume', 'How loud the sound effects are.', '<div class="row" style="gap:.6rem"><input type="range" id="sVol" min="0" max="100" step="5" value="' + Math.round((typeof s.soundVol === 'number' ? s.soundVol : 0.6) * 100) + '" aria-label="Sound volume" style="width:160px;min-height:0;padding:0"><button class="btn btn-sm" id="sSoundTest">' + icon('play', 'ico-sm') + ' Test</button></div>') +
        setting('Judge reads questions aloud', 'During your presentation the judge asks follow-up questions. Turn this on to hear them spoken.', sw('sVoice', s.judgeVoice)) +
        setting('Judge voice', 'Voices marked Natural or Online sound the most human. Edge and Chrome have the best ones.', '<div class="row" style="gap:.5rem"><div class="pill-select"><select id="sVoiceName" aria-label="Judge voice"><option value="">Best available</option></select></div><button class="btn btn-sm" id="sVoiceTest">' + icon('play', 'ico-sm') + ' Preview</button></div>') +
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
        judgeVoice: U.$('#sVoice').checked,
        sound: U.$('#sSound').checked,
        soundVol: (+U.$('#sVol').value || 0) / 100,
        voiceName: U.$('#sVoiceName').value,
        reduceMotion: U.$('#sMotion').checked,
        speechLang: U.$('#sLang').value
      });
      document.documentElement.classList.toggle('reduce-motion', ns.reduceMotion);
      updateProgress();
      return ns;
    };
    U.$all('#main input[type="text"], #main input[type="number"]').forEach(function (el) { el.addEventListener('change', function () { save(); U.toast('Saved'); }); });
    var fillVoices = function () {
      var sel = U.$('#sVoiceName'); if (!sel) return;
      var vs = Voice.list(U.$('#sLang').value || 'en-US');
      sel.innerHTML = '<option value="">Best available' + (vs[0] ? ' (' + esc(vs[0].name) + ')' : '') + '</option>' +
        vs.map(function (v) { return '<option value="' + esc(v.name) + '">' + esc(v.name) + '</option>'; }).join('');
      sel.value = Settings.get().voiceName || '';
      if (sel.value !== (Settings.get().voiceName || '')) sel.value = '';
    };
    fillVoices();
    if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = fillVoices;
    U.$('#sSoundTest').addEventListener('click', function () { Sfx.play('correct'); setTimeout(function () { Sfx.play('wrong'); }, 600); });
    U.$('#sSound').addEventListener('change', function () { setTimeout(syncSound, 0); });
    U.$('#sVoiceTest').addEventListener('click', function () {
      if (!Voice.supported) { U.toast('This browser cannot speak text'); return; }
      Voice.speak('Hi, thanks for meeting with me. I have a couple of questions about my budget.', { lang: U.$('#sLang').value, voice: U.$('#sVoiceName').value });
    });
    ['#sAuto', '#sVoice', '#sVoiceName', '#sSound', '#sVol', '#sMotion', '#sLang'].forEach(function (id) { U.$(id).addEventListener('change', function () { save(); U.toast('Saved'); }); });
    U.$('#sDark').addEventListener('change', function (e) { setTheme(e.target.checked ? 'dark' : 'light'); });
    U.$('#sDefaults').addEventListener('click', function () {
      var d = Settings.DEFAULTS;
      U.$('#sPrep').value = d.prepMin; U.$('#sPresent').value = d.presentMin; U.$('#sWarn').value = d.warnMin; U.$('#sAuto').checked = d.autoAdvance;
      save(); U.toast('Timer defaults restored');
    });
    U.$('#sExport').addEventListener('click', function () {
      var data = { app: 'glassready', version: 1, exported: new Date().toISOString(), data: {} };
      DATA_KEYS().forEach(function (k) { var v = Store.get(k, null); if (v !== null) data.data[k] = v; });
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'glassready-backup-' + new Date().toISOString().slice(0, 10) + '.json';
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
          if (!obj || (obj.app !== 'pfl-prep' && obj.app !== 'glassready') || typeof obj.data !== 'object') throw new Error('bad file');
          var allowed = DATA_KEYS();
          Object.keys(obj.data).forEach(function (k) { if (allowed.indexOf(k) !== -1) Store.set(k, obj.data[k]); });
          U.toast('Backup restored');
          route();
        } catch (err) { U.toast('That file is not a GlassReady backup'); }
      };
      r.readAsText(f);
    });
    U.$('#sReset').addEventListener('click', resetAll);
    fillAccount();
  }

  /* ---------- Account panel (accounts come from js/account.js) ---------- */
  var ACCOUNTS = !!(window.GR_FIREBASE && window.GR_FIREBASE.apiKey);
  var GRADES = ['9th', '10th', '11th', '12th', 'College', 'Middle school', 'Advisor or teacher', 'Other'];
  function fillAccount() {
    var box = U.$('#acctPanel'), A = window.GRAccount;
    if (!box || !A) return;
    var p = A.profile || {};
    box.innerHTML = '<h2>Account</h2>' +
      setting('Signed in as', esc(A.email || 'Google account'), '<button class="btn btn-sm" id="aOut">Log out</button>') +
      setting('School or DECA chapter', 'Helps us see which chapters use GlassReady.', '<input type="text" id="aSchool" maxlength="80" value="' + esc(p.school || '') + '">') +
      setting('Grade', 'Change it when the school year changes.', '<div class="pill-select"><select id="aGrade">' + GRADES.map(function (g) { return '<option' + (p.grade === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select></div>') +
      setting('Delete account', 'Permanently deletes your account, profile and saved progress.', '<button class="btn btn-sm btn-danger" id="aDelete">Delete</button>');
    function saveProf() {
      var school = U.$('#aSchool').value.trim(), grade = U.$('#aGrade').value;
      if (!school) { U.toast('Add your school or chapter'); return; }
      A.updateProfile({ school: school, grade: grade }).then(function () { U.toast('Account updated'); }, function (e) { U.toast(A.niceError(e)); });
    }
    U.$('#aSchool').addEventListener('change', saveProf);
    U.$('#aGrade').addEventListener('change', saveProf);
    U.$('#aOut').addEventListener('click', function () { A.signOut(); });
    U.$('#aDelete').addEventListener('click', function () {
      if (!confirm('Delete your GlassReady account and all saved progress? This cannot be undone.')) return;
      A.deleteAccount().catch(function (e) { U.toast(A.niceError(e)); });
    });
  }
  document.addEventListener('gr:account', fillAccount);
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
      '<section class="panel"><p>GlassReady helps students practice for DECA competitive events: role-plays and case studies: timed prep and presentation, speaking or typing your answer, scoring yourself on the goals, and drilling the concepts with flashcards, quizzes and study guides.</p>' +
      '<p><strong>Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.</strong> All flashcards, scenarios, quiz questions and explanations are original. Nothing here is copied from official exams, practice tests, past role-plays or official performance indicators. For official rules and materials, use your chapter advisor and official event guidelines.</p>' +
      '<p>Financial figures such as interest rates, deposit insurance limits, tax brackets and contribution limits change over time. Always check current figures from official sources. Nothing on this site is personal financial advice.</p>' +
      '<h2>Privacy</h2><p>' + (ACCOUNTS ? 'You sign in with Google or an email and password. Your profile (optional first name, school or chapter, grade and main event) and your progress are stored in your GlassReady account, which runs on Google Firebase, so they work on any device. Nothing is sold, shared or used for ads, and you can delete your account and everything in it from Settings at any time.' : 'No accounts, no tracking, no server. Progress is stored only in this browser.') + ' Speech-to-text uses your browser\'s built-in feature; some browsers send audio to their own service to transcribe it. Fonts load from Google Fonts.</p>' +
      '<h2>Contribute</h2><p>All content lives in simple files in the <code>data/</code> folder, so adding a flashcard, scenario or quiz question means copying one entry and editing it.</p>' +
      '<div class="row" style="gap:.6rem;flex-wrap:wrap"><button class="btn btn-gold" data-feedback>Send feedback</button><a class="btn" href="privacy.html">Privacy and terms</a><a class="btn" href="https://github.com/sourishde17-netizen/glassready" target="_blank" rel="noopener">View source ' + icon('external', 'ico-sm') + '</a></div></section>';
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
    cram: function () { return Cram.render(main); },
    exam: function () { return Exam.render(main); },
    info: info, settings: settings, progress: progress, about: about
  };
  var titles = { '': 'Dashboard', roleplays: 'Role-plays', flashcards: 'Flashcards', guides: 'Learn', quizzes: 'Quizzes', cram: 'Cram mode', exam: 'Mock exam', info: 'Event info', settings: 'Settings', progress: 'Your progress', about: 'About' };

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
    document.title = (name === null ? 'Not found' : titles[name]) + ' · ' + EVENT.code + ' · GlassReady';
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

  var soundBtn = document.getElementById('soundBtn');
  function syncSound() {
    var onS = Settings.get().sound !== false;
    document.documentElement.classList.toggle('muted', !onS);
    soundBtn.setAttribute('aria-pressed', String(onS));
    soundBtn.setAttribute('aria-label', onS ? 'Turn sound off' : 'Turn sound on');
    document.getElementById('soundLabel').textContent = onS ? 'Sound on' : 'Sound off';
    var ss = document.getElementById('sSound'); if (ss) ss.checked = onS;
  }
  soundBtn.addEventListener('click', function () {
    var onS = Settings.get().sound === false;
    Settings.set({ sound: onS }); syncSound();
    if (onS) Sfx.play('check');
    U.toast(onS ? 'Sound on' : 'Sound off');
  });
  syncSound();

  var themeBtn = document.getElementById('themeBtn');
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var next = t === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    document.getElementById('themeLabel').textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0B0B0E' : '#FFFFFF');
    Store.set('themeV2', t);
    var sd = document.getElementById('sDark');
    if (sd) sd.checked = t === 'dark';
  }
  function rerender() { if (!/^#\/roleplays\/./.test(location.hash) || /random$/.test(location.hash)) route(); }
  themeBtn.addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); rerender(); });
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  window.addEventListener('hashchange', function () { if (window.PageMotion) PageMotion.go(route); else route(); });
  route();

  return { updateProgress: updateProgress, route: route, stats: stats };
})();
