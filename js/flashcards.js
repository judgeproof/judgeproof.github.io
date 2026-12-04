/* Flashcards page. Progress is stored as a list of mastered card ids. */
window.Flashcards = (function () {
  var esc = U.esc;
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
  }

  function render(main) {
    state = { topic: 'all', learningOnly: false, deck: [], index: 0, flipped: false };
    var saved = Store.get('fcPrefs', null);
    if (saved && (saved.topic === 'all' || PFL_TOPICS[saved.topic])) state.topic = saved.topic;
    if (saved) state.learningOnly = !!saved.learningOnly;
    rebuildDeck(false);

    var opts = '<option value="all">All topics (' + PFL_FLASHCARDS.length + ')</option>';
    Object.keys(PFL_TOPICS).forEach(function (k) {
      var n = PFL_FLASHCARDS.filter(function (c) { return c.topic === k; }).length;
      opts += '<option value="' + k + '">' + esc(PFL_TOPICS[k]) + ' (' + n + ')</option>';
    });

    main.innerHTML =
      '<div class="page-head"><h1>Flashcards</h1><p>Flip a card, then be honest: mark it <strong>Got it</strong> or <strong>Still learning</strong>. Your progress saves on this device.</p></div>' +
      '<div class="card fc-toolbar">' +
        '<div class="row">' +
          '<label for="fcTopic" class="sr-only">Filter by topic</label>' +
          '<select id="fcTopic">' + opts + '</select>' +
          '<label class="row small" style="font-weight:500;margin:0"><input type="checkbox" id="fcLearning"> Only cards I\'m still learning</label>' +
          '<span class="spacer"></span>' +
          '<button class="btn" id="fcShuffle" aria-label="Shuffle cards">🔀 Shuffle</button>' +
          '<button class="btn" id="fcReset" aria-label="Reset flashcard progress">↺ Reset</button>' +
        '</div>' +
        '<div style="margin-top:1rem">' +
          '<div class="row small"><span id="fcProgText"></span><span class="spacer"></span><span id="fcPos" class="muted"></span></div>' +
          '<div class="progress" role="progressbar" aria-label="Cards mastered" aria-valuemin="0" aria-valuemax="100" id="fcBar"><span></span></div>' +
        '</div>' +
      '</div>' +
      '<div id="fcArea"></div>' +
      '<p class="center small muted">Keyboard: <kbd>Space</kbd> flip · <kbd>←</kbd>/<kbd>→</kbd> move · <kbd>1</kbd> still learning · <kbd>2</kbd> got it</p>';

    U.$('#fcTopic').value = state.topic;
    U.$('#fcLearning').checked = state.learningOnly;
    U.$('#fcTopic').addEventListener('change', function (e) { state.topic = e.target.value; savePrefs(); rebuildDeck(false); draw(); });
    U.$('#fcLearning').addEventListener('change', function (e) { state.learningOnly = e.target.checked; savePrefs(); rebuildDeck(false); draw(); });
    U.$('#fcShuffle').addEventListener('click', function () { rebuildDeck(true); draw(); U.toast('Cards shuffled'); });
    U.$('#fcReset').addEventListener('click', function () {
      if (confirm('Reset all flashcard progress?')) { setMastered([]); rebuildDeck(false); draw(); U.toast('Flashcard progress reset'); }
    });

    document.addEventListener('keydown', onKey);
    draw();
    return function cleanup() { document.removeEventListener('keydown', onKey); };
  }

  function savePrefs() { Store.set('fcPrefs', { topic: state.topic, learningOnly: state.learningOnly }); }

  function draw() {
    var m = mastered();
    var pool = PFL_FLASHCARDS.filter(function (c) { return state.topic === 'all' || c.topic === state.topic; });
    var done = pool.filter(function (c) { return m.indexOf(c.id) !== -1; }).length;
    var pct = pool.length ? Math.round(done / pool.length * 100) : 0;
    U.$('#fcProgText').textContent = done + ' of ' + pool.length + ' mastered (' + pct + '%)';
    var bar = U.$('#fcBar');
    bar.setAttribute('aria-valuenow', pct);
    bar.firstChild.style.width = pct + '%';

    var area = U.$('#fcArea');
    var focusId = document.activeElement && area.contains(document.activeElement) ? document.activeElement.id : null;
    if (!state.deck.length) {
      U.$('#fcPos').textContent = '';
      area.innerHTML = '<div class="card center"><h2 style="margin-top:0">🎉 Nothing left here</h2><p>You have mastered every card in this set.</p><button class="btn btn-primary" id="fcShowAll">Show all cards</button></div>';
      U.$('#fcShowAll').addEventListener('click', function () {
        state.learningOnly = false; U.$('#fcLearning').checked = false; savePrefs(); rebuildDeck(false); draw();
      });
      if (window.App) App.updateProgress();
      return;
    }
    if (state.index >= state.deck.length) state.index = 0;
    var c = state.deck[state.index];
    var isM = m.indexOf(c.id) !== -1;
    U.$('#fcPos').textContent = 'Card ' + (state.index + 1) + ' of ' + state.deck.length;

    area.innerHTML =
      '<div class="fc-stage">' +
        '<button class="fc-card' + (state.flipped ? ' flipped' : '') + '" id="fcCard" aria-label="Flashcard: ' + esc(c.term) + '. Press to flip." aria-pressed="' + state.flipped + '">' +
          '<span class="fc-face fc-front">' +
            '<span class="chip fc-topic">' + esc(U.topicName(c.topic)) + '</span>' +
            (isM ? '<span class="chip fc-mastered">✓ Mastered</span>' : '') +
            '<span class="fc-term">' + esc(c.term) + '</span>' +
            '<span class="fc-hint">Click or press Space to flip</span>' +
          '</span>' +
          '<span class="fc-face fc-back" aria-hidden="' + !state.flipped + '">' +
            '<span class="chip fc-topic">' + esc(c.term) + '</span>' +
            '<span class="fc-def">' + esc(c.def) + '</span>' +
          '</span>' +
        '</button>' +
      '</div>' +
      '<div class="row fc-actions">' +
        '<button class="btn" id="fcPrev" aria-label="Previous card">← Prev</button>' +
        '<button class="btn btn-warn" id="fcLearn">Still learning</button>' +
        '<button class="btn btn-success" id="fcGot">Got it ✓</button>' +
        '<button class="btn" id="fcNext" aria-label="Next card">Next →</button>' +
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

  function flip() {
    state.flipped = !state.flipped;
    var card = U.$('#fcCard');
    if (!card) return;
    card.classList.toggle('flipped', state.flipped);
    card.setAttribute('aria-pressed', state.flipped);
    var c = state.deck[state.index];
    U.$('.fc-back').setAttribute('aria-hidden', !state.flipped);
    U.$('#fcLive').textContent = state.flipped ? c.def : '';
  }

  function move(d) {
    if (!state.deck.length) return;
    state.index = (state.index + d + state.deck.length) % state.deck.length;
    state.flipped = false;
    draw();
  }

  function mark(got) {
    if (!state.deck.length) return;
    var c = state.deck[state.index];
    var m = mastered();
    var i = m.indexOf(c.id);
    if (got && i === -1) m.push(c.id);
    if (!got && i !== -1) m.splice(i, 1);
    setMastered(m);
    if (got && state.learningOnly) {
      state.deck.splice(state.index, 1);
      state.flipped = false;
      draw();
    } else {
      move(1);
    }
  }

  function onKey(e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (tag === 'button') return; // focused buttons (incl. the card) handle Space natively
      e.preventDefault(); flip();
    } else if (e.key === 'ArrowRight') { move(1); }
    else if (e.key === 'ArrowLeft') { move(-1); }
    else if (e.key === '2') { mark(true); }
    else if (e.key === '1') { mark(false); }
  }

  return { render: render };
})();
