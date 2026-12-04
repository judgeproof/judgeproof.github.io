/* Quizzes: per-topic or mixed, with instant feedback and "retry missed". */
window.Quiz = (function () {
  var esc = U.esc;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var run = null;

  function scores() { return Store.get('quizScores', {}) || {}; }

  function renderList(main) {
    var sc = scores();
    var tiles = Object.keys(PFL_QUIZZES).map(function (k) {
      var r = sc[k];
      return '<a class="tile" href="#/quizzes/' + k + '">' +
        '<span class="tile-icon" aria-hidden="true">' + (PFL_GUIDES[k] ? PFL_GUIDES[k].icon : '❓') + '</span>' +
        '<h3>' + esc(U.topicName(k)) + '</h3>' +
        '<p>' + PFL_QUIZZES[k].length + ' questions' + (r ? ' · Best: ' + r.best + '%' : '') + '</p></a>';
    }).join('');
    var total = Object.keys(PFL_QUIZZES).reduce(function (n, k) { return n + PFL_QUIZZES[k].length; }, 0);
    main.innerHTML =
      '<div class="page-head"><h1>Quizzes</h1><p>' + total + ' original multiple-choice questions. You get instant feedback and an explanation after every answer. Answer order is shuffled each time.</p></div>' +
      '<div class="row" style="margin-bottom:1rem"><a class="btn btn-primary" href="#/quizzes/mixed">🎲 Mixed quiz (15 random questions)</a>' +
      (sc.mixed ? '<span class="muted small">Best mixed: ' + sc.mixed.best + '%</span>' : '') + '</div>' +
      '<div class="grid">' + tiles + '</div>';
  }

  function buildQuestions(list) {
    return U.shuffle(list).map(function (q) {
      var idx = U.shuffle([0, 1, 2, 3].slice(0, q.o.length));
      return { src: q, options: idx.map(function (i) { return q.o[i]; }), answer: idx.indexOf(q.a), topic: q.topic };
    });
  }

  function start(main, key, list, isRetry) {
    run = { key: key, qs: buildQuestions(list), i: 0, correct: 0, missed: [], answered: false, isRetry: !!isRetry };
    main.innerHTML =
      '<p><a href="#/quizzes">← All quizzes</a></p>' +
      '<div class="page-head"><h1>' + esc(key === 'mixed' ? 'Mixed quiz' : U.topicName(key)) + (isRetry ? ' · Retry missed' : '') + '</h1></div>' +
      '<div class="card" id="qzCard"></div>';
    drawQuestion();
  }

  function drawQuestion() {
    var q = run.qs[run.i];
    var card = U.$('#qzCard');
    var pct = Math.round(run.i / run.qs.length * 100);
    card.innerHTML =
      '<div class="row small"><span>Question ' + (run.i + 1) + ' of ' + run.qs.length + '</span><span class="spacer"></span><span>Score: ' + run.correct + '</span></div>' +
      '<div class="progress" style="margin:.4rem 0 1rem" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      (run.key === 'mixed' ? '<span class="chip">' + esc(U.topicName(q.topic)) + '</span>' : '') +
      '<h2 style="margin-top:.6rem" id="qzQ" tabindex="-1">' + esc(q.src.q) + '</h2>' +
      '<div class="q-options" role="group" aria-labelledby="qzQ">' +
        q.options.map(function (o, i) {
          return '<button class="q-option" data-i="' + i + '"><span class="letter" aria-hidden="true">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>';
        }).join('') +
      '</div>' +
      '<div id="qzFeedback" aria-live="polite"></div>' +
      '<div class="row"><span class="small muted">Tip: press A–D or 1–4 to answer, Enter for next.</span><span class="spacer"></span><button class="btn btn-primary hidden" id="qzNext">Next →</button></div>';
    run.answered = false;
    U.$all('.q-option', card).forEach(function (b) {
      b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); });
    });
    U.$('#qzNext').addEventListener('click', next);
    U.$('#qzQ').focus();
  }

  function answer(i) {
    if (run.answered) return;
    run.answered = true;
    var q = run.qs[run.i];
    var ok = i === q.answer;
    if (ok) run.correct++; else run.missed.push(q.src);
    U.$all('.q-option').forEach(function (b, j) {
      b.disabled = true;
      if (j === q.answer) { b.classList.add('correct'); b.setAttribute('aria-label', 'Correct answer: ' + q.options[j]); }
      else if (j === i) { b.classList.add('wrong'); b.setAttribute('aria-label', 'Your answer, incorrect: ' + q.options[j]); }
    });
    U.$('#qzFeedback').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><strong>' +
      (ok ? '✓ Correct!' : '✗ Not quite. Correct answer: ' + LETTERS[q.answer] + ') ' + esc(q.options[q.answer])) +
      '</strong>' + esc(q.src.x) + '</div>';
    var nb = U.$('#qzNext');
    nb.textContent = run.i === run.qs.length - 1 ? 'See results' : 'Next →';
    nb.classList.remove('hidden');
    nb.focus();
  }

  function next() {
    if (!run.answered) return;
    run.i++;
    if (run.i >= run.qs.length) finish(); else drawQuestion();
  }

  function finish() {
    var total = run.qs.length;
    var pct = Math.round(run.correct / total * 100);
    if (!run.isRetry) {
      var sc = scores();
      var prev = sc[run.key];
      sc[run.key] = { best: Math.max(pct, prev ? prev.best : 0), last: pct, date: new Date().toISOString().slice(0, 10) };
      Store.set('quizScores', sc);
      if (window.App) App.updateProgress();
    }
    var msg = pct >= 90 ? 'Outstanding! You know this cold.' : pct >= 70 ? 'Solid work. Review the misses and you\'re there.' : 'Good start. Read the study guide, then try again.';
    var key = run.key;
    var missed = run.missed;
    var card = U.$('#qzCard');
    card.innerHTML =
      '<h2 style="margin-top:0" tabindex="-1" id="qzDone">Results</h2>' +
      '<p class="score-big">' + run.correct + ' / ' + total + ' <span class="muted" style="font-size:1.2rem">(' + pct + '%)</span></p>' +
      '<p>' + msg + (run.isRetry ? ' <span class="muted small">(Retry rounds don\'t change your best score.)</span>' : '') + '</p>' +
      (missed.length ? '<h3>Questions you missed</h3><ol>' + missed.map(function (q) {
        return '<li><strong>' + esc(q.q) + '</strong><br><span class="muted">Answer: ' + esc(q.o[q.a]) + '. ' + esc(q.x) + '</span></li>';
      }).join('') + '</ol>' : '<p>🎉 Perfect score, nothing missed!</p>') +
      '<div class="row">' +
        (missed.length ? '<button class="btn btn-primary" id="qzRetry">Retry ' + missed.length + ' missed</button>' : '') +
        '<button class="btn" id="qzAgain">Retake full quiz</button>' +
        (key !== 'mixed' ? '<a class="btn" href="#/guides/' + key + '">Study guide</a>' : '') +
        '<a class="btn" href="#/quizzes">All quizzes</a>' +
      '</div>';
    U.$('#qzDone').focus();
    var main = document.getElementById('main');
    if (missed.length) U.$('#qzRetry').addEventListener('click', function () { start(main, key, missed, true); });
    U.$('#qzAgain').addEventListener('click', function () { start(main, key, poolFor(key), false); });
    run.finished = true;
  }

  function poolFor(key) {
    if (key === 'mixed') {
      var all = [];
      Object.keys(PFL_QUIZZES).forEach(function (k) {
        PFL_QUIZZES[k].forEach(function (q) { var c = Object.assign({}, q); c.topic = k; all.push(c); });
      });
      return U.shuffle(all).slice(0, 15);
    }
    return PFL_QUIZZES[key];
  }

  function onKey(e) {
    if (!run || run.finished) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var k = e.key.toUpperCase();
    var idx = LETTERS.indexOf(k);
    if (idx === -1 && /^[1-4]$/.test(k)) idx = +k - 1;
    if (idx !== -1 && !run.answered && idx < run.qs[run.i].options.length) { e.preventDefault(); answer(idx); }
    else if (e.key === 'Enter' && run.answered && tag !== 'button' && tag !== 'a') { e.preventDefault(); next(); }
  }

  function render(main, params) {
    var key = params[0];
    if (!key) { renderList(main); return; }
    if (key !== 'mixed' && !PFL_QUIZZES[key]) {
      main.innerHTML = '<div class="card"><h1>Quiz not found</h1><p><a href="#/quizzes">Back to quizzes</a></p></div>';
      return;
    }
    start(main, key, poolFor(key), false);
    document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('keydown', onKey); run = null; };
  }

  return { render: render, _run: function () { return run; } };
})();
