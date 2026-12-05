/* Cram mode: everything for the night before (or morning of) the event, on one page. */
window.Cram = (function () {
  var esc = U.esc, icon = Art.icon;
  var drillTimer = null;

  var PLAN = [
    ['sheet', '#/guides/all/cheat', 'Read the one-page cheat sheet', '10 min · every topic\'s key points and formulas'],
    ['cards', '#/flashcards', 'Flashcards: "still learning" only', '15 min · turn on "Still learning only"'],
    ['quiz', '#/exam', 'Mock exam: quick check', '15 min · 25 timed questions, then review every miss'],
    ['rp', '#/roleplays/random', 'One full timed role-play, out loud', '25 min · answer the judge\'s questions too'],
    ['drill', '#drill', 'Judge question drill (below)', '10 min · 5 questions, 30 seconds each'],
    ['script', '#script', 'Memorize your opener and closer', '5 min · say them out loud 3 times'],
    ['sleep', '#/info', 'Pack your bag, then stop and sleep', 'Sleep locks in what you studied']
  ];

  var SCRIPT = [
    ['Greet', 'Hi, I\'m [name] from [your role]. Thanks for meeting with me today.'],
    ['Restate', 'So if I understand right, you\'re dealing with [their problem], and you want [their goal].'],
    ['Roadmap', 'I\'d like to cover [goal 1], [goal 2], [goal 3] and [goal 4]. Sound good?'],
    ['Each goal', 'First, [concept]. That means [simple definition]. For you, that looks like [number from the case], because [reason].'],
    ['Check in', 'Does that make sense so far? What questions do you have?'],
    ['Close', 'To sum up: [1-line recap]. Your next step is [one clear action]. Thank you for your time!']
  ];

  var MORNING = [
    'Eat a real breakfast and bring water',
    'Read only your opener, closer and formulas. No new material.',
    'Arrive early and find your room',
    'In prep: underline the 4 goals, plan one point per goal, write one number for each',
    'Speak slower than feels natural. Pauses sound confident.',
    'Stand or sit tall, make eye contact, and shake hands if offered',
    'If you blank: restate the problem, then move to the next goal'
  ];

  function allFollowUps() {
    var out = [];
    PFL_SCENARIOS.forEach(function (s) { s.followUps.forEach(function (f) { out.push({ q: f.q, tip: f.tip, s: s }); }); });
    return out;
  }

  function stopDrill() { if (drillTimer) { drillTimer.stop(); drillTimer = null; } }

  function render(main) {
    var d0 = new Date(), tk = d0.getFullYear() + '-' + (d0.getMonth() + 1) + '-' + d0.getDate();
    var done = Store.get('cram.' + tk, {}) || {};
    var set = Settings.get();
    var formulas = [];
    Object.keys(PFL_GUIDES).forEach(function (k) { PFL_GUIDES[k].formulas.forEach(function (f) { formulas.push({ t: k, f: f }); }); });
    var mastered = Store.get('fcMastered', []) || [];
    var weak = U.shuffle(PFL_FLASHCARDS.filter(function (c) { return mastered.indexOf(c.id) === -1; })).slice(0, 12);

    main.innerHTML =
      '<div class="crumb">Cram mode</div>' +
      '<div class="page-head"><div class="ph-text"><h1>Test tomorrow? Start here.</h1><p>A 75-minute plan, a judge question drill, a speaking script, and every formula on one page.</p></div>' +
        '<div class="ph-actions"><a class="btn btn-gold" href="#/roleplays/random">' + icon('mic', 'ico-sm') + ' Full practice round</a></div></div>' +

      '<div class="cram-grid">' +
        '<section class="bt cram-plan" aria-labelledby="cpH"><div class="bt-head"><h2 id="cpH">Tonight\'s plan</h2><span class="muted small" id="cpCount"></span></div>' +
          PLAN.map(function (p) {
            return '<div class="plan-item' + (done[p[0]] ? ' done' : '') + '"><input type="checkbox" data-cram="' + p[0] + '" aria-label="Mark done: ' + esc(p[2]) + '"' + (done[p[0]] ? ' checked' : '') + '>' +
              '<a href="' + p[1] + '"' + (p[1].charAt(1) !== '/' ? ' data-scroll="' + p[1].slice(1) + '"' : '') + '><strong>' + esc(p[2]) + '</strong><span>' + esc(p[3]) + '</span></a></div>';
          }).join('') +
        '</section>' +

        '<section class="bt bt-hero cram-drill" id="drill" aria-labelledby="drH" tabindex="-1">' +
          '<div class="bt-head"><h2 id="drH" style="color:#fff">Judge question drill</h2><span class="bt-foot" id="drCount" style="margin:0">0 answered</span></div>' +
          '<p class="bt-foot" id="drCtx" style="margin:0"></p>' +
          '<p class="dr-q" id="drQ"></p>' +
          '<div class="dr-time" id="drTime" role="timer" aria-live="off">0:30</div>' +
          '<p class="dr-tip hidden" id="drTip"></p>' +
          '<div class="row" style="gap:.5rem;margin-top:auto"><button class="btn btn-gold" id="drStart">' + icon('play', 'ico-sm') + ' Start 30s answer</button>' +
            '<button class="btn btn-light btn-sm" id="drShow">Show a strong answer</button><button class="btn btn-sm dr-next" id="drNext">Next question ' + icon('arrow', 'ico-sm') + '</button></div>' +
        '</section>' +
      '</div>' +

      '<section class="dash-section" id="script" tabindex="-1" aria-labelledby="scH"><div class="bt-head"><h2 id="scH">Your speaking script</h2><span class="muted small">Fill the brackets with the case details</span></div>' +
        '<ol class="script-list">' + SCRIPT.map(function (r, i) { return '<li class="bt"><span class="sl-n">0' + (i + 1) + ' · ' + esc(r[0]) + '</span><p>' + esc(r[1]) + '</p></li>'; }).join('') + '</ol></section>' +

      '<section class="dash-section" aria-labelledby="fmH"><div class="bt-head"><h2 id="fmH">Every formula</h2><a href="#/guides/all/cheat" style="font-weight:700">Printable cheat sheet</a></div>' +
        '<div class="formula-grid">' + formulas.map(function (x) {
          return '<div class="bt formula-card"><span class="small" style="color:' + Art.color(x.t) + ';font-weight:800">' + esc(PFL_TOPICS[x.t]) + '</span><strong>' + esc(x.f.name) + '</strong><span class="mono">' + esc(x.f.eq) + '</span>' + (x.f.ex ? '<span class="small muted">' + esc(x.f.ex) + '</span>' : '') + '</div>';
        }).join('') + '</div><p class="small muted" style="margin-top:.8rem">Rates, limits and tax numbers change, so check current official figures.</p></section>' +

      '<section class="dash-section" aria-labelledby="tmH"><div class="bt-head"><h2 id="tmH">Terms you haven\'t mastered</h2><a href="#/flashcards" style="font-weight:700">All flashcards</a></div>' +
        (weak.length ? '<div class="term-grid">' + weak.map(function (c) {
          return '<details class="bt term-card"><summary><span>' + esc(c.term) + '</span><span class="small muted">' + esc(PFL_TOPICS[c.topic]) + '</span></summary><p>' + esc(c.def) + '</p></details>';
        }).join('') + '</div><p class="small muted" style="margin-top:.8rem">Say the meaning out loud before you open each one.</p>'
        : '<p class="muted">You\'ve mastered every flashcard. Nice work.</p>') + '</section>' +

      '<div class="grid-2" style="margin-bottom:2rem">' +
        '<section class="bt"><h2 style="font-size:1.2rem;margin:0 0 .6rem">Tomorrow morning</h2><ul class="cram-list">' + MORNING.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></section>' +
        '<section class="bt"><h2 style="font-size:1.2rem;margin:0 0 .6rem">If you get nervous</h2><ul class="cram-list">' +
          '<li><strong>Box breathing:</strong> in 4, hold 4, out 4, hold 4. Do it 3 times.</li>' +
          '<li>Nerves and excitement feel the same. Tell yourself you\'re excited.</li>' +
          '<li>The judge wants you to do well.</li>' +
          '<li>It\'s fine to pause and say "Great question, let me think."</li>' +
          '<li>Your first two sentences are memorized. Start there.</li></ul>' +
          '<a class="small" href="#/info" style="font-weight:700">What to bring and what to expect</a></section>' +
      '</div>';

    // Plan checkboxes
    var count = function () { var d = Store.get('cram.' + tk, {}) || {}; U.$('#cpCount').textContent = Object.keys(d).length + ' of ' + PLAN.length + ' done'; };
    count();
    U.$all('[data-cram]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        Sfx.play(cb.checked ? 'check' : 'uncheck');
        var d = Store.get('cram.' + tk, {}) || {};
        if (cb.checked) d[cb.getAttribute('data-cram')] = true; else delete d[cb.getAttribute('data-cram')];
        Store.set('cram.' + tk, d);
        cb.parentNode.classList.toggle('done', cb.checked);
        count();
      });
    });
    U.$all('[data-scroll]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var t = U.$('#' + a.getAttribute('data-scroll')); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.focus({ preventScroll: true }); });
    });

    // Judge question drill
    var pool = U.shuffle(allFollowUps()), i = 0, answered = 0;
    var show = function () {
      stopDrill();
      var f = pool[i % pool.length];
      U.$('#drCtx').textContent = 'From "' + f.s.title + '" · ' + f.s.judge;
      U.$('#drQ').textContent = '"' + f.q + '"';
      U.$('#drTip').innerHTML = '<strong>A strong answer covers:</strong> ' + esc(f.tip);
      U.$('#drTip').classList.add('hidden');
      U.$('#drTime').textContent = '0:30';
      U.$('#drTime').classList.remove('over');
      U.$('#drStart').disabled = false;
      U.$('#drShow').hidden = false;
    };
    U.$('#drStart').addEventListener('click', function () {
      stopDrill();
      U.$('#drStart').disabled = true;
      Sfx.play('start');
      drillTimer = new U.Countdown(30, function (rem) { U.$('#drTime').textContent = U.fmtTime(rem); }, function () {
        Sfx.play('ding');
        U.$('#drTime').classList.add('over');
        U.$('#drTip').classList.remove('hidden');
        answered++; U.$('#drCount').textContent = answered + ' answered';
      });
      drillTimer.start();
    });
    U.$('#drShow').addEventListener('click', function () { U.$('#drTip').classList.remove('hidden'); U.$('#drShow').hidden = true; });
    U.$('#drNext').addEventListener('click', function () { i++; show(); });
    show();

    return stopDrill;
  }

  return { render: render };
})();
