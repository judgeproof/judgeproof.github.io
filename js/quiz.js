/* Quizzes: pick one or more topics, choose a length, practice with instant feedback, retry misses. */
window.Quiz = (function () {
  var esc = U.esc, icon = Art.icon;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var run = null;

  function scores() { return Store.get('quizScores', {}) || {}; }
  function prefs() {
    var p = Store.get('quizPrefs', null) || {};
    return { sel: Array.isArray(p.sel) ? p.sel.filter(function (k) { return PFL_QUIZZES[k]; }) : [], size: p.size || 'all', q: p.q || '' };
  }
  function tagged(k) { return PFL_QUIZZES[k].map(function (q, i) { var c = Object.assign({}, q); c.topic = k; c.qi = i; return c; }); }

  /* ---------- Mistake review ----------
     Every missed question is saved. Answer it right twice in a row (in any quiz) to clear it. */
  var CLEAR_AFTER = 2;
  function mistakes() { return Store.get('quizMistakes', {}) || {}; }
  function mKey(q) { return q.topic + ':' + q.qi; }
  function record(q, ok) {
    if (!q || q.qi === undefined || !q.topic) return null;
    var m = mistakes(), k = mKey(q), e = m[k], out = { was: !!e, cleared: false, left: 0 };
    if (!ok) { m[k] = { misses: (e ? e.misses : 0) + 1, streak: 0, last: Date.now() }; out.left = CLEAR_AFTER; }
    else if (e) {
      e.streak++;
      if (e.streak >= CLEAR_AFTER) { delete m[k]; out.cleared = true; }
      else { out.left = CLEAR_AFTER - e.streak; }
    } else return null;
    Store.set('quizMistakes', m);
    return out;
  }
  function mistakeList() {
    var m = mistakes();
    return Object.keys(m).map(function (k) {
      var p = k.split(':'), list = PFL_QUIZZES[p[0]], q = list && list[+p[1]];
      if (!q) return null;
      var c = Object.assign({}, q); c.topic = p[0]; c.qi = +p[1]; c.misses = m[k].misses; c.last = m[k].last;
      return c;
    }).filter(Boolean).sort(function (a, b) { return b.misses - a.misses || b.last - a.last; });
  }
  function mistakeCount() { return mistakeList().length; }
  function mistakePool() { return mistakeList().slice(0, 15); }

  /* =========================== Bank =========================== */
  function renderList(main) {
    var p = prefs();
    var sc = scores();
    var total = Object.keys(PFL_QUIZZES).reduce(function (n, k) { return n + PFL_QUIZZES[k].length; }, 0);
    main.innerHTML =
      '<div class="crumb">Practice</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Quizzes</h1><p>' + total + ' questions across ' + Object.keys(PFL_QUIZZES).length + ' topics</p></div>' +
        '<div class="ph-actions"><a class="btn btn-primary" href="#/exam">' + icon('clock', 'ico-sm') + ' Mock exam</a><a class="btn" href="#/progress">' + icon('chart', 'ico-sm') + ' Your progress</a></div></div>' +
      mistakeBanner() +
      '<div class="section-head" style="margin-top:0"><div><h2>Questions</h2><p>All topics · instant feedback with an explanation for every answer</p></div><span class="spacer"></span>' +
        '<a class="btn" href="#/quizzes/mixed">' + icon('shuffle', 'ico-sm') + ' Random practice</a></div>' +
      '<div class="filter-bar">' +
        '<div class="pill-search">' + icon('search') + '<label for="qzSearch" class="sr-only">Search topics and questions</label><input type="search" id="qzSearch" placeholder="Search questions or topics" value="' + esc(p.q) + '"></div>' +
        '<div class="pill-select"><label for="qzSize" class="sr-only">Quiz length</label><select id="qzSize"><option value="all">All questions</option><option value="5">5 questions</option><option value="10">10 questions</option><option value="20">20 questions</option></select></div>' +
        '<button class="btn" id="qzSelAll">Select all</button>' +
      '</div>' +
      '<div class="row" style="margin-bottom:.4rem"><span class="muted" id="qzCount" aria-live="polite"></span><span class="spacer"></span><button class="btn btn-primary" id="qzGo">Practice these ' + icon('arrow', 'ico-sm') + '</button></div>' +
      '<p class="muted small" id="qzHint" style="margin-bottom:1.1rem"></p>' +
      '<div class="grid" id="qzGrid"></div>';
    U.$('#qzSize').value = String(p.size);

    var save = function () { Store.set('quizPrefs', p); draw(); };
    U.$('#qzSearch').addEventListener('input', function (e) { p.q = e.target.value; save(); });
    U.$('#qzSize').addEventListener('change', function (e) { p.size = e.target.value; save(); });
    U.$('#qzSelAll').addEventListener('click', function () {
      var vis = visibleTopics(p);
      var allOn = vis.every(function (k) { return p.sel.indexOf(k) !== -1; });
      p.sel = allOn ? p.sel.filter(function (k) { return vis.indexOf(k) === -1; }) : p.sel.concat(vis.filter(function (k) { return p.sel.indexOf(k) === -1; }));
      save();
    });
    U.$('#qzGo').addEventListener('click', function () { location.hash = '#/quizzes/custom'; });
    draw();

    function draw() {
      var vis = visibleTopics(p);
      var q = p.q.trim().toLowerCase();
      U.$('#qzGrid').innerHTML = vis.length ? vis.map(function (k) {
        var on = p.sel.indexOf(k) !== -1;
        var r = sc[k];
        var matches = q ? PFL_QUIZZES[k].filter(function (x) { return (x.q + ' ' + x.o.join(' ')).toLowerCase().indexOf(q) !== -1; }).length : 0;
        return '<button class="art-card' + (on ? ' selected' : '') + '" style="--tc:' + Art.color(k) + '" data-k="' + k + '" aria-pressed="' + on + '">' +
          '<span class="ac-top"><span class="check">' + icon('check') + '</span><span class="ac-count">' + PFL_QUIZZES[k].length + ' questions</span></span>' +
          '<span class="art">' + Art.topicArt(k) + '</span>' +
          '<span class="ac-body"><span class="ac-title">' + esc(PFL_TOPICS[k]) + '</span>' +
            '<p>' + (r ? 'Best ' + r.best + '% · last ' + r.last + '%' : 'Not taken yet') + (matches ? ' · ' + matches + ' match' + (matches === 1 ? '' : 'es') : '') + '</p>' +
            '<span class="progress green" aria-hidden="true" style="margin-top:.4rem"><span style="width:' + (r ? r.best : 0) + '%"></span></span></span>' +
        '</button>';
      }).join('') : '<div class="panel empty" style="grid-column:1/-1"><h3>No topics match</h3><p>Try a different search.</p></div>';
      U.$all('#qzGrid .art-card').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-k'), i = p.sel.indexOf(k);
          if (i === -1) p.sel.push(k); else p.sel.splice(i, 1);
          save();
        });
      });
      var pool = poolFromPrefs(p);
      var n = Math.min(pool.length, p.size === 'all' ? pool.length : +p.size);
      U.$('#qzCount').textContent = p.sel.length ? n + ' questions selected from ' + p.sel.length + ' topic' + (p.sel.length === 1 ? '' : 's') : (q ? 'Showing topics that match your search' : 'No topics selected');
      U.$('#qzHint').textContent = p.sel.length ? 'Select more topics to mix them, or press Practice these.' : 'All subjects available · Select one or more topics to build your quiz.';
      U.$('#qzGo').disabled = !p.sel.length;
      U.$('#qzSelAll').textContent = vis.length && vis.every(function (k) { return p.sel.indexOf(k) !== -1; }) ? 'Clear selection' : 'Select all';
    }
  }

  function mistakeBanner() {
    var n = mistakeCount();
    if (!n) return '<p class="muted small" style="margin:-.4rem 0 1.2rem">Questions you miss are saved to <strong>Mistake review</strong>. Get each one right twice to clear it.</p>';
    return '<a class="cram-banner" href="#/quizzes/mistakes" style="margin-bottom:1.4rem"><span class="cb-icon">' + icon('reset') + '</span><span class="spacer"><strong>Mistake review: ' + n + ' question' + (n === 1 ? '' : 's') + ' to fix.</strong> Re-try the ones you missed. Get each right twice to clear it.</span>' + icon('arrow') + '</a>';
  }

  function visibleTopics(p) {
    var q = p.q.trim().toLowerCase();
    return Object.keys(PFL_QUIZZES).filter(function (k) {
      if (!q) return true;
      if (PFL_TOPICS[k].toLowerCase().indexOf(q) !== -1) return true;
      return PFL_QUIZZES[k].some(function (x) { return (x.q + ' ' + x.o.join(' ')).toLowerCase().indexOf(q) !== -1; });
    });
  }

  function poolFromPrefs(p) {
    var q = p.q.trim().toLowerCase();
    var all = [];
    p.sel.forEach(function (k) { all = all.concat(tagged(k)); });
    if (q) {
      var m = all.filter(function (x) { return (x.q + ' ' + x.o.join(' ')).toLowerCase().indexOf(q) !== -1 || PFL_TOPICS[x.topic].toLowerCase().indexOf(q) !== -1; });
      if (m.length) all = m;
    }
    return all;
  }

  /* =========================== Run =========================== */
  function buildQuestions(list) {
    return U.shuffle(list).map(function (q) {
      var idx = U.shuffle([0, 1, 2, 3].slice(0, q.o.length));
      return { src: q, options: idx.map(function (i) { return q.o[i]; }), answer: idx.indexOf(q.a), topic: q.topic };
    });
  }

  function start(main, key, list, title, isRetry) {
    run = { key: key, title: title, qs: buildQuestions(list), i: 0, correct: 0, missed: [], answered: false, isRetry: !!isRetry, finished: false, pool: list, cleared: 0 };
    main.innerHTML =
      '<div class="crumb"><a href="#/quizzes">Quizzes</a> / ' + esc(title) + '</div>' +
      '<div class="page-head"><div class="ph-text"><h1>' + esc(title) + (isRetry && key !== 'mistakes' ? ' · Retry' : '') + '</h1><p id="qzSub"></p></div>' +
        '<div class="ph-actions"><a class="btn" href="#/quizzes">' + icon('back', 'ico-sm') + ' Exit</a></div></div>' +
      '<section class="panel" id="qzCard"></section>';
    drawQuestion();
  }

  function drawQuestion() {
    var q = run.qs[run.i];
    var pct = Math.round(run.i / run.qs.length * 100);
    U.$('#qzSub').textContent = 'Question ' + (run.i + 1) + ' of ' + run.qs.length + ' · ' + run.correct + ' correct so far';
    U.$('#qzCard').innerHTML =
      '<div class="q-head"><span class="chip" style="background:color-mix(in srgb,' + Art.color(q.topic) + ' 18%,transparent);color:' + Art.color(q.topic) + '">' + esc(U.topicName(q.topic)) + '</span>' +
        '<div class="progress green" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        '<span class="muted small" style="font-weight:700">' + (run.i + 1) + '/' + run.qs.length + '</span></div>' +
      (run.key === 'mistakes' && q.src.misses ? '<p class="mr-note no" style="margin:.2rem 0 0">Missed ' + q.src.misses + ' time' + (q.src.misses === 1 ? '' : 's') + '</p>' : '') +
      '<h2 id="qzQ" tabindex="-1" style="font-size:1.35rem;margin-top:.4rem">' + esc(q.src.q) + '</h2>' +
      '<div class="q-options" role="group" aria-labelledby="qzQ">' + q.options.map(function (o, i) {
        return '<button class="q-option" data-i="' + i + '"><span class="letter" aria-hidden="true">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>' +
      '<div id="qzFeedback" aria-live="polite"></div>' +
      '<div class="row"><span class="small muted">Press <kbd>A</kbd>–<kbd>D</kbd> or <kbd>1</kbd>–<kbd>4</kbd> to answer, <kbd>Enter</kbd> for next.</span><span class="spacer"></span><button class="btn btn-gold hidden" id="qzNext">Next ' + icon('arrow', 'ico-sm') + '</button></div>';
    run.answered = false;
    U.$all('.q-option').forEach(function (b) { b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); }); });
    U.$('#qzNext').addEventListener('click', next);
    U.$('#qzQ').focus();
  }

  function answer(i) {
    if (run.answered) return;
    run.answered = true;
    var q = run.qs[run.i], ok = i === q.answer;
    if (ok) run.correct++; else run.missed.push(q.src);
    run.streak = ok ? (run.streak || 0) + 1 : 0;
    var rec = record(q.src, ok), note = '';
    if (rec && rec.cleared) { run.cleared++; note = '<span class="mr-note ok">' + icon('check', 'ico-sm') + ' Cleared from Mistake review</span>'; }
    else if (rec && ok) note = '<span class="mr-note">' + rec.left + ' more right answer to clear it from Mistake review</span>';
    else if (rec && !ok) note = '<span class="mr-note no">' + (rec.was ? 'Still in Mistake review' : 'Saved to Mistake review') + '</span>';
    U.$all('.q-option').forEach(function (b, j) {
      b.disabled = true;
      if (j === q.answer) { b.classList.add('correct'); b.setAttribute('aria-label', 'Correct answer: ' + q.options[j]); }
      else if (j === i) { b.classList.add('wrong'); b.setAttribute('aria-label', 'Your answer, incorrect: ' + q.options[j]); }
    });
    Sfx.play(ok ? 'correct' : 'wrong');
    if (ok && run.streak >= 3) Sfx.play('streak');
    celebrate(ok, U.$all('.q-option')[i]);
    U.$('#qzFeedback').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><strong>' +
      (ok ? '✓ Correct!' : '✗ Not quite. The answer is ' + LETTERS[q.answer] + ': ' + esc(q.options[q.answer])) + '</strong>' + esc(q.src.x) + note + '<button type="button" class="rpt-link" id="qzReport">' + icon('flag', 'ico-sm') + ' Report a mistake</button></div>';
    U.$('#qzReport').addEventListener('click', function () { Report.open('mistake', { question: q.src.q, answer: q.options[q.answer], topic: q.topic || '' }); });
    var nb = U.$('#qzNext');
    nb.innerHTML = (run.i === run.qs.length - 1 ? 'See results ' : 'Next ') + icon('arrow', 'ico-sm');
    nb.classList.remove('hidden');
    nb.focus();
  }

  /* Right/wrong feedback: the picked answer pops (right) or shakes (wrong), a badge stamps
     onto the card, and a right answer bursts confetti from the option. Skipped with reduced motion. */
  var BURST = ['#F7B500', '#7F8A8F', '#00994A', '#1172C4', '#D0203A', '#8CC63F'];
  function celebrate(ok, btn) {
    var card = U.$('#qzCard');
    if (!card || !btn) return;
    if (document.documentElement.classList.contains('reduce-motion') || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    btn.classList.add(ok ? 'q-pop' : 'q-shake');
    card.classList.remove('qz-glow-ok', 'qz-glow-no'); void card.offsetWidth;
    card.classList.add(ok ? 'qz-glow-ok' : 'qz-glow-no');
    var cr = card.getBoundingClientRect(), br = btn.getBoundingClientRect();
    var badge = document.createElement('span');
    badge.className = 'qz-badge ' + (ok ? 'ok' : 'no');
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = ok ? '<svg viewBox="0 0 24 24"><path class="draw" d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '<svg viewBox="0 0 24 24"><path class="draw" d="M7 7l10 10M17 7L7 17"/></svg>';
    badge.style.left = (br.right - cr.left - 34) + 'px';
    badge.style.top = (br.top - cr.top + br.height / 2) + 'px';
    card.appendChild(badge);
    if (ok) {
      var cx = br.left - cr.left + br.width * 0.15, cy = br.top - cr.top + br.height / 2;
      for (var k = 0; k < 18; k++) {
        var dot = document.createElement('i');
        var ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 90;
        dot.className = 'qz-confetti';
        dot.setAttribute('aria-hidden', 'true');
        dot.style.left = cx + 'px'; dot.style.top = cy + 'px';
        dot.style.background = BURST[k % BURST.length];
        dot.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
        dot.style.setProperty('--dy', (Math.sin(ang) * dist - 30) + 'px');
        dot.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
        card.appendChild(dot);
        setTimeout((function (d) { return function () { d.remove(); }; })(dot), 900);
      }
      if (run.streak >= 3) {
        var st = document.createElement('span');
        st.className = 'qz-streak'; st.setAttribute('aria-hidden', 'true');
        st.textContent = run.streak + ' in a row!';
        card.appendChild(st);
        setTimeout(function () { st.remove(); }, 1600);
      }
    }
    setTimeout(function () { badge.remove(); }, 1300);
  }

  function next() {
    if (!run.answered) return;
    run.i++;
    if (run.i >= run.qs.length) finish(); else drawQuestion();
  }

  function finish() {
    var total = run.qs.length, pct = Math.round(run.correct / total * 100);
    Sfx.play(pct >= 70 ? 'complete' : 'okay');
    var saveKey = run.isRetry ? null : run.key;
    if (saveKey) {
      var sc = scores(), prev = sc[saveKey];
      sc[saveKey] = { best: Math.max(pct, prev ? prev.best : 0), last: pct, date: new Date().toISOString().slice(0, 10) };
      Store.set('quizScores', sc);
      if (window.App) App.updateProgress();
    }
    run.finished = true;
    var isM = run.key === 'mistakes', leftM = mistakeCount();
    var msg = isM ? (run.cleared ? 'You cleared ' + run.cleared + ' question' + (run.cleared === 1 ? '' : 's') + '. ' : '') + (leftM ? leftM + ' still to fix. Get each right twice to clear it.' : 'Mistake review is empty. Nice work!') : pct >= 90 ? 'Outstanding. You know this cold.' : pct >= 70 ? 'Solid work. Review the misses and you\'re there.' : 'Good start. Read the study guide, then try again.';
    var key = run.key, missed = run.missed, title = run.title, pool = run.pool;
    var topicsMissed = {};
    missed.forEach(function (q) { topicsMissed[q.topic] = (topicsMissed[q.topic] || 0) + 1; });
    U.$('#qzSub').textContent = 'Finished';
    U.$('#qzCard').innerHTML =
      '<div class="row" style="gap:1.8rem;align-items:center"><div class="result-ring" style="--p:' + pct + '"><div><span><strong>' + pct + '%</strong><span class="muted small">' + run.correct + ' of ' + total + '</span></span></div></div>' +
        '<div class="spacer"><h2 tabindex="-1" id="qzDone" style="margin:0 0 .3rem">Results</h2><p style="margin:0">' + msg + '</p>' +
        (isM ? '' : run.isRetry ? '<p class="muted small" style="margin:.3rem 0 0">Retry rounds don\'t change your best score.</p>' : (saveKey === 'custom' ? '<p class="muted small" style="margin:.3rem 0 0">Custom mixes are saved as your "custom" score. Take a single full topic to update its best score.</p>' : '')) +
        '<div class="row" style="margin-top:1rem">' +
          (isM ? (leftM ? '<button class="btn btn-gold" id="qzAgain">' + icon('reset', 'ico-sm') + ' Review ' + Math.min(leftM, 15) + ' again</button>' : '')
               : (missed.length ? '<button class="btn btn-gold" id="qzRetry">' + icon('reset', 'ico-sm') + ' Retry ' + missed.length + ' missed</button>' : '') +
                 '<button class="btn" id="qzAgain">Retake</button>') + '<a class="btn" href="#/quizzes">All quizzes</a></div></div></div>' +
      (missed.length ? '<hr class="divider"><h3>Review what you missed</h3>' +
        '<div class="row" style="gap:.4rem;margin-bottom:.8rem">' + Object.keys(topicsMissed).map(function (k) { return '<a class="chip" href="#/guides/' + k + '">' + esc(U.topicName(k)) + ' · ' + topicsMissed[k] + ' missed → guide</a>'; }).join('') + '</div>' +
        missed.map(function (q) { return '<details class="qa"><summary>' + esc(q.q) + '</summary><p><strong>Answer:</strong> ' + esc(q.o[q.a]) + '. ' + esc(q.x) + '</p></details>'; }).join('')
        : '<hr class="divider"><p class="center" style="font-size:1.1rem">🎉 Perfect score, nothing missed!</p>');
    U.$('#qzDone').focus();
    var main = document.getElementById('main');
    if (U.$('#qzRetry')) U.$('#qzRetry').addEventListener('click', function () { start(main, key, missed, title, true); });
    if (U.$('#qzAgain')) U.$('#qzAgain').addEventListener('click', function () {
      if (key === 'mistakes') start(main, 'mistakes', mistakePool(), 'Mistake review', true);
      else start(main, key, key === 'mixed' ? mixedPool() : pool, title, false);
    });
  }

  function mixedPool() {
    var all = [];
    Object.keys(PFL_QUIZZES).forEach(function (k) { all = all.concat(tagged(k)); });
    return U.shuffle(all).slice(0, 15);
  }

  function onKey(e) {
    if (!run || run.finished) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toUpperCase(), idx = LETTERS.indexOf(k);
    if (idx === -1 && /^[1-4]$/.test(k)) idx = +k - 1;
    if (idx !== -1 && !run.answered && idx < run.qs[run.i].options.length) { e.preventDefault(); answer(idx); }
    else if (e.key === 'Enter' && run.answered && tag !== 'button' && tag !== 'a') { e.preventDefault(); next(); }
  }

  function render(main, params) {
    var key = params[0];
    if (!key) { renderList(main); return; }
    if (key === 'mixed') start(main, 'mixed', mixedPool(), 'Random practice');
    else if (key === 'mistakes') {
      var mp = mistakePool();
      if (!mp.length) {
        main.innerHTML = '<div class="crumb"><a href="#/quizzes">Quizzes</a> / Mistake review</div>' +
          '<section class="panel empty"><h1>No mistakes to review</h1><p>Questions you miss in any quiz are saved here. Get each one right twice to clear it.</p>' +
          '<div class="row" style="justify-content:center;margin-top:1rem"><a class="btn btn-primary" href="#/quizzes/mixed">' + icon('shuffle', 'ico-sm') + ' Take a mixed quiz</a><a class="btn" href="#/quizzes">All quizzes</a></div></section>';
        return;
      }
      start(main, 'mistakes', mp, 'Mistake review', true);
    }
    else if (key === 'custom') {
      var p = prefs();
      if (!p.sel.length) { location.replace('#/quizzes'); return; }
      var pool = poolFromPrefs(p);
      var size = p.size === 'all' ? pool.length : Math.min(+p.size, pool.length);
      var full = p.sel.length === 1 && size === PFL_QUIZZES[p.sel[0]].length && !p.q.trim();
      var list = U.shuffle(pool).slice(0, size);
      start(main, full ? p.sel[0] : 'custom', list, p.sel.length === 1 ? U.topicName(p.sel[0]) : 'Custom quiz');
    } else if (PFL_QUIZZES[key]) start(main, key, tagged(key), U.topicName(key));
    else { main.innerHTML = '<section class="panel empty"><h1>Quiz not found</h1><a class="btn btn-light" href="#/quizzes">All quizzes</a></section>'; return; }
    document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('keydown', onKey); run = null; };
  }

  return { render: render, _run: function () { return run; }, mistakes: { count: mistakeCount, list: mistakeList, record: record } };
})();
