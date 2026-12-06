/* Mock exam: a timed multiple-choice test like the online PFL exam. No feedback until
   you submit. Questions are balanced across all seven topics. Progress survives a refresh. */
window.Exam = (function () {
  var esc = U.esc, icon = Art.icon;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var MODES = [
    { id: 'full', n: 100, min: 60, label: 'Full length', sub: '100 questions · 60 minutes' },
    { id: 'half', n: 50, min: 30, label: 'Half length', sub: '50 questions · 30 minutes' },
    { id: 'quick', n: 25, min: 15, label: 'Quick check', sub: '25 questions · 15 minutes' }
  ];
  var ex = null, timer = null, main = null, warned = false;

  function saveRun() { if (ex && !ex.done) Store.set('examRun', ex); }
  function clearRun() { Store.remove ? Store.remove('examRun') : Store.set('examRun', null); }
  function history() { return Store.get('examHistory', []) || []; }

  // Pick n questions. With an event blueprint (topic weights like the real cluster exam),
  // each topic gets its share first; the rest is spread evenly across topics.
  function pick(n) {
    var keys = U.shuffle(Object.keys(PFL_QUIZZES)), pools = {}, out = [];
    keys.forEach(function (k) { pools[k] = U.shuffle(PFL_QUIZZES[k].map(function (q, i) { return { topic: k, qi: i }; })); });
    var bp = window.EVENT && EVENT.blueprint;
    if (bp) {
      var tot = 0; keys.forEach(function (k2) { tot += bp[k2] || 0; });
      if (tot) keys.forEach(function (k2) {
        var want = Math.round(n * (bp[k2] || 0) / tot);
        while (want-- > 0 && pools[k2].length && out.length < n) out.push(pools[k2].pop());
      });
    }
    var k = 0, guard = 0;
    while (out.length < n && guard < 5000) {
      var key = keys[k % keys.length];
      if (pools[key].length) out.push(pools[key].pop());
      k++; guard++;
      if (keys.every(function (x) { return !pools[x].length; })) break;
    }
    return U.shuffle(out).map(function (r) {
      var q = PFL_QUIZZES[r.topic][r.qi];
      return { topic: r.topic, qi: r.qi, order: U.shuffle([0, 1, 2, 3].slice(0, q.o.length)), pick: null, flag: false };
    });
  }
  function src(item) { return PFL_QUIZZES[item.topic][item.qi]; }
  function correctIdx(item) { return item.order.indexOf(src(item).a); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  /* ---------------- Setup ---------------- */
  function setup() {
    var total = Object.keys(PFL_QUIZZES).reduce(function (n, k) { return n + PFL_QUIZZES[k].length; }, 0);
    var h = history();
    main.innerHTML =
      '<div class="crumb"><a href="#/quizzes">Quizzes</a> / Mock exam</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Mock exam</h1><p>A timed multiple-choice test like ' + EVENT.exam + '. No answers shown until you submit.</p></div></div>' +
      '<div class="ex-modes">' + MODES.map(function (m, i) {
        return '<button class="bt ex-mode' + (i === 0 ? ' bt-hero' : '') + '" data-mode="' + m.id + '"><span class="bt-label">' + esc(m.label) + '</span><span class="ex-n">' + m.n + '<small> questions</small></span><span class="bt-foot">' + m.min + ' minutes · all ' + Object.keys(PFL_QUIZZES).length + ' topics</span><span class="ex-go">Start ' + icon('arrow', 'ico-sm') + '</span></button>';
      }).join('') + '</div>' +
      '<div class="grid-2" style="margin-top:1.4rem">' +
        '<section class="bt"><h2 style="font-size:1.15rem;margin:0 0 .5rem">How it works</h2><ul class="cram-list">' +
          '<li>Questions are drawn from all ' + total + ' in the bank, ' + (window.EVENT && EVENT.blueprint ? 'weighted across topics like the real exam' : 'spread evenly across topics') + '.</li>' +
          '<li>Change answers or flag questions any time before you submit.</li>' +
          '<li>When time runs out, the exam submits itself.</li>' +
          '<li>Missed questions go to <a href="#/quizzes/mistakes">Mistake review</a>.</li>' +
          '<li>The real exam\'s length and time can vary by year, so check your official guidelines.</li></ul></section>' +
        '<section class="bt"><h2 style="font-size:1.15rem;margin:0 0 .5rem">Past attempts</h2>' +
          (h.length ? '<ul class="ex-hist">' + h.slice(-6).reverse().map(function (r) {
            return '<li><strong>' + r.pct + '%</strong><span>' + r.correct + '/' + r.n + ' · ' + U.fmtTime(r.used) + ' used</span><span class="muted small">' + esc(r.date) + '</span></li>';
          }).join('') + '</ul>' : '<p class="muted" style="margin:0">No attempts yet. Your scores will show here.</p>') +
        '</section></div>';
    U.$all('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = MODES.filter(function (x) { return x.id === b.getAttribute('data-mode'); })[0];
        ex = { mode: m.id, n: m.n, items: pick(m.n), i: 0, endAt: Date.now() + m.min * 60000, secs: m.min * 60, started: Date.now(), done: false };
        ex.n = ex.items.length;
        warned = false;
        Sfx.play('start');
        saveRun();
        drawExam();
      });
    });
  }

  /* ---------------- Taking the exam ---------------- */
  function drawExam() {
    main.innerHTML =
      '<div class="ex-bar"><div class="ex-bar-in"><strong>Mock exam</strong><span class="muted small" id="exCount"></span><span class="spacer"></span>' +
        '<span class="ex-time" id="exTime" role="timer" aria-live="off"></span><button class="btn btn-sm btn-primary" id="exSubmit">Submit</button></div>' +
        '<div class="progress" aria-hidden="true"><span id="exProg"></span></div></div>' +
      '<div class="ex-layout"><section class="panel ex-card" id="exCard"></section>' +
        '<aside class="panel ex-nav" aria-label="Question navigator"><div class="row" style="margin-bottom:.6rem"><strong>Questions</strong><span class="spacer"></span><span class="small muted ex-legend"><i class="a"></i>answered <i class="f"></i>flagged</span></div><div class="ex-grid" id="exGrid"></div></aside></div>';
    U.$('#exSubmit').addEventListener('click', trySubmit);
    stopTimer();
    timer = setInterval(tick, 500);
    tick();
    drawQ();
    drawGrid();
  }

  function tick() {
    if (!ex || ex.done) return;
    var rem = Math.max(0, Math.round((ex.endAt - Date.now()) / 1000));
    var el = U.$('#exTime');
    if (el) { el.textContent = U.fmtTime(rem); el.classList.toggle('low', rem <= 300); }
    if (rem <= 300 && !warned) { warned = true; Sfx.play('warn'); U.toast('5 minutes left'); }
    if (rem <= 0) { Sfx.play('timeup'); submit(true); }
  }

  function drawQ() {
    var it = ex.items[ex.i], q = src(it);
    U.$('#exCard').innerHTML =
      '<div class="row"><span class="chip">Question ' + (ex.i + 1) + ' of ' + ex.n + '</span><span class="spacer"></span>' +
        '<button class="btn btn-sm ex-flag' + (it.flag ? ' on' : '') + '" id="exFlag" aria-pressed="' + it.flag + '">' + icon('flag', 'ico-sm') + (it.flag ? ' Flagged' : ' Flag') + '</button></div>' +
      '<h2 id="exQ" tabindex="-1" style="font-size:1.3rem;margin:.9rem 0 0">' + esc(q.q) + '</h2>' +
      '<div class="q-options" role="radiogroup" aria-labelledby="exQ">' + it.order.map(function (oi, j) {
        return '<button class="q-option' + (it.pick === j ? ' picked' : '') + '" role="radio" aria-checked="' + (it.pick === j) + '" data-j="' + j + '"><span class="letter" aria-hidden="true">' + LETTERS[j] + '</span><span>' + esc(q.o[oi]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="row"><button class="btn" id="exPrev"' + (ex.i === 0 ? ' disabled' : '') + '>' + icon('back', 'ico-sm') + ' Previous</button><span class="spacer"></span>' +
        '<span class="small muted ex-keys">Keys: <kbd>A</kbd>–<kbd>D</kbd> answer, <kbd>←</kbd> <kbd>→</kbd> move, <kbd>F</kbd> flag</span><span class="spacer"></span>' +
        (ex.i < ex.n - 1 ? '<button class="btn btn-gold" id="exNext">Next ' + icon('arrow', 'ico-sm') + '</button>' : '<button class="btn btn-gold" id="exEnd">Review &amp; submit</button>') + '</div>';
    U.$all('#exCard .q-option').forEach(function (b) { b.addEventListener('click', function () { choose(+b.getAttribute('data-j')); }); });
    U.$('#exFlag').addEventListener('click', toggleFlag);
    U.$('#exPrev').addEventListener('click', function () { go(ex.i - 1); });
    if (U.$('#exNext')) U.$('#exNext').addEventListener('click', function () { go(ex.i + 1); });
    if (U.$('#exEnd')) U.$('#exEnd').addEventListener('click', trySubmit);
    var answered = ex.items.filter(function (x) { return x.pick !== null; }).length;
    U.$('#exCount').textContent = answered + ' of ' + ex.n + ' answered';
    U.$('#exProg').style.width = (answered / ex.n * 100) + '%';
    resetSubmit();
  }

  function drawGrid() {
    U.$('#exGrid').innerHTML = ex.items.map(function (x, i) {
      var c = (x.pick !== null ? ' a' : '') + (x.flag ? ' f' : '') + (i === ex.i ? ' cur' : '');
      return '<button class="ex-cell' + c + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + (x.pick !== null ? ', answered' : ', not answered') + (x.flag ? ', flagged' : '') + '">' + (i + 1) + '</button>';
    }).join('');
    U.$all('#exGrid [data-go]').forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-go')); }); });
  }

  function choose(j) {
    ex.items[ex.i].pick = j;
    Sfx.play('tick');
    saveRun();
    U.$all('#exCard .q-option').forEach(function (b, k) { b.classList.toggle('picked', k === j); b.setAttribute('aria-checked', k === j); });
    var answered = ex.items.filter(function (x) { return x.pick !== null; }).length;
    U.$('#exCount').textContent = answered + ' of ' + ex.n + ' answered';
    U.$('#exProg').style.width = (answered / ex.n * 100) + '%';
    drawGrid();
    resetSubmit();
  }
  function toggleFlag() { var it = ex.items[ex.i]; it.flag = !it.flag; saveRun(); drawQ(); drawGrid(); }
  function go(i) {
    if (i < 0 || i >= ex.n) return;
    ex.i = i; saveRun();
    Sfx.play('swipe');
    drawQ(); drawGrid();
    U.$('#exQ').focus({ preventScroll: true });
  }

  var confirmArmed = false;
  function resetSubmit() { confirmArmed = false; var b = U.$('#exSubmit'); if (b) { b.textContent = 'Submit'; b.classList.remove('btn-danger'); } }
  function trySubmit() {
    var blank = ex.items.filter(function (x) { return x.pick === null; }).length;
    var flagged = ex.items.filter(function (x) { return x.flag; }).length;
    if ((blank || flagged) && !confirmArmed) {
      confirmArmed = true;
      var b = U.$('#exSubmit');
      b.textContent = 'Submit anyway?';
      b.classList.add('btn-danger');
      U.toast((blank ? blank + ' unanswered' : '') + (blank && flagged ? ' and ' : '') + (flagged ? flagged + ' flagged' : '') + '. Press Submit again to finish.');
      b.focus();
      return;
    }
    submit(false);
  }

  /* ---------------- Results ---------------- */
  function submit(timedOut) {
    if (!ex || ex.done) return;
    stopTimer();
    ex.done = true;
    var used = Math.min(ex.secs, Math.round((Date.now() - ex.started) / 1000));
    var correct = 0, byTopic = {};
    ex.items.forEach(function (it) {
      var ok = it.pick === correctIdx(it);
      it.ok = ok;
      if (ok) correct++;
      var t = byTopic[it.topic] || (byTopic[it.topic] = { n: 0, c: 0 });
      t.n++; if (ok) t.c++;
      if (window.Quiz && Quiz.mistakes) Quiz.mistakes.record({ topic: it.topic, qi: it.qi }, ok);
    });
    var pct = Math.round(correct / ex.n * 100);
    var h = history();
    h.push({ pct: pct, correct: correct, n: ex.n, used: used, mode: ex.mode, date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) });
    Store.set('examHistory', h.slice(-20));
    clearRun();
    Sfx.play(pct >= 70 ? 'complete' : 'okay');
    drawResults(correct, pct, used, byTopic, timedOut);
  }

  function drawResults(correct, pct, used, byTopic, timedOut) {
    var topics = Object.keys(byTopic).sort(function (a, b) { return byTopic[a].c / byTopic[a].n - byTopic[b].c / byTopic[b].n; });
    var wrong = ex.items.filter(function (x) { return !x.ok; }).length;
    var msg = pct >= 85 ? 'Excellent. You\'re ready for this.' : pct >= 70 ? 'Solid. Tighten up your weakest topics below.' : pct >= 50 ? 'Getting there. Focus on the two weakest topics, then try again.' : 'Good baseline. Study the weakest topics and use Mistake review.';
    main.innerHTML =
      '<div class="crumb"><a href="#/quizzes">Quizzes</a> / <a href="#/exam">Mock exam</a> / Results</div>' +
      '<section class="panel"><div class="row" style="gap:1.8rem;align-items:center">' +
        '<div class="result-ring" style="--p:' + pct + '"><div><span><strong>' + pct + '%</strong><span class="muted small">' + correct + ' of ' + ex.n + '</span></span></div></div>' +
        '<div class="spacer"><h1 tabindex="-1" id="exDone" style="margin:0 0 .3rem;font-size:1.7rem">' + (timedOut ? 'Time\'s up' : 'Exam submitted') + '</h1><p style="margin:0">' + msg + '</p>' +
          '<p class="muted small" style="margin:.35rem 0 0">Time used: ' + U.fmtTime(used) + ' of ' + U.fmtTime(ex.secs) + '</p>' +
          '<div class="row" style="margin-top:1rem">' + (wrong ? '<a class="btn btn-gold" href="#/quizzes/mistakes">' + icon('reset', 'ico-sm') + ' Mistake review</a>' : '') +
            '<a class="btn" href="#/exam">New exam</a><a class="btn" href="#/quizzes">All quizzes</a></div></div></div></section>' +
      '<section class="panel"><h2>By topic</h2><p class="muted small" style="margin-top:-.3rem">Weakest first. Tap a topic to open its study guide.</p><div class="ex-topics">' +
        topics.map(function (k) {
          var t = byTopic[k], p = Math.round(t.c / t.n * 100);
          return '<a class="ex-topic" href="#/guides/' + k + '" style="--tc:' + Art.color(k) + '"><span class="t">' + esc(PFL_TOPICS[k]) + '</span><span class="thin"><span style="width:' + p + '%"></span></span><span class="v">' + t.c + '/' + t.n + ' · ' + p + '%</span></a>';
        }).join('') + '</div></section>' +
      '<section class="panel"><div class="row" style="margin-bottom:.8rem"><h2 style="margin:0">Review answers</h2><span class="spacer"></span>' +
        '<div class="seg" role="tablist"><button role="tab" data-f="wrong" aria-selected="true">Missed (' + wrong + ')</button><button role="tab" data-f="flag" aria-selected="false">Flagged</button><button role="tab" data-f="all" aria-selected="false">All</button></div></div>' +
        '<div id="exReview"></div></section>';
    var drawReview = function (f) {
      var list = ex.items.map(function (it, i) { return { it: it, i: i }; }).filter(function (r) { return f === 'all' || (f === 'wrong' ? !r.it.ok : r.it.flag); });
      U.$('#exReview').innerHTML = list.length ? list.map(function (r) {
        var it = r.it, q = src(it), mine = it.pick === null ? 'No answer' : q.o[it.order[it.pick]];
        return '<details class="qa"' + (f === 'wrong' && list.length <= 3 ? ' open' : '') + '><summary><span class="ex-mark ' + (it.ok ? 'ok' : 'no') + '">' + (it.ok ? '✓' : '✗') + '</span> ' + (r.i + 1) + '. ' + esc(q.q) + '</summary>' +
          (it.ok ? '' : '<p><strong>Your answer:</strong> ' + esc(mine) + '</p>') + '<p><strong>Correct:</strong> ' + esc(q.o[q.a]) + '. ' + esc(q.x) + '</p></details>';
      }).join('') : '<p class="muted">' + (f === 'wrong' ? 'Nothing missed. Perfect score!' : 'No questions here.') + '</p>';
    };
    U.$all('[data-f]').forEach(function (b) {
      b.addEventListener('click', function () {
        U.$all('[data-f]').forEach(function (x) { x.setAttribute('aria-selected', x === b); });
        drawReview(b.getAttribute('data-f'));
      });
    });
    drawReview('wrong');
    U.$('#exDone').focus();
  }

  function onKey(e) {
    if (!ex || ex.done || !U.$('#exCard')) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('.tutor-panel')) return;
    var k = e.key.toUpperCase(), idx = LETTERS.indexOf(k);
    if (idx === -1 && /^[1-4]$/.test(k)) idx = +k - 1;
    if (idx !== -1 && idx < ex.items[ex.i].order.length) { e.preventDefault(); choose(idx); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(ex.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(ex.i - 1); }
    else if (k === 'F') { e.preventDefault(); toggleFlag(); }
  }

  function render(m) {
    main = m;
    var saved = Store.get('examRun', null);
    if (saved && saved.items && !saved.done) {
      ex = saved; warned = ex.endAt - Date.now() <= 300000;
      if (Date.now() >= ex.endAt) { drawExam(); submit(true); }
      else { drawExam(); U.toast('Resumed your exam in progress'); }
    } else { ex = null; setup(); }
    document.addEventListener('keydown', onKey);
    return function () { stopTimer(); document.removeEventListener('keydown', onKey); };
  }

  return { render: render, _ex: function () { return ex; }, _submit: function () { submit(false); } };
})();
