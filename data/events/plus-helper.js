/* Adds extra content to an event pack after it is built (loads after every pack, before js/events.js).
   PFL_PLUS(target, spec)
     target: an event id ('act', 'pfl', ...). If it is a Principles base pack (pbm, pfn, pht, pmk),
             the content also goes to every event built on that base.
     spec (every part optional):
       topics:     { key: { name, look, guide, questions, flashcards } }   new topic with its own guide
       questions:  { topicKey: [question, ...] }                           more questions for existing topics
       flashcards: [[term, def, topicKey], ...]
       scenarios:  [[id, title, level, you, judge, situation, [4 goals], [[q, tip] x5], opener, topicKey], ...]
       blueprint:  { topicKey: weight, ... }  how the 100-question mock exam spreads across topics
   Compact formats (same as series-helper.js):
     guide:    { icon, intro, sections: [[h, html]], vocab: [[t, d]], formulas: [[name, eq, ex]], notes: [], cheat: [] }
     question: [q, [4 options], answer index, explanation]
   All content must be original. */
window.PFL_PLUS = function (target, spec) {
  var isPfl = target === 'pfl';
  function pack(id) {
    if (id === 'pfl') return { id: 'pfl', topics: window.PFL_TOPICS, guides: window.PFL_GUIDES, quizzes: window.PFL_QUIZZES, flashcards: window.PFL_FLASHCARDS, scenarios: window.PFL_SCENARIOS, openers: window.PFL_JUDGE_OPENERS || (window.PFL_JUDGE_OPENERS = {}), look: window.PFL_LOOK || {} };
    return PFL_EVENTS[id];
  }
  var root = pack(target); if (!root) return;
  // The base pack plus every event built on it.
  var packs = [root];
  if (!isPfl) Object.keys(PFL_EVENTS).forEach(function (k) { if (PFL_EVENTS[k].base === target) packs.push(PFL_EVENTS[k]); });

  function guideOf(g) {
    return { icon: g.icon || '📘', intro: g.intro || '',
      sections: (g.sections || []).map(function (s) { return { h: s[0], body: s[1] }; }),
      vocab: g.vocab || [], notes: g.notes || [], cheat: g.cheat || [],
      formulas: (g.formulas || []).map(function (f) { return { name: f[0], eq: f[1], ex: f[2] }; }) };
  }
  function qOf(r) { return { q: r[0], o: r[1], a: r[2], x: r[3] }; }
  var n = 0;
  function fcOf(f, topic) { return { id: target + '-plus-' + (n++), topic: topic, term: f[0], def: f[1] }; }

  // New topics: one shared question array so every pack sees the same questions.
  Object.keys(spec.topics || {}).forEach(function (key) {
    var t = spec.topics[key], qs = (t.questions || []).map(qOf), guide = t.guide ? guideOf(t.guide) : null;
    var cards = (t.flashcards || []).map(function (f) { return fcOf(f, key); });
    packs.forEach(function (p) {
      p.topics[key] = t.name;
      if (guide) p.guides[key] = guide;
      p.quizzes[key] = qs;
      if (p.look) p.look[key] = t.look || 'income';
      cards.forEach(function (c) { p.flashcards.push(c); });
    });
  });
  // More questions for existing topics (arrays are shared between a base and its events,
  // so push once per distinct array).
  Object.keys(spec.questions || {}).forEach(function (key) {
    var seen = [];
    packs.forEach(function (p) {
      var arr = p.quizzes[key]; if (!arr || seen.indexOf(arr) !== -1) return;
      seen.push(arr);
      spec.questions[key].forEach(function (r) { arr.push(qOf(r)); });
    });
  });
  if (spec.flashcards) {
    var cards = spec.flashcards.map(function (f) { return fcOf(f, f[2]); });
    packs.forEach(function (p) { cards.forEach(function (c) { if (p.topics[c.topic]) p.flashcards.push(c); }); });
  }
  if (spec.scenarios) {
    var scen = spec.scenarios.map(function (s) {
      return { id: s[0], title: s[1], level: s[2], you: s[3], judge: s[4], situation: s[5], goals: s[6],
        followUps: s[7].map(function (f) { return { q: f[0], tip: f[1] }; }), opener: s[8], topic: s[9] };
    });
    packs.forEach(function (p) {
      scen.forEach(function (s) {
        var topic = p.topics[s.topic] ? s.topic : Object.keys(p.topics)[0];
        p.openers[s.id] = s.opener;
        p.scenarios.push({ id: s.id, title: s.title, topic: topic, level: s.level, you: s.you, judge: s.judge, situation: s.situation, goals: s.goals, followUps: s.followUps });
      });
    });
  }
  if (spec.blueprint) { if (isPfl) window.PFL_BLUEPRINT = spec.blueprint; else root.blueprint = spec.blueprint; }
};
