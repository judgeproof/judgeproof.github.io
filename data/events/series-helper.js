/* Builds an individual series event from a cluster pack plus event-specific content.
   Series events share their career cluster's questions (the cluster exam overlaps a lot),
   then add their own topic, guide, flashcards, questions and role-plays, listed first.
   Compact formats:
     guide: { icon, intro, sections: [[h, html]], vocab: [[t, d]], formulas: [[name, eq, ex]], notes: [], cheat: [] }
     flashcard: [term, def]   question: [q, [4 options], answer index, explanation]
     scenario: [id, title, level, you, judge, situation, [4 goals], [[q, tip] x5], opener] */
window.PFL_SERIES = function (o) {
  var B = PFL_EVENTS[o.base], t = o.topic;
  var g = o.guide;
  var guide = {
    icon: g.icon, intro: g.intro,
    sections: g.sections.map(function (s) { return { h: s[0], body: s[1] }; }),
    vocab: g.vocab, notes: g.notes || [], cheat: g.cheat,
    formulas: (g.formulas || []).map(function (f) { return { name: f[0], eq: f[1], ex: f[2] }; })
  };
  var topics = {}; topics[t] = o.topicName;
  Object.keys(B.topics).forEach(function (k) { topics[k] = B.topics[k]; });
  var guides = {}; guides[t] = guide;
  Object.keys(B.guides).forEach(function (k) { guides[k] = B.guides[k]; });
  var quizzes = {}; quizzes[t] = o.questions.map(function (r) { return { q: r[0], o: r[1], a: r[2], x: r[3] }; });
  Object.keys(B.quizzes).forEach(function (k) { quizzes[k] = B.quizzes[k]; });
  var look = {}; look[t] = o.look;
  Object.keys(B.look || {}).forEach(function (k) { look[k] = B.look[k]; });
  var openers = {};
  var scen = o.scenarios.map(function (s) {
    openers[s[0]] = s[8];
    return { id: s[0], title: s[1], topic: t, level: s[2], you: s[3], judge: s[4], situation: s[5], goals: s[6],
      followUps: s[7].map(function (f) { return { q: f[0], tip: f[1] }; }) };
  });
  Object.keys(B.openers || {}).forEach(function (k) { openers[k] = B.openers[k]; });
  PFL_EVENTS[o.id] = {
    id: o.id, code: o.code, name: o.name, base: o.base, cluster: o.cluster, group: o.group || 'Individual series', team: !!o.team, prepMin: o.prepMin, presentMin: o.presentMin, area: o.topicName + ' + ' + B.area.toLowerCase(),
    blurb: o.team ? 'Practice ' + o.name + ' case studies with your partner like the real event, then lock in the concepts.' : 'Practice ' + o.name + ' role-plays like the real event, then lock in the concepts.',
    exam: 'a ' + o.cluster + ' cluster exam',
    look: look, topics: topics, guides: guides, quizzes: quizzes, openers: openers,
    flashcards: o.flashcards.map(function (f, i) { return { id: o.id + i, topic: t, term: f[0], def: f[1] }; }).concat(B.flashcards),
    scenarios: scen.concat(B.scenarios)
  };
};
