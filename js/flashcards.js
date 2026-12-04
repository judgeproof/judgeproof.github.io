/* Flashcards: topic chips, flip, got it / still learning, shuffle, progress. */
window.Flashcards = (function () {
  var esc = U.esc, icon = Art.icon;
  var state = null;

  function mastered() { return Store.get('fcMastered', []) || []; }
  function setMastered(list) { Store.set('fcMastered', list); }

  function filtered() {
    var m = mastered();
    return PFL_FLASHCARDS.filter(function (c) {
      if (state.topic !== 'all' && c.topic !== state.topic) return false;
      if (state.learningOnly && m.indexOf(c.id) !== -1) return false;
      return true;
    });
  }
  function rebuildDeck(doShuffle) {
    var cards = filtered();
    state.deck = doShuffle ? U.shuffle(cards) : cards;
    state.index = 0;
    state.flipped = false;
    state.done = false;
    state.got = 0;
    state.learn = 0;
  }
  function savePrefs() { Store.set('fcPrefs', { topic: state.topic, learningOnly: state.learningOnly }); }

  function render(main) {
    state = { topic: 'all', learningOnly: false, deck: [], index: 0, flipped: false };
    var saved = Store.get('fcPrefs', null);
    if (saved && (saved.topic === 'all' || PFL_TOPICS[saved.topic])) state.topic = saved.topic;
    if (saved) state.learningOnly = !!saved.learningOnly;
    rebuildDeck(false);

    var chips = '<button data-t="all">All</button>' + Object.keys(PFL_TOPICS).map(function (k) { return '<button data-t="' + k + '">' + esc(PFL_TOPICS[k]) + '</button>'; }).join('');
    main.innerHTML =
      '<div class="crumb">Practice</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Flashcards</h1><p>Flip a card, then be honest: <strong>Got it</strong> or <strong>Still learning</strong>.</p></div>' +
        '<div class="ph-actions"><button class="btn" id="fcShuffle">' + icon('shuffle', 'ico-sm') + ' Shuffle</button><button class="btn" id="fcReset">' + icon('reset', 'ico-sm') + ' Reset</button></div></div>' +
      '<section class="panel">' +
        '<div class="row" style="gap:1rem;margin-bottom:1.1rem"><span class="icon-badge">' + icon('cards') + '</span>' +
          '<div class="spacer"><h2 style="margin:0" id="fcSetName"></h2><p class="muted" style="margin:0" id="fcProgText"></p></div>' +
          '<span class="pct-badge" id="fcPct"></span></div>' +
        '<div id="fcSeg"></div>' +
        '<div class="row" style="margin-top:1.2rem;gap:1rem"><div class="topic-chips" role="group" aria-label="Filter by topic">' + chips + '</div><span class="spacer"></span>' +
          '<label class="row small" style="margin:0;gap:.6rem;font-weight:700"><span class="switch"><input type="checkbox" id="fcLearning"><span></span></span> Still learning only</label></div>' +
      '</section>' +
      '<div class="row" style="justify-content:center;margin-bottom:.8rem"><span class="muted small" id="fcPos" aria-live="polite"></span></div>' +
      '<div id="fcArea"></div>' +
      '<p class="center small muted" style="margin-top:1rem"><kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>1</kbd> still learning · <kbd>2</kbd> got it</p>';

    U.$('#fcLearning').checked = state.learningOnly;
    U.$all('.topic-chips button').forEach(function (b) {
      b.addEventListener('click', function () { state.topic = b.getAttribute('data-t'); savePrefs(); rebuildDeck(false); draw(); });
    });
    U.$('#fcLearning').addEventListener('change', function (e) { state.learningOnly = e.target.checked; savePrefs(); rebuildDeck(false); draw(); });
    U.$('#fcShuffle').addEventListener('click', function () { rebuildDeck(true); draw(); U.toast('Cards shuffled'); });
    U.$('#fcReset').addEventListener('click', function () {
      if (confirm('Reset all flashcard progress?')) { setMastered([]); rebuildDeck(false); draw(); U.toast('Flashcard progress reset'); }
    });
    document.addEventListener('keydown', onKey);
    draw();
    return function cleanup() { document.removeEventListener('keydown', onKey); };
  }

  function draw() {
    var m = mastered();
    U.$all('.topic-chips button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === state.topic)); });
    var pool = PFL_FLASHCARDS.filter(function (c) { return state.topic === 'all' || c.topic === state.topic; });
    var done = pool.filter(function (c) { return m.indexOf(c.id) !== -1; }).length;
    var pct = pool.length ? Math.round(done / pool.length * 100) : 0;
    U.$('#fcSetName').textContent = state.topic === 'all' ? 'All topics' : PFL_TOPICS[state.topic];
    U.$('#fcProgText').textContent = done + ' of ' + pool.length + ' mastered · ' + (pool.length - done) + ' still learning';
    U.$('#fcPct').textContent = pct + '%';
    var seg = '<div class="segbar" role="progressbar" aria-label="Cards mastered" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">';
    pool.forEach(function (c) { seg += '<i class="' + (m.indexOf(c.id) !== -1 ? 'on' : '') + '"></i>'; });
    U.$('#fcSeg').innerHTML = seg + '</div>';

    var area = U.$('#fcArea');
    if (state.done) { drawDone(area, pool, done); return; }
    var focusId = document.activeElement && area.contains(document.activeElement) ? document.activeElement.id : null;
    if (!state.deck.length && (state.got || state.learn)) { drawDone(area, pool, done); return; }
    if (!state.deck.length) {
      U.$('#fcPos').textContent = '';
      area.innerHTML = '<section class="panel empty"><h2>🎉 Nothing left here</h2><p>You have mastered every card in this set.</p><button class="btn btn-light" id="fcShowAll">Show all cards</button></section>';
      U.$('#fcShowAll').addEventListener('click', function () { state.learningOnly = false; U.$('#fcLearning').checked = false; savePrefs(); rebuildDeck(false); draw(); });
      if (window.App) App.updateProgress();
      return;
    }
    if (state.index >= state.deck.length) state.index = 0;
    var c = state.deck[state.index];
    var isM = m.indexOf(c.id) !== -1;
    U.$('#fcPos').textContent = 'Card ' + (state.index + 1) + ' of ' + state.deck.length;
    area.innerHTML =
      '<div class="fc-stage" style="--tc:' + Art.color(c.topic) + '">' +
        '<button class="fc-card' + (state.flipped ? ' flipped' : '') + '" id="fcCard" aria-label="Flashcard: ' + esc(c.term) + '. Press to flip." aria-pressed="' + state.flipped + '">' +
          '<span class="fc-face fc-front">' +
            '<span class="chip fc-topic" style="background:color-mix(in srgb,' + Art.color(c.topic) + ' 18%,transparent);color:' + Art.color(c.topic) + '">' + esc(U.topicName(c.topic)) + '</span>' +
            (isM ? '<span class="chip chip-success fc-mastered">✓ Mastered</span>' : '') +
            '<span class="fc-term">' + esc(c.term) + '</span>' +
            '<span class="fc-hint">Click or press Space to flip</span>' +
          '</span>' +
          '<span class="fc-face fc-back" aria-hidden="' + !state.flipped + '">' +
            '<span class="chip chip-gold fc-topic">' + esc(c.term) + '</span>' +
            '<span class="fc-def">' + esc(c.def) + '</span>' +
          '</span>' +
        '</button>' +
      '</div>' +
      '<div class="row fc-actions">' +
        '<button class="btn" id="fcPrev" aria-label="Previous card">' + icon('back', 'ico-sm') + '</button>' +
        '<button class="btn btn-warn" id="fcLearn">Still learning</button>' +
        '<button class="btn btn-success" id="fcGot">' + icon('check', 'ico-sm') + ' Got it</button>' +
        '<button class="btn" id="fcNext" aria-label="Next card">' + icon('arrow', 'ico-sm') + '</button>' +
      '</div>' +
      '<div class="sr-only" aria-live="polite" id="fcLive">' + (state.flipped ? esc(c.def) : '') + '</div>';
    U.$('#fcCard').addEventListener('click', flip);
    U.$('#fcPrev').addEventListener('click', function () { move(-1); });
    U.$('#fcNext').addEventListener('click', function () { move(1); });
    U.$('#fcGot').addEventListener('click', function () { mark(true); });
    U.$('#fcLearn').addEventListener('click', function () { mark(false); });
    if (focusId && document.getElementById(focusId)) document.getElementById(focusId).focus();
    if (window.App) App.updateProgress();
  }

  function drawDone(area, pool, done) {
    var t = state.topic, setName = t === 'all' ? 'All topics' : PFL_TOPICS[t];
    var left = pool.length - done, seen = state.got + state.learn;
    var sc = t !== 'all' ? PFL_SCENARIOS.filter(function (x) { return x.topic === t; })[0] : null;
    U.$('#fcPos').textContent = 'Deck complete';
    setTimeout(function () { Sfx.play('complete'); }, 150);
    var next = [
      [t === 'all' ? '#/quizzes/mixed' : '#/quizzes/' + t, 'list', '', 'Take the quiz', t === 'all' ? '15 mixed questions' : PFL_QUIZZES[t].length + ' ' + setName + ' questions'],
      [sc ? '#/roleplays/' + sc.id : '#/roleplays/random', 'mic', 'gold', 'Practice a role-play', sc ? sc.title : 'A random timed scenario'],
      [t === 'all' ? '#/guides' : '#/guides/' + t, 'book', '', 'Read the study guide', t === 'all' ? 'All 7 topics' : setName + ' guide and formulas'],
      ['#/cram', 'flag', 'gold', 'Cram mode', 'Plan, judge drill and every formula']
    ];
    area.innerHTML =
      '<section class="fc-done" aria-labelledby="fcDoneH">' +
        '<span class="fc-done-icon" aria-hidden="true">' + icon('check') + '</span>' +
        '<h2 id="fcDoneH">Deck complete!</h2>' +
        '<p class="muted">You went through ' + (seen || state.deck.length) + ' card' + ((seen || state.deck.length) === 1 ? '' : 's') + ' in ' + esc(setName) + '.</p>' +
        '<div class="fc-done-stats">' +
          '<div><b class="ok">' + state.got + '</b><span>Got it</span></div>' +
          '<div><b class="warn">' + state.learn + '</b><span>Still learning</span></div>' +
          '<div><b>' + (pool.length ? Math.round(done / pool.length * 100) : 0) + '%</b><span>Set mastered</span></div>' +
        '</div>' +
        '<div class="row fc-done-actions">' +
          '<button class="btn btn-light" id="fcAgain">' + icon('reset', 'ico-sm') + ' Go again</button>' +
          (left ? '<button class="btn btn-warn" id="fcWeak">Review the ' + left + ' still learning</button>' : '') +
        '</div>' +
      '</section>' +
      '<h2 class="fc-next-h">Next, try another way to study</h2>' +
      '<div class="grid-2 fc-next">' + next.map(function (n) {
        return '<a class="tile" href="' + n[0] + '"><span class="ti ' + n[2] + '">' + icon(n[1]) + '</span><span><h3>' + n[3] + '</h3><p>' + esc(n[4]) + '</p></span></a>';
      }).join('') + '</div>';
    U.$('#fcAgain').addEventListener('click', function () { rebuildDeck(true); draw(); });
    var weak = U.$('#fcWeak');
    if (weak) weak.addEventListener('click', function () { state.learningOnly = true; U.$('#fcLearning').checked = true; savePrefs(); rebuildDeck(true); draw(); });
    U.$('#fcAgain').focus();
    if (window.App) App.updateProgress();
  }

  function flip() {
    var card = U.$('#fcCard');
    if (!card) return;
    state.flipped = !state.flipped;
    Sfx.play('flip');
    card.classList.toggle('flipped', state.flipped);
    card.setAttribute('aria-pressed', String(state.flipped));
    U.$('.fc-back').setAttribute('aria-hidden', String(!state.flipped));
    U.$('#fcLive').textContent = state.flipped ? state.deck[state.index].def : '';
  }
  /* Card motion: the current card leaves (slide, or a "Got it" / "Still learning" stamp),
     then the next one slides in from the matching side. Skipped when motion is reduced. */
  var busy = false;
  function reduced() {
    return document.documentElement.classList.contains('reduce-motion') ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function leave(kind, then) {
    var st = U.$('.fc-stage');
    if (!st || reduced()) { then(); return; }
    busy = true;
    st.classList.remove('fc-in-next', 'fc-in-prev');
    if (kind === 'got' || kind === 'learn') {
      var stamp = document.createElement('span');
      stamp.className = 'fc-stamp ' + kind;
      stamp.setAttribute('aria-hidden', 'true');
      stamp.innerHTML = kind === 'got' ? icon('check', 'ico-sm') + ' Got it' : '&#8635; Still learning';
      st.appendChild(stamp);
    }
    st.classList.add('fc-out-' + kind);
    setTimeout(function () { busy = false; then(); }, kind === 'got' || kind === 'learn' ? 430 : 230);
  }
  function enter(dir) {
    var st = U.$('.fc-stage');
    if (!st || reduced()) return;
    st.classList.add('fc-in-' + dir);
    setTimeout(function () { st.classList.remove('fc-in-' + dir); }, 360);
  }
  function move(d, kind) {
    if (!state.deck.length || busy || state.done) return;
    var finishing = d > 0 && state.index === state.deck.length - 1;
    if (!kind) Sfx.play('swipe');
    leave(kind || (d < 0 ? 'prev' : 'next'), function () {
      if (finishing) { state.done = true; state.flipped = false; draw(); return; }
      state.index = (state.index + d + state.deck.length) % state.deck.length;
      state.flipped = false;
      draw();
      enter(d < 0 ? 'prev' : 'next');
    });
  }
  function mark(got) {
    if (!state.deck.length || busy || state.done) return;
    var c = state.deck[state.index], m = mastered(), i = m.indexOf(c.id);
    if (got) state.got++; else state.learn++;
    Sfx.play(got ? 'got' : 'learn');
    if (got && i === -1) m.push(c.id);
    if (!got && i !== -1) m.splice(i, 1);
    setMastered(m);
    if (got && state.learningOnly) {
      leave('got', function () {
        state.deck.splice(state.index, 1); state.flipped = false;
        if (state.index >= state.deck.length) state.done = true;
        draw(); if (!state.done) enter('next');
      });
    }
    else move(1, got ? 'got' : 'learn');
  }
  function onKey(e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.done) return;
    if (e.key === ' ' || e.key === 'Spacebar') { if (tag === 'button') return; e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === '2') mark(true);
    else if (e.key === '1') mark(false);
  }

  return { render: render };
})();
