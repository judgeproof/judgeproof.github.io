/* Practice role-plays: filterable bank -> brief -> prep -> presentation (speak or type) -> self-review. */
window.RolePlay = (function () {
  var esc = U.esc, icon = Art.icon;
  var LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
  var TIPS = [
    ['Greeting', 'Introduce yourself in role and thank the judge for meeting.'],
    ['Restate the problem', 'Sum up the judge\'s situation in a sentence or two so they know you understood.'],
    ['Use the vocabulary', 'Work in correct terms (APR, net pay, deductible…) and explain each one simply.'],
    ['Reasons and numbers', 'Back every recommendation with a "because" and a quick calculation.'],
    ['Cover every goal', 'Hit all four goals, in order, so the judge can check them off.'],
    ['Check for understanding', 'Pause to ask "Does that make sense?" or invite questions.'],
    ['Close strong', 'Summarize, give a clear next step, and thank the judge.']
  ];
  var cur = null;

  function history() { return Store.get('rpHistory', {}) || {}; }
  function filters() {
    var f = Store.get('rpFilters', null) || {};
    return { q: f.q || '', levels: Array.isArray(f.levels) ? f.levels : [], topic: f.topic || 'all', status: f.status || 'all' };
  }

  /* =========================== Bank =========================== */
  function renderList(main) {
    var f = filters();
    var topicOpts = '<option value="all">All topics</option>' + Object.keys(PFL_TOPICS).map(function (k) { return '<option value="' + k + '">' + esc(PFL_TOPICS[k]) + '</option>'; }).join('');
    main.innerHTML =
      '<div class="crumb">Practice</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Role-plays</h1><p>' + PFL_SCENARIOS.length + ' original scenarios across ' + Object.keys(PFL_TOPICS).length + ' topics</p></div>' +
        '<div class="ph-actions"><a class="btn" href="#/progress">' + icon('chart', 'ico-sm') + ' Your progress</a></div></div>' +
      '<div class="section-head" style="margin-top:0"><div><h2>Scenarios</h2><p>Each one runs like the real event: prep, present, then judge questions.</p></div><span class="spacer"></span>' +
        '<a class="btn" href="#/roleplays/random">' + icon('shuffle', 'ico-sm') + ' Random practice</a></div>' +
      '<div class="filter-bar" role="search">' +
        '<div class="pill-search">' + icon('search') + '<label for="rpQ" class="sr-only">Search scenarios</label><input type="search" id="rpQ" placeholder="Search scenarios or topics" value="' + esc(f.q) + '"></div>' +
        '<div class="stepper" role="group" aria-label="Difficulty"><div class="stepper-head"><span>Difficulty</span><span>Choose one or more</span></div><div class="stepper-track">' +
          ['All'].concat(LEVELS).map(function (l) { return '<button class="step-opt" data-level="' + l + '" aria-pressed="false"><span class="dot">' + icon('check') + '</span>' + l + '</button>'; }).join('') +
        '</div></div>' +
        '<div class="pill-select"><label for="rpTopic" class="sr-only">Topic</label><select id="rpTopic">' + topicOpts + '</select></div>' +
        '<div class="pill-select"><label for="rpStatus" class="sr-only">Status</label><select id="rpStatus"><option value="all">All scenarios</option><option value="new">Not started</option><option value="done">Completed</option></select></div>' +
      '</div>' +
      '<div class="row" style="margin-bottom:1.1rem"><span class="muted" id="rpCount" aria-live="polite"></span><span class="spacer"></span><button class="btn btn-primary" id="rpPractice">Practice these ' + icon('arrow', 'ico-sm') + '</button></div>' +
      '<div class="grid" id="rpGrid"></div>';
    U.$('#rpTopic').value = f.topic;
    U.$('#rpStatus').value = f.status;

    var save = function () { Store.set('rpFilters', f); draw(); };
    U.$('#rpQ').addEventListener('input', function (e) { f.q = e.target.value; save(); });
    U.$('#rpTopic').addEventListener('change', function (e) { f.topic = e.target.value; save(); });
    U.$('#rpStatus').addEventListener('change', function (e) { f.status = e.target.value; save(); });
    U.$all('.step-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-level');
        if (l === 'All') f.levels = [];
        else {
          var i = f.levels.indexOf(l);
          if (i === -1) f.levels.push(l); else f.levels.splice(i, 1);
          if (f.levels.length === LEVELS.length) f.levels = [];
        }
        save();
      });
    });
    U.$('#rpPractice').addEventListener('click', function () {
      var list = filtered(f);
      if (!list.length) return;
      var h = history();
      var fresh = list.filter(function (s) { return !h[s.id]; });
      var pool = fresh.length ? fresh : list;
      location.hash = '#/roleplays/' + pool[Math.floor(Math.random() * pool.length)].id;
    });
    draw();

    function draw() {
      U.$all('.step-opt').forEach(function (b) {
        var l = b.getAttribute('data-level');
        b.setAttribute('aria-pressed', String(l === 'All' ? f.levels.length === 0 : f.levels.indexOf(l) !== -1));
      });
      var list = filtered(f);
      var h = history();
      U.$('#rpCount').textContent = list.length + (list.length === 1 ? ' scenario' : ' scenarios') + ' available';
      U.$('#rpPractice').disabled = !list.length;
      U.$('#rpGrid').innerHTML = list.length ? list.map(function (s) {
        var r = h[s.id];
        return '<a class="art-card" style="--tc:' + Art.color(s.topic) + '" href="#/roleplays/' + s.id + '">' +
          '<div class="ac-top"><span class="chip chip-alt">' + esc(s.level) + '</span>' + (r ? '<span class="chip chip-gold">' + icon('check', 'ico-sm') + ' ' + r.best + '/4</span>' : '<span class="ac-count">4 goals</span>') + '</div>' +
          '<div class="art">' + Art.topicArt(s.topic) + '</div>' +
          '<div class="ac-body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.judge) + '</p>' +
          '<div class="ac-meta"><span class="chip" style="background:color-mix(in srgb,' + Art.color(s.topic) + ' 18%,transparent);color:' + Art.color(s.topic) + '">' + esc(U.topicName(s.topic)) + '</span></div></div></a>';
      }).join('') : '<div class="panel empty" style="grid-column:1/-1"><h3>No scenarios match</h3><p>Try clearing a filter.</p></div>';
    }
  }

  function filtered(f) {
    var q = f.q.trim().toLowerCase();
    var h = history();
    return PFL_SCENARIOS.filter(function (s) {
      if (f.levels.length && f.levels.indexOf(s.level) === -1) return false;
      if (f.topic !== 'all' && s.topic !== f.topic) return false;
      if (f.status === 'new' && h[s.id]) return false;
      if (f.status === 'done' && !h[s.id]) return false;
      if (q && (s.title + ' ' + s.judge + ' ' + s.situation + ' ' + U.topicName(s.topic)).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  /* =========================== Session =========================== */
  function renderScenario(main, id) {
    var s = PFL_SCENARIOS.filter(function (x) { return x.id === id; })[0];
    if (!s) {
      main.innerHTML = '<section class="panel empty"><h1>Scenario not found</h1><a class="btn btn-light" href="#/roleplays">All role-plays</a></section>';
      return;
    }
    var cfg = Settings.get();
    cur = { s: s, cfg: cfg, phase: 'brief', timer: null, rec: null, wantListen: false, warned: false, response: '', mode: null };
    main.innerHTML =
      '<div class="rp-top">' +
        '<a class="pill-back" href="#/roleplays">' + icon('back', 'ico-sm') + ' Role-plays</a>' +
        '<span class="rp-crumb">' + esc(U.topicName(s.topic)) + ' / <strong>' + esc(s.title) + '</strong></span>' +
        '<div class="phase-steps" aria-label="Role-play steps">' +
          [['brief', 'Read'], ['prep', 'Prep'], ['present', 'Present'], ['review', 'Review']].map(function (p, i) { return '<span data-p="' + p[0] + '"><b>' + (i + 1) + '</b>' + p[1] + '</span>'; }).join('') +
        '</div></div>' +
      '<div class="rp-split" id="rpSplit"><article class="rp-doc" id="rpDoc" aria-label="Scenario"></article><section class="rp-stage" id="rpBody" aria-label="Practice"></section></div>';
    setPhase('brief');
    return cleanup;
  }

  function docHTML(s, withNotes) {
    var notes = withNotes ? (Store.get('rpNotes.' + s.id, '') || '') : '';
    return '<span class="chip chip-gold">' + esc(s.level) + ' · ' + esc(U.topicName(s.topic)) + '</span>' +
      '<h1>' + esc(s.title) + '</h1>' +
      '<p class="muted small rp-meta">' + cur.cfg.prepMin + ' min prep · ' + cur.cfg.presentMin + ' min presentation</p>' +
      '<div class="rp-roles"><div><b>You</b><p>' + esc(s.you) + '</p></div><div><b>Judge</b><p>' + esc(s.judge) + '</p></div></div>' +
      '<p class="rp-sit">' + esc(s.situation) + '</p>' +
      '<h2>Goals to cover</h2><ol class="rp-goal-list">' + s.goals.map(function (g, i) { return '<li><span>0' + (i + 1) + '</span>' + esc(g) + '</li>'; }).join('') + '</ol>' +
      (notes ? '<details class="rp-notes" open><summary>Your prep notes</summary><div class="transcript-box">' + esc(notes) + '</div></details>' : '') +
      '<a class="rp-guide" href="#/guides/' + s.topic + '" target="_blank" rel="noopener">' + icon('book', 'ico-sm') + ' Open the ' + esc(U.topicName(s.topic)) + ' guide ' + icon('external', 'ico-sm') + '</a>';
  }

  function setPhase(p) {
    var s = cur.s, cfg = cur.cfg;
    cur.phase = p;
    var order = ['brief', 'prep', 'present', 'review'];
    U.$all('.phase-steps span').forEach(function (el) {
      var i = order.indexOf(el.getAttribute('data-p')), j = order.indexOf(p);
      el.className = i < j ? 'done' : (i === j ? 'active' : '');
      if (i === j) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current');
    });
    if (cur.timer) { cur.timer.stop(); cur.timer = null; }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    stopListening();
    var body = U.$('#rpBody');
    U.$('#rpSplit').classList.toggle('solo', p === 'review');
    U.$('#rpDoc').innerHTML = p === 'review' ? '' : docHTML(s, p === 'present');

    if (p === 'brief') {
      body.innerHTML =
        '<div class="stage-card stage-hero"><span class="bt-label">Ready when you are</span>' +
          '<p class="timer">' + U.fmtTime(cfg.prepMin * 60) + '</p>' +
          '<h2>' + cfg.prepMin + '-minute prep</h2><p>Read the scenario, then start the clock. Your notes stay on screen while you present.</p>' +
          '<button class="btn btn-gold btn-lg" id="rpStart">' + icon('play', 'ico-sm') + ' Start prep</button></div>' +
        '<ol class="stage-steps">' +
          '<li><b>Prep</b><span>' + cfg.prepMin + ' min to plan and take notes</span></li>' +
          '<li><b>Present</b><span>Speak or type to the judge, ' + cfg.presentMin + ' min</span></li>' +
          '<li><b>Review</b><span>Score your goals and practice follow-ups</span></li></ol>';
      U.$('#rpStart').addEventListener('click', function () { Sfx.play('start'); setPhase('prep'); });
    }

    if (p === 'prep') {
      body.innerHTML =
        '<div class="stage-card">' + timerHTML('Prep time') +
          '<label for="rpNotes" style="margin-top:1.2rem">Your notes <span class="muted small" style="font-weight:600">(saved automatically)</span></label>' +
          '<textarea id="rpNotes" placeholder="Outline: greeting → restate the problem → one point per goal with numbers → closing"></textarea>' +
          '<div class="row" style="margin-top:1rem"><span class="spacer"></span><button class="btn btn-gold" id="rpToPresent">I\'m ready: start presenting ' + icon('arrow', 'ico-sm') + '</button></div>' +
        '</div>';
      U.$('#rpNotes').value = Store.get('rpNotes.' + s.id, '') || '';
      U.$('#rpNotes').addEventListener('input', function (e) { Store.set('rpNotes.' + s.id, e.target.value); });
      U.$('#rpToPresent').addEventListener('click', function () { setPhase('present'); });
      startTimer(cfg.prepMin * 60, function () {
        Sfx.play('timeup');
        if (cfg.autoAdvance) { U.toast('Prep time is up. Time to present!'); setPhase('present'); }
        else { U.$('#rpWarn').innerHTML = '<div class="alert alert-warn" role="alert">Prep time is up. Start presenting when you\'re ready.</div>'; }
      });
    }

    if (p === 'present') {
            var supported = !!speechCtor();
      cur.warned = false;
      cur.judge = { step: 'present', qi: 0, qs: U.shuffle(s.followUps).slice(0, 2), log: [], name: s.judge.split(',')[0] };
      cur.mode = cur.mode || (supported ? 'speak' : 'type');
      body.innerHTML =
        '<div class="stage-card">' + timerHTML('Presentation') +
          '<div id="rpJudge" aria-live="polite"></div>' +
          '<div class="seg" role="tablist" aria-label="How to respond" style="margin:1.3rem 0 1.1rem">' +
            '<button role="tab" id="tabSpeak" aria-controls="rpSpeakPane" aria-selected="false">' + icon('mic', 'ico-sm') + ' Speak</button>' +
            '<button role="tab" id="tabType" aria-selected="false">' + icon('keyboard', 'ico-sm') + ' Type</button>' +
          '</div>' +
          '<div id="rpSpeakPane" role="tabpanel" aria-labelledby="tabSpeak">' +
            '<div class="dropzone">' +
              '<button class="mic-big" id="rpMic" aria-pressed="false" aria-label="Start speech to text">' + icon('mic') + '</button>' +
              '<h3 id="rpMicTitle">Tap to start speaking</h3>' +
              '<p id="rpMicSub">Talk to the judge like they\'re in the room. Your words appear below.</p>' +
              '<p class="small muted" style="margin-top:.6rem">Works best in Chrome or Edge · Allow the microphone · Quiet room helps</p>' +
              '<div id="rpSpeechMsg" style="width:100%;max-width:560px"></div>' +
            '</div>' +
          '</div>' +
          '<label for="rpResponse" style="margin-top:1.2rem" id="rpRespLabel">Your response</label>' +
          '<textarea id="rpResponse" style="min-height:220px" placeholder="Hi, I\'m … Thanks for meeting with me today. I understand that…"></textarea>' +
          '<p class="interim" id="rpInterim" aria-live="polite"></p>' +
          '<p class="live-terms" id="rpTerms"></p>' +
          '<div class="row"><span class="muted small" id="rpWords">0 words</span><span class="spacer"></span><button class="btn btn-sm" id="rpDoneTalk">' + icon('check', 'ico-sm') + ' I&rsquo;m done presenting</button><button class="btn btn-gold" id="rpSubmit">Finish &amp; review ' + icon('arrow', 'ico-sm') + '</button></div>' +
        '</div>' +
        '<div class="stage-card stage-mini"><div class="spacer"><h3 style="margin:0">Need a strong opening?</h3><p class="muted small" style="margin:0">Drop in a greeting + problem restatement and make it your own.</p></div>' +
          '<button class="btn btn-sm btn-light" id="rpOpener">Use opener ' + icon('arrow', 'ico-sm') + '</button></div>';
      var resp = U.$('#rpResponse');
      resp.value = cur.response || '';
      updateWords();
      resp.addEventListener('input', function () { cur.response = resp.value; updateWords(); });
      U.$('#tabSpeak').addEventListener('click', function () { setMode('speak'); });
      U.$('#tabType').addEventListener('click', function () { setMode('type'); resp.focus(); });
      U.$('#rpOpener').addEventListener('click', function () {
        var first = s.judge.split(',')[0];
        var role = s.you.replace(/\.$/, '');
        var opener = 'Hi ' + first + ', I\'m [your name], ' + role.charAt(0).toLowerCase() + role.slice(1) + '. Thank you for meeting with me today. From what you\'ve shared, ';
        resp.value = opener + (resp.value ? '\n' + resp.value : '');
        cur.response = resp.value; updateWords(); setMode('type'); resp.focus();
        resp.setSelectionRange(opener.length, opener.length);
      });
      U.$('#rpSubmit').addEventListener('click', function () { cur.response = resp.value.trim(); cur.judgeLog = cur.judge.log.slice(); setPhase('review'); });
      U.$('#rpDoneTalk').addEventListener('click', function () { if (cur.judge.step === 'present') askJudge(false); });
      setupSpeech();
      setMode(cur.mode);
      judgeOpen();
      startTimer(cfg.presentMin * 60, function () {
        U.$('#rpTimer').classList.add('over');
        Sfx.play('timeup');
        U.$('#rpWarn').innerHTML = '<div class="alert alert-danger" role="alert">⏰ Time is up! In the real event the judge would stop you here. Wrap up and press "Finish &amp; review".</div>';
        stopListening();
      });
    }

    if (p === 'review') {
      var r = cur.response || '';
      var words = own(r).trim() ? own(r).trim().split(/\s+/).length : 0;
      var used = vocabUsed(r);
      var spent = cur.presentSpent ? U.fmtTime(cur.presentSpent) : null;
      body.innerHTML =
        '<section class="panel"><div class="row" style="gap:1rem;margin-bottom:1rem"><span class="icon-badge gold">' + icon('trophy') + '</span>' +
          '<div class="spacer"><h2 style="margin:0">Score yourself</h2><p class="muted" style="margin:0">Check each goal you clearly covered. Be as tough as a real judge.</p></div>' +
          '<div style="text-align:right"><div class="score-big" id="rpScore">0/4</div><span class="muted small">goals covered</span></div></div>' +
          '<ul class="checklist" id="rpGoalList">' + s.goals.map(function (g, i) { return '<li><input type="checkbox" id="g' + i + '"><label for="g' + i + '">' + esc(g) + '</label></li>'; }).join('') + '</ul>' +
          '<div class="row" style="margin-top:1rem"><button class="btn btn-gold" id="rpSave">Save score</button><button class="btn" id="rpAgain">' + icon('reset', 'ico-sm') + ' Try again</button><a class="btn" href="#/roleplays/random">Next scenario ' + icon('arrow', 'ico-sm') + '</a></div>' +
        '</section>' +
        '<div class="grid-2">' +
          '<section class="panel" style="margin:0"><h2>Your response</h2><div class="row small muted" style="margin-bottom:.6rem"><span>' + words + ' words</span>' + (spent ? '<span>· ' + spent + ' used</span>' : '') + '</div>' +
            (used.length ? '<div class="row" style="gap:.35rem;margin-bottom:.8rem">' + used.map(function (u) { return '<span class="chip">' + esc(u) + '</span>'; }).join('') + '</div>' : '<p class="small muted">No key vocabulary spotted. Try naming the concepts you explain.</p>') +
            '<div class="transcript-box">' + (r ? esc(r) : '<em>No response recorded.</em>') + '</div></section>' +
          '<section class="panel" style="margin:0"><h2>Presentation tips</h2><ul class="checklist">' +
            TIPS.map(function (t, i) { return '<li><input type="checkbox" id="t' + i + '"><label for="t' + i + '"><strong>' + esc(t[0]) + ':</strong> ' + esc(t[1]) + '</label></li>'; }).join('') +
          '</ul></section>' +
        '</div>' +
        (cur.judgeLog && cur.judgeLog.length ? '<section class="panel" style="margin-top:1.1rem"><h2>Questions the judge asked you</h2><p class="muted">Compare what you said with what a strong answer covers.</p>' +
          cur.judgeLog.map(function (f) { return '<details class="qa" open><summary>"' + esc(f.q) + '"</summary><p>' + esc(f.tip) + '</p></details>'; }).join('') + '</section>' : '') +
        '<section class="panel" style="margin-top:1.1rem"><h2>Likely judge follow-up questions</h2><p class="muted">Answer each one out loud first, then open it to see what a strong answer covers.</p>' +
          s.followUps.map(function (f, i) { return '<details class="qa"><summary>' + (i + 1) + '. "' + esc(f.q) + '"</summary><p>' + esc(f.tip) + '</p></details>'; }).join('') +
        '</section>';
      U.$all('#rpGoalList input').forEach(function (cb) { cb.addEventListener('change', function () { Sfx.play(cb.checked ? 'check' : 'uncheck'); }); });
      var updateScore = function () { var n = U.$all('#rpGoalList input:checked').length; U.$('#rpScore').textContent = n + '/4'; return n; };
      U.$all('#rpGoalList input').forEach(function (cb) { cb.addEventListener('change', updateScore); });
      U.$('#rpSave').addEventListener('click', function () {
        Sfx.play('save');
        var n = updateScore();
        var h = history(), prev = h[s.id];
        h[s.id] = { best: Math.max(n, prev ? prev.best : 0), last: n, date: new Date().toISOString().slice(0, 10), tries: (prev ? prev.tries : 0) + 1 };
        Store.set('rpHistory', h);
        U.toast('Saved: ' + n + '/4 goals covered');
        U.$('#rpSave').textContent = 'Saved ✓';
        U.$('#rpSave').disabled = true;
        if (window.App) App.updateProgress();
      });
      U.$('#rpAgain').addEventListener('click', function () { cur.response = ''; cur.mode = null; setPhase('brief'); });
    }
    window.scrollTo(0, 0);
  }

  function setMode(m) {
    cur.mode = m;
    var speak = m === 'speak';
    U.$('#tabSpeak').setAttribute('aria-selected', String(speak));
    U.$('#tabType').setAttribute('aria-selected', String(!speak));
    U.$('#rpSpeakPane').classList.toggle('hidden', !speak);
    U.$('#rpRespLabel').textContent = speak ? 'Live transcript (you can edit it)' : 'Your response';
    if (!speak) stopListening();
  }

  function timerHTML(label) {
    return '<div class="timer-wrap"><div class="timer-ring" id="rpRing" aria-hidden="true"></div>' +
      '<div><div class="muted small" style="font-weight:700">' + label + '</div><div class="timer" id="rpTimer" role="timer" aria-live="off">0:00</div></div>' +
      '<span class="spacer"></span><button class="btn btn-sm" id="rpPause" aria-label="Pause timer">' + icon('pause', 'ico-sm') + ' Pause</button></div>' +
      '<p class="sr-only" aria-live="polite" id="rpTimerSr"></p><div id="rpWarn"></div>';
  }

  function startTimer(seconds, onDone) {
    var el = U.$('#rpTimer'), ring = U.$('#rpRing'), sr = U.$('#rpTimerSr'), pauseBtn = U.$('#rpPause');
    var warnAt = cur.cfg.warnMin * 60, lastMin = null, phase = cur.phase;
    cur.timer = new U.Countdown(seconds, function (rem) {
      el.textContent = U.fmtTime(rem);
      ring.style.setProperty('--p', (rem / seconds * 100).toFixed(1));
      if (phase === 'present') { cur.presentSpent = seconds - rem; if (cur.judge && cur.judge.step === 'present' && rem <= 150 && rem > 0) askJudge(true); }
      if (phase === 'present' && rem <= warnAt && rem > 0) {
        el.classList.add('warn');
        ring.style.setProperty('--ring', 'var(--warn)');
        if (!cur.warned) {
          cur.warned = true;
          Sfx.play('warn');
          U.$('#rpWarn').innerHTML = '<div class="alert alert-warn" role="alert">⚠️ ' + cur.cfg.warnMin + ' minute' + (cur.cfg.warnMin === 1 ? '' : 's') + ' left! Start wrapping up and move to your closing.</div>';
        }
      }
      if (rem <= 0) ring.style.setProperty('--ring', 'var(--danger)');
      var m = Math.ceil(rem / 60);
      if (m !== lastMin && rem > 0) { lastMin = m; sr.textContent = m + (m === 1 ? ' minute' : ' minutes') + ' remaining'; }
    }, onDone);
    cur.timer.start();
    pauseBtn.addEventListener('click', function () {
      if (!cur.timer || cur.timer.finished) return;
      if (cur.timer.isRunning()) { cur.timer.pause(); pauseBtn.innerHTML = icon('play', 'ico-sm') + ' Resume'; pauseBtn.setAttribute('aria-label', 'Resume timer'); }
      else { cur.timer.start(); pauseBtn.innerHTML = icon('pause', 'ico-sm') + ' Pause'; pauseBtn.setAttribute('aria-label', 'Pause timer'); }
    });
  }

  function own(t) { return String(t || '').replace(/\[Judge:[^\]]*\]/g, ' '); }
  function wordCount() { var el = U.$('#rpResponse'); var v = el ? own(el.value).trim() : ''; return v ? v.split(/\s+/).length : 0; }
  function updateWords() {
    var v = U.$('#rpResponse').value.trim();
    U.$('#rpWords').textContent = wordCount() + ' words';
    var t = U.$('#rpTerms');
    if (t) {
      var used = vocabUsed(v);
      t.innerHTML = used.length ? '<span>Terms used</span>' + used.map(function (u) { return '<b>' + esc(u) + '</b>'; }).join('') : '<span>Key terms you use will show up here</span>';
    }
  }

  /* ---------- Simulated judge: opens in character, asks two questions near the end, then closes ---------- */
  function judgeCard(label, text, extra) {
    return '<div class="judge-pop" role="status"><div class="jp-head"><span class="jp-av">' + esc(cur.judge.name.replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, '').charAt(0)) + '</span>' +
      '<span class="spacer"><b>' + esc(cur.judge.name) + '</b><span class="muted small"> · ' + label + '</span></span>' +
      (window.speechSynthesis ? '<button class="btn btn-sm btn-ghost jp-hear" aria-label="Hear the judge">' + icon('mic', 'ico-sm') + ' Hear it</button>' : '') + '</div>' +
      '<p class="jp-q">"' + esc(text) + '"</p>' + (extra || '') + '</div>';
  }
  function bindHear(text) { var h = U.$('#rpJudge .jp-hear'); if (h) h.addEventListener('click', function () { speakJudge(text, true); }); }
  function addLine(text) {
    var r = U.$('#rpResponse'); if (!r) return;
    r.value = r.value.replace(/\s*$/, '') + (r.value.trim() ? '\n\n' : '') + '[Judge: ' + text + ']\n';
    cur.response = r.value; updateWords();
  }
  function judgeOpen() {
    var line = (window.PFL_JUDGE_OPENERS || {})[cur.s.id] || 'Hi, thanks for meeting with me. Can you help me figure this out?';
    Sfx.play('ding');
    U.$('#rpJudge').innerHTML = judgeCard('opens the role-play', line,
      '<p class="jp-tip">Greet them, introduce yourself in role, then work through your goals. When you finish, press <strong>I\'m done presenting</strong> and the judge will ask two questions, just like the real event.</p>');
    bindHear(line);
    if (!/\[Judge:/.test(U.$('#rpResponse').value)) { var r = U.$('#rpResponse'); r.value = '[Judge: ' + line + ']\n' + r.value; cur.response = r.value; updateWords(); }
    if (cur.cfg.judgeVoice) speakJudge(line, true);
  }
  function askJudge(cutIn) {
    var j = cur && cur.judge;
    if (!j || cur.phase !== 'present' || j.step === 'closed') return;
    j.step = 'q';
    var f = j.qs[j.qi];
    var say = (cutIn && j.qi === 0 ? 'Sorry to cut in. I have a couple of questions before we finish. ' : (j.qi === 0 ? 'Thanks, that\'s helpful. I have a couple of questions. ' : '')) + f.q;
    if (j.log.indexOf(f) === -1) j.log.push(f);
    Sfx.play('ding');
    U.$('#rpJudge').innerHTML = judgeCard('question ' + (j.qi + 1) + ' of 2', say,
      '<p class="jp-tip hidden" id="jpTip"><strong>A strong answer covers:</strong> ' + esc(f.tip) + '</p>' +
      '<div class="row jp-actions"><button class="btn btn-sm btn-light" id="jpDone">' + icon('check', 'ico-sm') + ' I answered</button><button class="btn btn-sm" id="jpShow">Peek at a strong answer</button></div>');
    bindHear(say);
    U.$('#jpDone').addEventListener('click', function () { j.qi++; if (j.qi < j.qs.length) askJudge(false); else judgeClose(); });
    U.$('#jpShow').addEventListener('click', function () { U.$('#jpTip').classList.remove('hidden'); this.remove(); });
    var dt = U.$('#rpDoneTalk'); if (dt) dt.hidden = true;
    addLine(say);
    if (cur.cfg.judgeVoice) speakJudge(say, true);
  }
  function judgeClose() {
    var j = cur.judge; j.step = 'closed';
    var line = 'Thank you so much. That really helps, and I feel a lot better about what to do next. I appreciate your time.';
    Sfx.play('complete');
    U.$('#rpJudge').innerHTML = judgeCard('closes the role-play', line, '<p class="jp-tip">Role-play complete. Thank the judge, then press <strong>Finish &amp; review</strong> to score yourself.</p>');
    bindHear(line);
    addLine(line);
    U.$('#rpSubmit').classList.add('pulse-gold');
    if (cur.cfg.judgeVoice) speakJudge(line, false); else stopListening();
  }
  function speakJudge(text, resume) {
    if (!Voice.supported || !cur) return;
    var wasListening = cur.wantListen;
    if (wasListening) stopListening();
    Voice.speak(text, { lang: cur.cfg.speechLang || 'en-US', voice: cur.cfg.voiceName, onend: function () {
      if (resume && wasListening && cur && cur.phase === 'present' && !(cur.timer && cur.timer.finished)) startListening();
    } });
  }

  function vocabUsed(text) {
    var t = ' ' + own(text).toLowerCase().replace(/[^a-z0-9%()\-\s]/g, ' ') + ' ';
    var terms = PFL_GLOSSARY.map(function (g) { return g[0].replace(/\s*\(.*\)$/, ''); })
      .concat(['net pay', 'gross pay', 'APR', 'APY', '401(k)', 'W-2', 'W-4', '1099', 'utilization']);
    var seen = {}, out = [];
    terms.forEach(function (term) {
      var k = term.toLowerCase();
      if (seen[k]) return;
      var re = new RegExp('(^|[^a-z])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?([^a-z]|$)');
      if (re.test(t)) { seen[k] = 1; out.push(term); }
    });
    return out.slice(0, 15);
  }

  /* =========================== Speech (Web Speech API) =========================== */
  function speechCtor() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }

  function setupSpeech() {
    var btn = U.$('#rpMic');
    if (!speechCtor()) {
      btn.disabled = true;
      btn.setAttribute('aria-label', 'Speech to text not available in this browser');
      U.$('#rpMicTitle').textContent = 'Speaking isn\'t available here';
      U.$('#rpMicSub').textContent = 'This browser doesn\'t support speech-to-text.';
      U.$('#rpSpeechMsg').innerHTML = '<div class="alert alert-info">Try Chrome, Edge or Safari, or switch to the Type tab and type your response.</div>';
      return;
    }
    btn.addEventListener('click', function () { if (cur.wantListen) stopListening(); else startListening(); });
  }

  function startListening() {
    var Ctor = speechCtor();
    if (!Ctor || !cur) return;
    var rec;
    try { rec = new Ctor(); } catch (e) { showSpeechError('Could not start speech recognition.'); return; }
    rec.lang = cur.cfg.speechLang || 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = handleResult;
    rec.onerror = function (e) {
      if (!cur) return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { cur.wantListen = false; showSpeechError('Microphone access was blocked. Allow the mic in your browser settings, or use the Type tab.'); }
      else if (e.error === 'network') { cur.wantListen = false; showSpeechError('Speech recognition needs an internet connection in this browser. You can type instead.'); }
      else if (e.error === 'audio-capture') { cur.wantListen = false; showSpeechError('No microphone was found. Plug one in, or use the Type tab.'); }
      else if (e.error !== 'no-speech' && e.error !== 'aborted') showSpeechError('Speech recognition error: ' + e.error + '. You can keep typing.');
    };
    rec.onend = function () {
      if (!cur) return;
      if (cur.wantListen && cur.rec === rec && cur.phase === 'present') { try { rec.start(); return; } catch (e) {} }
      micUI(false);
    };
    cur.rec = rec;
    cur.wantListen = true;
    U.$('#rpSpeechMsg').innerHTML = '';
    try { rec.start(); micUI(true); }
    catch (e) { cur.wantListen = false; showSpeechError('Could not start the microphone. You can type instead.'); }
  }

  function stopListening() {
    if (!cur) return;
    cur.wantListen = false;
    if (cur.rec) { try { cur.rec.stop(); } catch (e) {} }
    cur.rec = null;
    var interim = U.$('#rpInterim');
    if (interim) interim.textContent = '';
    micUI(false);
  }

  function handleResult(e) {
    var box = U.$('#rpResponse');
    if (!box) return;
    var interim = '';
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var r = e.results[i], text = r[0].transcript;
      if (r.isFinal) {
        text = text.trim();
        if (text) {
          var v = box.value, sep = v && !/\s$/.test(v) ? ' ' : '';
          var newSentence = !v.trim() || /[.!?]["')]?\s*$/.test(v);
          box.value = v + sep + (newSentence ? text.charAt(0).toUpperCase() : text.charAt(0)) + text.slice(1) + (/[.!?]$/.test(text) ? '' : '.');
        }
      } else interim += text;
    }
    if (cur) cur.response = box.value;
    U.$('#rpInterim').textContent = interim ? '…' + interim : '';
    updateWords();
    box.scrollTop = box.scrollHeight;
  }

  function micUI(on) {
    var btn = U.$('#rpMic');
    if (!btn) return;
    if (btn.classList.contains('listening') !== on) Sfx.play(on ? 'micOn' : 'micOff');
    btn.classList.toggle('listening', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Stop speech to text' : 'Start speech to text');
    btn.innerHTML = on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>' : icon('mic');
    var t = U.$('#rpMicTitle');
    if (t && speechCtor()) t.textContent = on ? 'Listening… tap to stop' : 'Tap to start speaking';
  }

  function showSpeechError(text) {
    var msg = U.$('#rpSpeechMsg');
    if (msg) msg.innerHTML = '<div class="alert alert-warn" role="alert">' + esc(text) + '</div>';
    micUI(false);
  }

  function cleanup() {
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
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
      location.replace('#/roleplays/' + pool[Math.floor(Math.random() * pool.length)].id);
      return;
    }
    return renderScenario(main, params[0]);
  }

  return {
    render: render,
    _skip: function (n) { if (cur && cur.timer) cur.timer.skip(n); },
    _speech: handleResult,
    _state: function () { return cur; }
  };
})();
