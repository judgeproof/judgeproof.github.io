/* Study tutor: a chat that answers from PFL Prep's own material (guides, flashcards,
   glossary, quizzes, judge questions, event tips). Runs fully offline, no AI service.
   It defines terms, compares two terms, works through finance math step by step,
   quizzes you, and points to the right page to read more. */
window.Tutor = (function () {
  var esc = U.esc;
  var docs = null, df = {}, avgLen = 1, open = false;
  var last = { topic: null, results: [], shown: 0, quiz: null };

  var STOP = 'a an the is are was were be been am i me my you your it its of to in on for and or but with what whats how do does did can could should would will about this that these those there their they them as at by from if then so than tell explain define definition mean means meaning give some any please just like know want need really much many difference between vs versus also more why when which who whom get got have has had make makes we us our one ok okay hey'.split(' ');
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });

  // Words people use that the material spells differently.
  var SYN = {
    '401k': ['401k', 'retirement'], ira: ['ira', 'retirement'], roth: ['roth', 'ira'],
    fico: ['credit', 'score'], w2: ['w2'], w4: ['w4', 'withhold'], fica: ['fica', 'social', 'medicare'],
    stock: ['stock', 'share'], stocks: ['stock', 'share'], loan: ['loan', 'borrow'], debt: ['debt', 'loan'],
    paycheck: ['paycheck', 'pay', 'net', 'gross'], deductible: ['deductible', 'insurance'],
    refund: ['refund', 'tax'], irs: ['irs', 'tax'], emergency: ['emergency', 'fund'], cd: ['cd', 'certificate', 'deposit']
  };

  var TOPIC_WORDS = {
    income: ['income', 'paycheck', 'pay', 'wage', 'salary', 'job', 'gross', 'net', 'stub', 'w4', 'benefit', 'gig', 'earn'],
    budgeting: ['budget', 'spend', 'spending', 'expense', '50', 'need', 'want', 'track'],
    saving: ['save', 'saving', 'savings', 'emergency', 'compound', 'apy', 'cd', 'bank'],
    investing: ['invest', 'investing', 'stock', 'bond', 'fund', 'etf', 'risk', 'diversif', '401k', 'ira', 'roth', 'retirement', '72'],
    credit: ['credit', 'debt', 'loan', 'apr', 'score', 'card', 'borrow', 'utilization', 'interest'],
    insurance: ['insurance', 'premium', 'deductible', 'policy', 'coverage', 'claim', 'copay'],
    taxes: ['tax', 'taxes', 'irs', 'refund', 'w2', '1040', 'deduction', 'credit', 'withhold', 'fica']
  };

  // Event and study questions the data files don't cover.
  var FAQ = [
    ['How does a ' + EVENT.code + ' role-play work?', 'You get a scenario, a role and four goals (performance indicators). You have about 10 minutes to prep and take notes, then up to 10 minutes with a judge who plays a character. Near the end the judge asks follow-up questions. Formats vary by event and year, so check your official guidelines.', '#/info'],
    ['How is the role-play scored?', 'Judges mostly score how well you cover each of the listed goals, plus how you communicate: a clear greeting, organized explanation, real numbers from the case, answering questions with a reason, and a strong close. Hit every goal by name and back each one with an example.', '#/info'],
    ['How should I structure my presentation?', 'Greet the judge and introduce yourself. Restate their problem. Give a quick roadmap of the 4 goals. Cover each goal: define the idea simply, then apply it to their numbers. Check in for questions. Close with a one-line recap and one clear next step.', '#/cram'],
    ['What should I do in prep time?', 'Underline the 4 goals. Write one point and one number from the case for each. Jot your opener and closer. Leave space for likely judge questions. Do not write a full script, just keywords.', '#/cram'],
    ['What should I bring on event day?', 'Any required ID or name badge, two pens or pencils, a simple calculator if allowed, water, a snack, a watch, and your schedule and room info. Wear professional clothes.', '#/info'],
    ['How do I deal with nerves, or if I blank or freeze?', 'Try box breathing: in 4, hold 4, out 4, hold 4, three times. Memorize your first two sentences. Slow down, because pauses sound confident. If you blank, restate the problem and move to the next goal. The judge wants you to do well.', '#/info'],
    ['What if I don\'t know the answer to a judge question?', 'Pause and say "Great question, let me think." Restate what you do know, connect it to the client\'s situation, and give your best reasoned recommendation. A calm, logical answer scores better than a rushed one.', '#/cram'],
    ['How should I study the night before?', 'Open Cram mode. Read the cheat sheet, do still-learning flashcards, one mixed quiz, one timed role-play out loud, then the judge question drill. Then pack your bag and sleep.', '#/cram'],
    ['Is there a practice exam or mock test?', 'Yes. Open Mock exam from the Quizzes page. It is a timed multiple-choice test like ' + EVENT.exam + ': full length (100 questions, 60 minutes), half length, or a 15-minute quick check. You see your score by topic at the end, and misses go to Mistake review.', '#/exam'],
    ['What topics are on the ' + EVENT.code + ' test?', EVENT.code + ' Prep covers ' + Object.keys(PFL_TOPICS).length + ' areas: ' + Object.keys(PFL_TOPICS).map(function (k) { return PFL_TOPICS[k]; }).join(', ') + '.', '#/guides']
  ];

  /* ---------- text helpers ---------- */
  function strip(html) { var d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function stem(w) {
    if (w.length > 5 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
    if (w.length > 4 && /es$/.test(w) && !/ses$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function norm(s) { return String(s).toLowerCase().replace(/401\s*\(?k\)?/g, '401k').replace(/w-(\d)/g, 'w$1').replace(/[’']/g, '').replace(/[^a-z0-9%$.\s-]/g, ' ').replace(/-/g, ' '); }
  function tokens(s, expand) {
    var out = [];
    norm(s).split(/\s+/).forEach(function (w) {
      w = w.replace(/^[.$]+|[.%]+$/g, '');
      if (!w || STOPSET[w]) return;
      if (expand && SYN[w]) SYN[w].forEach(function (x) { out.push(stem(x)); });
      else out.push(stem(w));
    });
    return out;
  }
  function plain(s) { return norm(s).replace(/\s+/g, ' ').trim(); }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var p = [], i, j;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      var prev = p[0]; p[0] = i;
      for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
    }
    return p[b.length];
  }

  /* ---------- index ---------- */
  function add(d) {
    d.tok = tokens(d.title + ' ' + d.title + ' ' + d.title + ' ' + d.text);
    d.tf = {}; d.tok.forEach(function (t) { d.tf[t] = (d.tf[t] || 0) + 1; });
    Object.keys(d.tf).forEach(function (t) { df[t] = (df[t] || 0) + 1; });
    if (d.type === 'term') {
      d.alias = [];
      var base = d.title.replace(/\([^)]*\)/g, '');
      base.split(/\s+vs\.?\s+|\s+and\s+|\//i).forEach(function (x) { if (x.trim()) d.alias.push(plain(x)); });
      d.alias.push(plain(base));
      var m = d.title.match(/\(([^)]+)\)/); if (m) d.alias.push(plain(m[1]));
    }
    docs.push(d);
  }
  function build() {
    if (docs) return;
    docs = [];
    var seen = {};
    PFL_FLASHCARDS.forEach(function (c) { seen[plain(c.term)] = 1; add({ type: 'term', topic: c.topic, title: c.term, text: c.def, link: '#/flashcards', src: 'Flashcards' }); });
    Object.keys(PFL_GUIDES).forEach(function (k) {
      var g = PFL_GUIDES[k], name = PFL_TOPICS[k];
      (g.vocab || []).forEach(function (v) { if (!seen[plain(v[0])]) { seen[plain(v[0])] = 1; add({ type: 'term', topic: k, title: v[0], text: v[1], link: '#/guides/' + k, src: 'Learn · ' + name }); } });
      g.sections.forEach(function (s) { add({ type: 'guide', topic: k, title: s.h, text: strip(s.body), html: s.body, link: '#/guides/' + k, src: 'Learn · ' + name }); });
      g.formulas.forEach(function (f) { add({ type: 'formula', topic: k, title: f.name, text: f.eq + (f.ex ? '. Example: ' + f.ex : ''), link: '#/guides/' + k, src: 'Formulas · ' + name }); });
      (g.notes || []).concat(g.cheat || []).forEach(function (n) { add({ type: 'tip', topic: k, title: name + ' key point', text: strip(n), link: '#/guides/' + k, src: 'Cheat sheet · ' + name }); });
    });
    PFL_GLOSSARY.forEach(function (g) { if (!seen[plain(g[0])]) { seen[plain(g[0])] = 1; add({ type: 'term', topic: guessTopic(g[0] + ' ' + g[1]), title: g[0], text: g[1], link: '#/info/glossary', src: 'Glossary' }); } });
    Object.keys(PFL_QUIZZES).forEach(function (k) {
      PFL_QUIZZES[k].forEach(function (q) { add({ type: 'quiz', topic: k, title: q.q, text: 'Answer: ' + q.o[q.a] + '. ' + q.x, link: '#/quizzes/' + k, src: 'Quiz · ' + PFL_TOPICS[k] }); });
    });
    PFL_SCENARIOS.forEach(function (s) {
      s.followUps.forEach(function (f) { add({ type: 'judge', topic: s.topic, title: f.q, text: f.tip, link: '#/roleplays/' + s.id, src: 'Judge question · ' + s.title }); });
    });
    FAQ.forEach(function (f) { add({ type: 'faq', topic: null, title: f[0], text: f[1], link: f[2], src: 'Event tips' }); });
    var tot = 0; docs.forEach(function (d) { tot += d.tok.length; }); avgLen = tot / docs.length;
  }

  function guessTopic(s) {
    var t = tokens(s), best = null, bs = 0;
    Object.keys(TOPIC_WORDS).forEach(function (k) {
      var sc = 0; TOPIC_WORDS[k].forEach(function (w) { t.forEach(function (x) { if (x === stem(w) || (w.length > 4 && x.indexOf(w) === 0)) sc++; }); });
      if (sc > bs) { bs = sc; best = k; }
    });
    return best;
  }

  var TYPE_W = { term: 1.25, guide: 1.15, formula: 1.1, faq: 1.2, tip: 0.9, quiz: 0.8, judge: 0.85 };
  function search(q, topic) {
    var qt = tokens(q, true), N = docs.length, res = [], why = /^(why|how|should|when|can|is it)\s/i.test(q.trim());
    if (!qt.length) return res;
    docs.forEach(function (d) {
      var s = 0;
      qt.forEach(function (t) {
        var f = d.tf[t]; if (!f) return;
        var idf = Math.log(1 + (N - df[t] + 0.5) / (df[t] + 0.5));
        s += idf * f * 2.2 / (f + 1.2 * (0.25 + 0.75 * d.tok.length / avgLen));
      });
      if (!s) return;
      s *= TYPE_W[d.type] || 1;
      if (topic && d.topic === topic) s *= 1.15;
      if (why && d.type === 'term') s *= 0.7;
      res.push({ d: d, s: s });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    return res;
  }

  function findTerm(phrase) {
    var p = plain(phrase).replace(/^(a|an|the)\s+/, '').replace(/\s+(mean|means|is|are|work|works)$/, '').trim();
    if (!p) return null;
    var best = null, bs = 99, ps = stem(p);
    docs.forEach(function (d) {
      if (d.type !== 'term') return;
      d.alias.forEach(function (a) {
        var sc = 99;
        if (a === p || stem(a) === ps) sc = 0;
        else if (p.length > 3 && lev(a, p) <= (p.length > 7 ? 2 : 1)) sc = 1;
        else if (a.length > 3 && (' ' + p + ' ').indexOf(' ' + a + ' ') !== -1) sc = 2;
        else if (p.length > 3 && (' ' + a + ' ').indexOf(' ' + p + ' ') !== -1) sc = 3;
        if (sc < bs) { bs = sc; best = d; }
      });
    });
    return best;
  }

  /* ---------- math ---------- */
  function money(n) { return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function nums(q) {
    var out = { money: [], pct: [], years: null, hours: null, months: null, plain: [] };
    var re = /(\$)?\s?(\d[\d,]*(?:\.\d+)?)\s*(k\b|%|percent|years?|yrs?|hours?|hrs?|months?)?/gi, m;
    while ((m = re.exec(q))) {
      var v = parseFloat(m[2].replace(/,/g, '')), u = (m[3] || '').toLowerCase();
      if (u === 'k') v *= 1000;
      if (m[1] || u === 'k') out.money.push(v);
      else if (u === '%' || u === 'percent') out.pct.push(v);
      else if (/^y/.test(u)) out.years = v;
      else if (/^h/.test(u)) out.hours = v;
      else if (/^m/.test(u)) out.months = v;
      else out.plain.push(v);
    }
    return out;
  }
  function math(q) {
    var l = q.toLowerCase(), n = nums(q), M = n.money.concat(n.plain.filter(function (x) { return x >= 100; }));
    var r = n.pct[0], steps;
    if (/rule of 72|double/.test(l) && r) {
      return { topic: 'investing', html: '<p><strong>Rule of 72:</strong> 72 ÷ ' + r + '% ≈ <strong>' + (Math.round(72 / r * 10) / 10) + ' years</strong> to double.</p><p class="tt-sub">It\'s an estimate that works best for rates between about 4% and 12%.</p>' };
    }
    if (/simple/.test(l) && M.length && r && n.years) {
      var I = M[0] * r / 100 * n.years;
      return { topic: 'saving', html: '<p><strong>Simple interest:</strong></p><p class="mono">I = P × r × t<br>= ' + money(M[0]) + ' × ' + (r / 100) + ' × ' + n.years + '<br>= <strong>' + money(I) + '</strong></p><p>Total after ' + n.years + ' years: ' + money(M[0] + I) + '.</p>' };
    }
    if (!/simple|apr|card/.test(l) && M.length && r && n.years) {
      var P = M[0], t = n.years, A = P * Math.pow(1 + r / 100, t);
      steps = '<p><strong>Compound interest</strong> (compounded once a year):</p><p class="mono">A = P × (1 + r)<sup>t</sup><br>= ' + money(P) + ' × (1 + ' + (r / 100) + ')<sup>' + t + '</sup><br>= <strong>' + money(A) + '</strong></p><p>That\'s ' + money(A - P) + ' in interest. Simple interest would only be ' + money(P * r / 100 * t) + ', so compounding added ' + money(A - P - P * r / 100 * t) + '.</p>';
      return { topic: 'saving', html: steps };
    }
    if (/utiliz/.test(l) && M.length >= 2) {
      var u = M[0] / M[1] * 100;
      return { topic: 'credit', html: '<p><strong>Credit utilization:</strong></p><p class="mono">' + money(M[0]) + ' ÷ ' + money(M[1]) + ' × 100 = <strong>' + (Math.round(u * 10) / 10) + '%</strong></p><p>' + (u <= 10 ? 'Excellent. Under 10% is ideal.' : u <= 30 ? 'Good. Keeping it under 30% helps your score.' : 'High. Paying it below 30% would help your credit score.') + '</p>' };
    }
    if (/dti|debt.to.income/.test(l) && M.length >= 2) {
      var dti = M[0] / M[1] * 100;
      return { topic: 'credit', html: '<p><strong>Debt-to-income:</strong></p><p class="mono">' + money(M[0]) + ' ÷ ' + money(M[1]) + ' × 100 = <strong>' + (Math.round(dti * 10) / 10) + '%</strong></p><p>Use monthly debt payments over gross monthly income. Lenders generally like this low; ' + (dti <= 36 ? 'this is in a comfortable range.' : 'this is on the high side for many lenders.') + '</p>' };
    }
    if (/apr|card interest|monthly interest/.test(l) && M.length && r) {
      var mi = M[0] * r / 100 / 12;
      return { topic: 'credit', html: '<p><strong>Monthly card interest (estimate):</strong></p><p class="mono">' + money(M[0]) + ' × (' + r + '% ÷ 12) = <strong>' + money(mi) + '</strong> a month</p><p>That\'s about ' + money(mi * 12) + ' a year if the balance stays the same. Paying the full balance each month avoids interest.</p>' };
    }
    if (/50.?30.?20|budget/.test(l) && M.length) {
      var inc = M[0];
      return { topic: 'budgeting', html: '<p><strong>50/30/20 budget</strong> on ' + money(inc) + ':</p><ul><li>Needs (50%): <strong>' + money(inc * .5) + '</strong></li><li>Wants (30%): <strong>' + money(inc * .3) + '</strong></li><li>Savings and debt payoff (20%): <strong>' + money(inc * .2) + '</strong></li></ul><p class="tt-sub">Use take-home (net) pay. It\'s a starting point, not a rule.</p>' };
    }
    if (/hour|wage|gross/.test(l) && n.hours && M.length) {
      var g = M[0] * n.hours;
      return { topic: 'income', html: '<p><strong>Gross pay:</strong></p><p class="mono">' + money(M[0]) + ' × ' + n.hours + ' hours = <strong>' + money(g) + '</strong></p><p>That\'s before taxes and deductions. Take-home (net) pay will be lower, often 10–25% less for a teen job.</p>' };
    }
    return null;
  }

  /* ---------- answering ---------- */
  function link(d) { return '<a class="tt-src" href="' + d.link + '">' + esc(d.src) + ' ' + Art.icon('arrow', 'ico-sm') + '</a>'; }
  function render(d, short) {
    var body;
    if (d.type === 'guide') body = short ? '<p>' + esc(cut(d.text, 320)) + '</p>' : d.html;
    else if (d.type === 'term') body = '<p><strong>' + esc(d.title) + ':</strong> ' + esc(d.text) + '</p>';
    else if (d.type === 'formula') body = '<p><strong>' + esc(d.title) + '</strong></p><p class="mono">' + esc(d.text) + '</p>';
    else if (d.type === 'judge') body = '<p>A judge might ask: <em>"' + esc(d.title) + '"</em></p><p><strong>A strong answer covers:</strong> ' + esc(d.text) + '</p>';
    else if (d.type === 'quiz') body = '<p>From a practice question: <em>' + esc(d.title) + '</em></p><p>' + esc(d.text) + '</p>';
    else body = '<p>' + esc(d.text) + '</p>';
    return body + link(d);
  }
  function cut(s, n) { return s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s; }
  function chips(list) { return list.length ? '<div class="tt-chips">' + list.map(function (c) { return '<button class="tt-chip" data-ask="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' : ''; }
  function related(results, skip) {
    var out = [], used = {};
    skip.forEach(function (d) { used[d.title] = 1; });
    results.forEach(function (r) {
      if (out.length >= 3 || used[r.d.title]) return;
      if (r.d.type === 'term') { out.push('What is ' + r.d.title.replace(/\s*\(.*\)/, '') + '?'); used[r.d.title] = 1; }
      else if (r.d.type === 'guide' || r.d.type === 'faq') { out.push(r.d.title.replace(/\?$/, '') + (r.d.type === 'faq' ? '?' : '')); used[r.d.title] = 1; }
    });
    return out;
  }

  function quizMe(topic) {
    var k = topic || last.topic || U.shuffle(Object.keys(PFL_QUIZZES))[0];
    var q = U.shuffle(PFL_QUIZZES[k].slice())[0];
    last.quiz = { q: q, topic: k, qi: PFL_QUIZZES[k].indexOf(q) };
    last.topic = k;
    return '<p><strong>' + esc(PFL_TOPICS[k]) + ' question:</strong> ' + esc(q.q) + '</p><div class="tt-opts">' +
      q.o.map(function (o, i) { return '<button class="tt-opt" data-opt="' + i + '">' + String.fromCharCode(65 + i) + '. ' + esc(o) + '</button>'; }).join('') + '</div>';
  }

  function answer(raw) {
    build();
    var q = raw.trim(), l = q.toLowerCase().replace(/[?!.]+$/, '');
    var topic = guessTopic(q);

    if (/^(hi|hey|hello|yo|sup|hiya|good (morning|afternoon|evening))\b/.test(l) && l.split(' ').length <= 4)
      return { html: '<p>Hey! Ask me anything about ' + EVENT.name + ', like a term, some math, or how to handle the judge.</p>' + chips(['What is APR?', 'Quiz me on credit', 'How is the role-play scored?']) };
    if (/^(thanks|thank you|thx|ty|ok thanks|cool|nice|got it)\b/.test(l))
      return { html: '<p>Anytime. Want to keep going?</p>' + chips(['Quiz me', 'Tell me more']) };
    if (/who are you|what can you do|^help$|how do (i|you) use/.test(l))
      return { html: '<p>I\'m ' + EVENT.code + ' Prep\'s study tutor. I answer from this site\'s guides, flashcards, glossary, quizzes and judge questions, all offline. I can:</p><ul><li>Define or compare terms ("Roth vs traditional IRA")</li><li>Work out the math ("$2,000 at 5% for 10 years")</li><li>Quiz you on a topic</li><li>Coach you on the role-play and judge questions</li></ul>' + chips(['Quiz me on taxes', 'What is a deductible?', 'Utilization on $600 balance, $2,000 limit']) };

    if (/quiz me|test me|practice question|ask me a question/.test(l)) return { html: quizMe(topic) };

    if (/^(tell me more|more|go on|continue|keep going|another|what else|example)\b/.test(l)) {
      var nx = last.results.slice(last.shown, last.shown + 1)[0];
      if (nx) { last.shown++; return { html: render(nx.d) + chips(related(last.results.slice(last.shown), [nx.d])) }; }
      if (last.quiz || /another/.test(l)) return { html: quizMe(last.topic) };
    }

    var m = math(q);
    if (m) { last.topic = m.topic; return { html: m.html }; }

    // Compare two terms: "X vs Y", "difference between X and Y"
    var cmp = l.match(/difference between (.+?) and (.+)/) || l.match(/^(?:what(?:'s| is) )?(.+?)\s+(?:vs\.?|versus|or|compared to)\s+(.+)/);
    if (cmp) {
      var a = findTerm(cmp[1]), b = findTerm(cmp[2]);
      if (a && b && a !== b) {
        last.topic = a.topic || topic;
        return { html: '<div class="tt-cmp"><div><strong>' + esc(a.title) + '</strong><p>' + esc(a.text) + '</p></div><div><strong>' + esc(b.title) + '</strong><p>' + esc(b.text) + '</p></div></div>' + link(a) + chips(['Quiz me on ' + (PFL_TOPICS[last.topic] || 'this').toLowerCase()]) };
      }
      if (a && b && a === b && /vs/i.test(a.title)) { last.topic = a.topic; return { html: render(a) }; }
    }

    // Definition: "what is X", "define X", "X meaning"
    var def = l.match(/^(?:what(?:'s| is| are| does)|whats|define|definition of|meaning of|explain|describe|what do you mean by)\s+(.+)/) || (l.split(' ').length <= 4 ? [0, l] : null);
    if (def) {
      var t = findTerm(def[1]);
      if (t) {
        last.topic = t.topic; last.results = search(t.title + ' ' + t.text, t.topic).filter(function (r) { return r.d !== t; }); last.shown = 0;
        return { html: render(t) + chips(related(last.results, [t]).slice(0, 2).concat(t.topic ? ['Quiz me on ' + PFL_TOPICS[t.topic].toLowerCase()] : [])) };
      }
    }

    var res = search(q, topic);
    if (!res.length || res[0].s < 2.2) {
      return { html: '<p>I couldn\'t find that in ' + EVENT.code + ' Prep\'s study material. I only know what\'s on this site for ' + EVENT.name + '.</p><p>Try rewording it, or ask about one of these:</p>' + chips(['How is the role-play scored?', 'What is compound interest?', 'Quiz me']) };
    }
    last.results = res; last.shown = 1; last.topic = res[0].d.topic || topic;
    var top = res[0].d, extra = '';
    // A strong second hit of a different kind adds context (e.g. definition + formula).
    var second = res[1] && res[1].s > res[0].s * 0.8 && res[1].d.type !== top.type && res[1].d.type !== 'quiz' ? res[1].d : null;
    if (second) { extra = '<hr class="tt-hr">' + render(second, true); last.shown = 2; }
    return { html: render(top, false) + extra + chips(related(res.slice(1), [top, second].filter(Boolean)).slice(0, 2).concat(res.length > last.shown ? ['Tell me more'] : [])) };
  }

  /* ---------- UI ---------- */
  var fab, panel, log, input, history;

  function save() { Store.set('tutor.log', history.slice(-30)); }
  function bubble(who, html, noSave) {
    var div = document.createElement('div');
    div.className = 'tt-msg tt-' + who;
    div.innerHTML = who === 'me' ? '<p>' + esc(html) + '</p>' : html;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    if (!noSave) { history.push([who, html]); save(); }
    return div;
  }
  function ask(text) {
    text = String(text || '').trim();
    if (!text) return;
    bubble('me', text);
    var typing = bubble('bot', '<span class="tt-typing"><i></i><i></i><i></i></span>', true);
    var reply;
    try { reply = answer(text); } catch (e) { reply = { html: '<p>Something went wrong reading that. Try asking another way.</p>' }; }
    setTimeout(function () {
      typing.remove();
      bubble('bot', reply.html);
      Sfx.play('tap');
    }, 260 + Math.min(500, reply.html.length / 3));
  }

  function welcome() {
    var n = Settings.get().name;
    return '<p>Hi' + (n ? ' ' + esc(n) : '') + '! I\'m your study tutor. Ask me about any ' + EVENT.code + ' term, some math, or the role-play.</p>' +
      chips(['What is the difference between a Roth and traditional IRA?', '$1,000 at 6% for 10 years', 'How is the role-play scored?', 'Quiz me']);
  }

  function setOpen(v) {
    open = v;
    panel.hidden = !v;
    fab.setAttribute('aria-expanded', v);
    fab.classList.toggle('on', v);
    if (v) {
      if (!log.childNodes.length) {
        if (history.length) {
          history.forEach(function (h) { bubble(h[0], h[1], true); });
          U.$all('.tt-opt', log).forEach(function (b) { b.disabled = true; });
        }
        else bubble('bot', welcome());
      }
      log.scrollTop = log.scrollHeight;
      setTimeout(function () { input.focus(); }, 30);
    } else fab.focus();
  }

  function sync() {
    // Hide during a live role-play so it never covers the mic or timer.
    var inRound = /^#\/roleplays\/(?!random$)[^/]+/.test(location.hash) && !!document.querySelector('.rp-split, .rp-stage');
    fab.hidden = inRound;
    if (inRound && open) setOpen(false);
  }

  function init() {
    history = Store.get('tutor.log', []) || [];
    fab = document.createElement('button');
    fab.className = 'tutor-fab';
    fab.id = 'tutorFab';
    fab.setAttribute('aria-controls', 'tutorPanel');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = Art.icon('spark') + '<span>Ask the tutor</span>';
    panel = document.createElement('section');
    panel.className = 'tutor-panel';
    panel.id = 'tutorPanel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Study tutor');
    panel.innerHTML =
      '<header class="tt-head"><span class="tt-avatar">' + Art.icon('spark') + '</span><div><strong>Study tutor</strong><span>Answers from ' + EVENT.code + ' Prep\'s study material</span></div>' +
        '<button class="tt-icon" id="ttClear" title="Clear chat" aria-label="Clear chat">' + Art.icon('reset', 'ico-sm') + '</button>' +
        '<button class="tt-icon" id="ttClose" title="Close" aria-label="Close tutor">&times;</button></header>' +
      '<div class="tt-log" id="ttLog" aria-live="polite"></div>' +
      '<form class="tt-form" id="ttForm"><label for="ttInput" class="sr-only">Ask the tutor</label><input id="ttInput" autocomplete="off" placeholder="Ask anything about ' + EVENT.code + '…" maxlength="300"><button class="tt-send" aria-label="Send">' + Art.icon('arrow') + '</button></form>';
    document.body.appendChild(panel);
    document.body.appendChild(fab);
    log = panel.querySelector('#ttLog');
    input = panel.querySelector('#ttInput');

    fab.addEventListener('click', function () { setOpen(!open); });
    panel.querySelector('#ttClose').addEventListener('click', function () { setOpen(false); });
    panel.querySelector('#ttClear').addEventListener('click', function () { history = []; save(); log.innerHTML = ''; last = { topic: null, results: [], shown: 0, quiz: null }; bubble('bot', welcome(), true); });
    panel.querySelector('#ttForm').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    log.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ask]');
      if (c) { ask(c.getAttribute('data-ask')); return; }
      var o = e.target.closest('[data-opt]');
      if (o && last.quiz && !o.parentNode.classList.contains('answered')) {
        var q = last.quiz.q, pick = +o.getAttribute('data-opt'), ok = pick === q.a;
        o.parentNode.classList.add('answered');
        U.$all('.tt-opt', o.parentNode).forEach(function (b, i) { b.disabled = true; if (i === q.a) b.classList.add('right'); });
        if (!ok) o.classList.add('wrong');
        Sfx.play(ok ? 'correct' : 'wrong');
        if (window.Quiz && Quiz.mistakes) Quiz.mistakes.record({ topic: last.quiz.topic, qi: last.quiz.qi }, ok);
        var t = PFL_TOPICS[last.quiz.topic].toLowerCase();
        for (var hi = history.length - 1; hi >= 0; hi--) { if (history[hi][1].indexOf('tt-opts') !== -1) { history[hi][1] = o.parentNode.parentNode.innerHTML; break; } }
        bubble('bot', '<p><strong>' + (ok ? 'Correct!' : 'Not quite.') + '</strong> ' + esc(q.x) + '</p>' + chips(['Another ' + t + ' question', 'Quiz me on something else']));
        last.quiz = null;
      }
      if (e.target.closest('a[href^="#/"]') && window.innerWidth < 700) setOpen(false);
    });
    window.addEventListener('hashchange', function () { setTimeout(sync, 50); });
    setTimeout(sync, 50);
  }

  // "Another credit question" / "Quiz me on something else"
  var baseAnswer = answer;
  answer = function (raw) {
    var l = raw.toLowerCase();
    var m = l.match(/^another (.+?) question/);
    if (m) { build(); var k = guessTopic(m[1]) || last.topic; return { html: quizMe(k) }; }
    if (/quiz me on something else/.test(l)) { var ks = Object.keys(PFL_QUIZZES).filter(function (k) { return k !== last.topic; }); return { html: quizMe(U.shuffle(ks)[0]) }; }
    return baseAnswer(raw);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { ask: function (t) { if (!open) setOpen(true); ask(t); }, _answer: function (t) { return answer(t); } };
})();
