/* Practice role-plays: list -> brief -> prep (10 min) -> presentation (10 min) -> self-review. */
window.RolePlay = (function () {
  var esc = U.esc;
  var PREP_SECONDS = 10 * 60;
  var PRESENT_SECONDS = 10 * 60;
  var WARN_AT = 2 * 60;

  var TIPS = [
    ['Greeting', 'Introduce yourself in character, shake hands (or the virtual version), and thank the judge for meeting.'],
    ['Restate the problem', 'Sum up the judge\'s situation in a sentence or two so they know you understood it.'],
    ['Use the vocabulary', 'Work in correct financial terms (APR, net pay, deductible...) and explain each one simply.'],
    ['Give reasons and numbers', 'Back every recommendation with a "because" and a quick calculation or example.'],
    ['Cover every goal', 'Hit each of the four goals, in order, so the judge can check them off.'],
    ['Check for understanding', 'Pause to ask "Does that make sense?" or invite questions.'],
    ['Close strong', 'Summarize your recommendations, give a next step, and thank the judge.']
  ];

  var cur = null; // active session

  function history() { return Store.get('rpHistory', {}) || {}; }

  /* ---------- List ---------- */
  function renderList(main) {
    var h = history();
    var done = PFL_SCENARIOS.filter(function (s) { return h[s.id]; }).length;
    var tiles = PFL_SCENARIOS.map(function (s) {
      var rec = h[s.id];
      return '<a class="tile" href="#/roleplays/' + esc(s.id) + '">' +
        '<div class="row"><span class="chip">' + esc(U.topicName(s.topic)) + '</span><span class="chip chip-alt">' + esc(s.level) + '</span>' +
        (rec ? '<span class="spacer"></span><span class="chip" title="Best self-score">✓ ' + rec.best + '/4</span>' : '') + '</div>' +
        '<h3>' + esc(s.title) + '</h3>' +
        '<p><strong>Judge:</strong> ' + esc(s.judge) + '</p>' +
      '</a>';
    }).join('');
    main.innerHTML =
      '<div class="page-head"><h1>Practice role-plays</h1>' +
      '<p>' + PFL_SCENARIOS.length + ' original scenarios. Each one runs like the real event: read the situation, prep for 10 minutes, then present for up to 10 minutes by typing or speaking. Afterward, score yourself and practice the judge\'s follow-up questions.</p></div>' +
      '<div class="row" style="margin-bottom:1rem"><a class="btn btn-primary" href="#/roleplays/random">🎲 Random scenario</a><span class="muted small">' + done + ' of ' + PFL_SCENARIOS.length + ' completed</span></div>' +
      '<div class="grid">' + tiles + '</div>';
  }

  /* ---------- Session ---------- */
  function renderScenario(main, id) {
    var s = PFL_SCENARIOS.filter(function (x) { return x.id === id; })[0];
    if (!s) {
      main.innerHTML = '<div class="card"><h1>Scenario not found</h1><p><a href="#/roleplays">Back to all role-plays</a></p></div>';
      return;
    }
    cur = { s: s, phase: 'brief', timer: null, rec: null, listening: false, wantListen: false, warned: false, overtime: false };
    main.innerHTML =
      '<p class="no-print"><a href="#/roleplays">← All role-plays</a></p>' +
      '<div class="page-head"><div class="row"><span class="chip">' + esc(U.topicName(s.topic)) + '</span><span class="chip chip-alt">' + esc(s.level) + '</span></div>' +
      '<h1 style="margin-top:.5rem">' + esc(s.title) + '</h1></div>' +
      '<div class="phase-bar" aria-label="Role-play steps"><span data-p="brief">1. Read</span><span data-p="prep">2. Prep</span><span data-p="present">3. Present</span><span data-p="review">4. Review</span></div>' +
      '<div id="rpBody"></div>';
    setPhase('brief');
    return cleanup;
  }

  function briefHTML(s) {
    return '<div class="rp-meta">' +
      '<div class="card"><h3>🧑‍💼 Your role</h3><p>' + esc(s.you) + '</p><h3>🎭 The judge plays</h3><p>' + esc(s.judge) + '</p></div>' +
      '<div class="card"><h3>📋 Situation</h3><p>' + esc(s.situation) + '</p></div>' +
      '</div>' +
      '<div class="card"><h3>🎯 Goals to cover</h3><ol class="rp-goals">' +
      s.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></div>';
  }

  function setPhase(p) {
    var s = cur.s;
    cur.phase = p;
    var order = ['brief', 'prep', 'present', 'review'];
    U.$all('.phase-bar span').forEach(function (el) {
      var i = order.indexOf(el.getAttribute('data-p'));
      el.className = i < order.indexOf(p) ? 'done' : (i === order.indexOf(p) ? 'active' : '');
      if (i === order.indexOf(p)) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current');
    });
    var body = U.$('#rpBody');
    if (cur.timer) { cur.timer.stop(); cur.timer = null; }
    stopListening();

    if (p === 'brief') {
      body.innerHTML = briefHTML(s) +
        '<div class="card"><p>When you start, you get <strong>10 minutes</strong> to prep with a notes box. Your notes stay visible while you present.</p>' +
        '<div class="row"><button class="btn btn-primary" id="rpStart">Start 10-minute prep</button></div></div>';
      U.$('#rpStart').addEventListener('click', function () { setPhase('prep'); });
    }

    if (p === 'prep') {
      var notes = Store.get('rpNotes.' + s.id, '');
      body.innerHTML =
        '<div class="card"><div class="row"><h2 style="margin:0">Prep time</h2><span class="spacer"></span>' +
          '<button class="btn btn-sm" id="rpPause" aria-label="Pause timer">⏸ Pause</button></div>' +
          '<div class="timer" id="rpTimer" role="timer" aria-live="off">10:00</div>' +
          '<p class="sr-only" aria-live="polite" id="rpTimerSr"></p>' +
          '<label for="rpNotes">Your notes (saved automatically)</label>' +
          '<textarea id="rpNotes" placeholder="Jot down an outline: greeting, restate the problem, one point per goal with numbers, closing...">' + esc(notes) + '</textarea>' +
          '<div class="row" style="margin-top:.8rem"><button class="btn btn-primary" id="rpToPresent">I\'m ready: start presenting</button></div>' +
        '</div>' + briefHTML(s);
      U.$('#rpNotes').addEventListener('input', function (e) { Store.set('rpNotes.' + s.id, e.target.value); });
      U.$('#rpToPresent').addEventListener('click', function () { setPhase('present'); });
      startTimer(PREP_SECONDS, function () {
        U.toast('Prep time is up. Time to present!');
        setPhase('present');
      });
    }

    if (p === 'present') {
      var notesNow = Store.get('rpNotes.' + s.id, '');
      cur.warned = false; cur.overtime = false;
      body.innerHTML =
        '<div class="card"><div class="row"><h2 style="margin:0">Presentation</h2><span class="spacer"></span>' +
          '<button class="btn btn-sm" id="rpPause" aria-label="Pause timer">⏸ Pause</button></div>' +
          '<div class="timer" id="rpTimer" role="timer" aria-live="off">10:00</div>' +
          '<p class="sr-only" aria-live="assertive" id="rpTimerSr"></p>' +
          '<div id="rpWarn"></div>' +
          '<p class="muted small">Talk to the judge as if they are in front of you. Type your response, or press the mic and speak. You can mix both.</p>' +
          '<div class="row" style="margin-bottom:.6rem">' +
            '<button class="btn mic-btn" id="rpMic" aria-pressed="false" aria-label="Start speech to text">🎤 Start speaking</button>' +
            '<span class="small muted" id="rpMicStatus"></span>' +
          '</div>' +
          '<div id="rpSpeechMsg"></div>' +
          '<label for="rpResponse">Your response</label>' +
          '<textarea id="rpResponse" style="min-height:240px" placeholder="Hi, I\'m ... Thanks for meeting with me today. I understand that..."></textarea>' +
          '<p class="interim" id="rpInterim" aria-live="polite"></p>' +
          '<div class="row"><span class="small muted" id="rpWords">0 words</span><span class="spacer"></span>' +
          '<button class="btn btn-primary" id="rpSubmit">Finish &amp; review</button></div>' +
        '</div>' +
        (notesNow ? '<div class="card"><h3>Your prep notes</h3><div class="transcript-box">' + esc(notesNow) + '</div></div>' : '') +
        briefHTML(s);
      var resp = U.$('#rpResponse');
      resp.addEventListener('input', updateWords);
      U.$('#rpSubmit').addEventListener('click', function () {
        cur.response = resp.value.trim();
        setPhase('review');
      });
      setupSpeech();
      startTimer(PRESENT_SECONDS, function () {
        cur.overtime = true;
        U.$('#rpTimer').classList.add('over');
        U.$('#rpWarn').innerHTML = '<div class="alert alert-danger" role="alert">⏰ Time is up! In the real event the judge would stop you here. Wrap up and press "Finish &amp; review".</div>';
        stopListening();
      });
    }

    if (p === 'review') {
      var resp2 = cur.response || '';
      var words = resp2 ? resp2.split(/\s+/).length : 0;
      var used = vocabUsed(resp2);
      body.innerHTML =
        '<div class="card"><h2 style="margin-top:0">Score yourself</h2>' +
          '<p class="muted">Read your response, then check each goal you clearly covered. Be as tough as a real judge.</p>' +
          '<ul class="checklist" id="rpGoalList">' + s.goals.map(function (g, i) {
            return '<li><input type="checkbox" id="g' + i + '"><label for="g' + i + '">' + esc(g) + '</label></li>';
          }).join('') + '</ul>' +
          '<div class="row"><span>Goals covered:</span><span class="score-big" id="rpScore">0/4</span></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><h3>Your response</h3><p class="small muted">' + words + ' words' +
            (used.length ? ' · Vocabulary spotted: ' + used.map(esc).join(', ') : '') + '</p>' +
            '<div class="transcript-box">' + (resp2 ? esc(resp2) : '<em>No response recorded.</em>') + '</div></div>' +
          '<div class="card"><h3>💡 Presentation tips checklist</h3><ul class="checklist">' +
            TIPS.map(function (t, i) { return '<li><input type="checkbox" id="t' + i + '"><label for="t' + i + '"><strong>' + esc(t[0]) + ':</strong> ' + esc(t[1]) + '</label></li>'; }).join('') +
          '</ul></div>' +
        '</div>' +
        '<div class="card"><h3>🎤 Likely judge follow-up questions</h3><p class="muted small">Answer each one out loud first, then open it to see what a strong answer covers.</p>' +
          s.followUps.map(function (f, i) {
            return '<details class="qa"><summary>' + (i + 1) + '. "' + esc(f.q) + '"</summary><p>' + esc(f.tip) + '</p></details>';
          }).join('') +
        '</div>' +
        '<div class="row"><button class="btn btn-primary" id="rpSave">Save score</button>' +
          '<button class="btn" id="rpAgain">Try this one again</button>' +
          '<a class="btn" href="#/roleplays/random">Next random scenario</a></div>';
      var updateScore = function () {
        var n = U.$all('#rpGoalList input:checked').length;
        U.$('#rpScore').textContent = n + '/4';
        return n;
      };
      U.$all('#rpGoalList input').forEach(function (cb) { cb.addEventListener('change', updateScore); });
      U.$('#rpSave').addEventListener('click', function () {
        var n = updateScore();
        var h = history();
        var prev = h[s.id];
        h[s.id] = { best: Math.max(n, prev ? prev.best : 0), last: n, date: new Date().toISOString().slice(0, 10), tries: (prev ? prev.tries : 0) + 1 };
        Store.set('rpHistory', h);
        U.toast('Saved: ' + n + '/4 goals covered');
        if (window.App) App.updateProgress();
      });
      U.$('#rpAgain').addEventListener('click', function () { setPhase('brief'); window.scrollTo(0, 0); });
    }
    if (p !== 'brief') window.scrollTo(0, 0);
  }

  function startTimer(seconds, onDone) {
    var el = U.$('#rpTimer');
    var sr = U.$('#rpTimerSr');
    var pauseBtn = U.$('#rpPause');
    var lastMin = null;
    cur.timer = new U.Countdown(seconds, function (rem) {
      el.textContent = U.fmtTime(rem);
      if (cur.phase === 'present' && rem <= WARN_AT && rem > 0) {
        el.classList.add('warn');
        if (!cur.warned) {
          cur.warned = true;
          U.$('#rpWarn').innerHTML = '<div class="alert alert-warn" role="alert">⚠️ 2 minutes left! Start wrapping up and move to your closing.</div>';
        }
      }
      var m = Math.ceil(rem / 60);
      if (m !== lastMin && rem > 0) { lastMin = m; sr.textContent = m + (m === 1 ? ' minute' : ' minutes') + ' remaining'; }
    }, onDone);
    cur.timer.start();
    pauseBtn.addEventListener('click', function () {
      if (!cur.timer || cur.timer.finished) return;
      if (cur.timer.isRunning()) { cur.timer.pause(); pauseBtn.textContent = '▶ Resume'; pauseBtn.setAttribute('aria-label', 'Resume timer'); }
      else { cur.timer.start(); pauseBtn.textContent = '⏸ Pause'; pauseBtn.setAttribute('aria-label', 'Pause timer'); }
    });
  }

  function updateWords() {
    var v = U.$('#rpResponse').value.trim();
    U.$('#rpWords').textContent = (v ? v.split(/\s+/).length : 0) + ' words';
  }

  function vocabUsed(text) {
    var t = ' ' + text.toLowerCase().replace(/[^a-z0-9%()\-\s]/g, ' ') + ' ';
    var terms = PFL_GLOSSARY.map(function (g) { return g[0].replace(/\s*\(.*\)$/, ''); })
      .concat(['net pay', 'gross pay', 'APR', 'APY', '401(k)', 'W-2', 'W-4', '1099', 'utilization']);
    var seen = {};
    var out = [];
    terms.forEach(function (term) {
      var k = term.toLowerCase();
      if (seen[k]) return;
      var re = new RegExp('(^|[^a-z])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?([^a-z]|$)');
      if (re.test(t)) { seen[k] = 1; out.push(term); }
    });
    return out.slice(0, 15);
  }

  /* ---------- Speech to text (Web Speech API) ---------- */
  function speechCtor() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }

  function setupSpeech() {
    var Ctor = speechCtor();
    var btn = U.$('#rpMic');
    var msg = U.$('#rpSpeechMsg');
    if (!Ctor) {
      btn.disabled = true;
      btn.setAttribute('aria-label', 'Speech to text not available in this browser');
      msg.innerHTML = '<div class="alert alert-info">Speech-to-text isn\'t supported in this browser. Try Chrome, Edge or Safari, or just type your response below.</div>';
      return;
    }
    btn.addEventListener('click', function () {
      if (cur.wantListen) stopListening(); else startListening();
    });
  }

  function startListening() {
    var Ctor = speechCtor();
    if (!Ctor || !cur) return;
    var rec;
    try {
      rec = new Ctor();
    } catch (e) {
      showSpeechError('Could not start speech recognition.');
      return;
    }
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = handleResult;
    rec.onerror = function (e) {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        showSpeechError('Microphone access was blocked. Allow the mic in your browser settings, or type instead.');
        cur.wantListen = false;
      } else if (e.error === 'no-speech') {
        // harmless: browser will end and we restart below
      } else if (e.error === 'network') {
        showSpeechError('Speech recognition needs an internet connection in this browser. You can type instead.');
        cur.wantListen = false;
      } else if (e.error !== 'aborted') {
        showSpeechError('Speech recognition error: ' + e.error + '. You can keep typing.');
      }
    };
    rec.onend = function () {
      if (!cur) return;
      cur.listening = false;
      // Browsers stop after silence; keep going if the student didn't press stop.
      if (cur && cur.wantListen && cur.rec === rec && cur.phase === 'present') {
        try { rec.start(); cur.listening = true; return; } catch (e) {}
      }
      micUI(false);
    };
    cur.rec = rec;
    cur.wantListen = true;
    try {
      rec.start();
      cur.listening = true;
      micUI(true);
    } catch (e) {
      cur.wantListen = false;
      showSpeechError('Could not start the microphone. You can type instead.');
    }
  }

  function stopListening() {
    if (!cur) return;
    cur.wantListen = false;
    if (cur.rec) { try { cur.rec.stop(); } catch (e) {} }
    cur.rec = null;
    cur.listening = false;
    var interim = U.$('#rpInterim');
    if (interim) interim.textContent = '';
    micUI(false);
  }

  /* Exposed so the self-test can feed a fake recognition event. */
  function handleResult(e) {
    var box = U.$('#rpResponse');
    var interim = '';
    if (!box) return;
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var r = e.results[i];
      var text = r[0].transcript;
      if (r.isFinal) {
        var v = box.value;
        var sep = v && !/\s$/.test(v) ? ' ' : '';
        text = text.trim();
        if (text) box.value = v + sep + text.charAt(0).toUpperCase() + text.slice(1) + (/[.!?]$/.test(text) ? '' : '.');
      } else {
        interim += text;
      }
    }
    U.$('#rpInterim').textContent = interim ? '…' + interim : '';
    updateWords();
    box.scrollTop = box.scrollHeight;
  }

  function micUI(on) {
    var btn = U.$('#rpMic');
    if (!btn) return;
    btn.classList.toggle('listening', on);
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? '⏹ Stop speaking' : '🎤 Start speaking';
    btn.setAttribute('aria-label', on ? 'Stop speech to text' : 'Start speech to text');
    var st = U.$('#rpMicStatus');
    if (st) st.textContent = on ? 'Listening… speak clearly.' : '';
  }

  function showSpeechError(text) {
    var msg = U.$('#rpSpeechMsg');
    if (msg) msg.innerHTML = '<div class="alert alert-warn" role="alert">' + esc(text) + '</div>';
    micUI(false);
  }

  function cleanup() {
    if (!cur) return;
    if (cur.timer) cur.timer.stop();
    stopListening();
    cur = null;
  }

  function render(main, params) {
    if (!params[0]) { renderList(main); return; }
    if (params[0] === 'random') {
      var h = history();
      var fresh = PFL_SCENARIOS.filter(function (s) { return !h[s.id]; });
      var pool = fresh.length ? fresh : PFL_SCENARIOS;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      location.replace('#/roleplays/' + pick.id);
      return;
    }
    return renderScenario(main, params[0]);
  }

  return {
    render: render,
    // Test hooks (harmless): jump the active timer ahead, or inject a speech result.
    _skip: function (n) { if (cur && cur.timer) cur.timer.skip(n); },
    _speech: handleResult,
    _state: function () { return cur; }
  };
})();
