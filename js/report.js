/* "Report a mistake" and "Send feedback" dialog.
   With accounts on, messages go to Firestore (reports / feedback collections, via js/account.js).
   Without accounts, it falls back to a pre-filled GitHub issue. */
window.Report = (function () {
  var REPO = 'https://github.com/judgeproof/judgeproof.github.io/issues/new';
  var KINDS = {
    mistake: { title: 'Report a mistake', sub: 'Thanks for catching it. What\'s wrong with this question?', chips: ['Wrong answer', 'Confusing wording', 'Typo', 'Explanation is off', 'Other'], ph: 'Optional: tell us more, like what the right answer should be' },
    feedback: { title: 'Send feedback', sub: 'Ideas, bugs, events you want added. It all helps.', chips: ['Add an event', 'Something\'s broken', 'Idea', 'I love it', 'Other'], ph: 'What should we add or fix?' }
  };
  var dlg = null, state = null;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'rpt-dialog';
    dlg.setAttribute('aria-labelledby', 'rptTitle');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }
  function open(kind, context) {
    if (!dlg) build();
    var k = KINDS[kind] || KINDS.feedback;
    state = { kind: kind, context: context || {}, chip: null };
    dlg.innerHTML =
      '<form method="dialog" class="rpt-form" novalidate>' +
        '<div class="rpt-head"><h2 id="rptTitle">' + k.title + '</h2><button type="button" class="rpt-x" aria-label="Close">&times;</button></div>' +
        '<p class="rpt-sub">' + k.sub + '</p>' +
        (context && context.question ? '<blockquote class="rpt-q">' + esc(context.question) + '</blockquote>' : '') +
        '<div class="rpt-chips" role="group" aria-label="Type">' + k.chips.map(function (c) { return '<button type="button" class="rpt-chip" aria-pressed="false">' + esc(c) + '</button>'; }).join('') + '</div>' +
        '<label class="sr-only" for="rptText">Details</label><textarea id="rptText" rows="4" maxlength="1500" placeholder="' + esc(k.ph) + '"></textarea>' +
        '<p class="rpt-msg" role="alert"></p>' +
        '<div class="rpt-actions"><button type="button" class="btn btn-sm rpt-cancel">Cancel</button><button type="submit" class="btn btn-sm btn-gold rpt-send">Send</button></div>' +
      '</form>';
    dlg.querySelector('.rpt-x').onclick = dlg.querySelector('.rpt-cancel').onclick = function () { dlg.close(); };
    [].forEach.call(dlg.querySelectorAll('.rpt-chip'), function (b) {
      b.onclick = function () {
        [].forEach.call(dlg.querySelectorAll('.rpt-chip'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        state.chip = b.textContent; msg('');
      };
    });
    dlg.querySelector('form').onsubmit = function (e) { e.preventDefault(); send(); };
    dlg.showModal();
  }
  function msg(t, ok) { var m = dlg.querySelector('.rpt-msg'); m.textContent = t || ''; m.classList.toggle('ok', !!ok); }
  function send() {
    var text = dlg.querySelector('#rptText').value.trim();
    if (!state.chip && !text) { msg('Pick a type or write a note first.'); return; }
    var payload = {
      kind: state.kind, type: state.chip || 'Other', text: text,
      event: (window.EVENT && window.EVENT.id) || '', page: location.hash || '#/',
      question: state.context.question || '', answer: state.context.answer || '', topic: state.context.topic || ''
    };
    var btn = dlg.querySelector('.rpt-send');
    if (window.GRAccount && window.GRAccount.send) {
      btn.disabled = true;
      window.GRAccount.send(payload).then(function () {
        msg('Sent. Thank you!', true);
        setTimeout(function () { dlg.close(); }, 900);
        if (window.U && U.toast) U.toast(state.kind === 'mistake' ? 'Thanks, we\'ll check that question' : 'Thanks for the feedback');
      }, function () { btn.disabled = false; msg('Couldn\'t send. Check your connection and try again.'); });
    } else {
      var body = '**Type:** ' + payload.type + '\n**Event:** ' + payload.event + '\n**Page:** ' + payload.page +
        (payload.question ? '\n**Question:** ' + payload.question + '\n**Listed answer:** ' + payload.answer : '') + '\n\n' + payload.text;
      window.open(REPO + '?title=' + encodeURIComponent((state.kind === 'mistake' ? 'Mistake: ' : 'Feedback: ') + payload.type) + '&body=' + encodeURIComponent(body), '_blank', 'noopener');
      dlg.close();
    }
  }
  /* Any element with data-feedback opens the feedback dialog. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-feedback]');
    if (t) { e.preventDefault(); open('feedback'); }
  });
  return { open: open };
})();
