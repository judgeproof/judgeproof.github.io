/* Small shared helpers. */
window.U = (function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function topicName(key) {
    return (window.PFL_TOPICS && window.PFL_TOPICS[key]) || key;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* A countdown based on wall-clock time so it stays accurate when the tab is
     in the background. onTick(remainingSeconds), onDone(). */
  function Countdown(seconds, onTick, onDone) {
    this.total = seconds;
    this.remaining = seconds;
    this.onTick = onTick;
    this.onDone = onDone;
    this.endAt = null;
    this.handle = null;
    this.finished = false;
  }
  Countdown.prototype.start = function () {
    if (this.handle || this.finished) return;
    var self = this;
    this.endAt = Date.now() + this.remaining * 1000;
    this.handle = setInterval(function () { self._tick(); }, 200);
    this._tick();
  };
  Countdown.prototype._tick = function () {
    this.remaining = Math.max(0, (this.endAt - Date.now()) / 1000);
    if (this.onTick) this.onTick(this.remaining);
    if (this.remaining <= 0) {
      this.stop();
      this.finished = true;
      if (this.onDone) this.onDone();
    }
  };
  Countdown.prototype.pause = function () {
    if (!this.handle) return;
    this.remaining = Math.max(0, (this.endAt - Date.now()) / 1000);
    this.stop();
  };
  Countdown.prototype.stop = function () {
    clearInterval(this.handle);
    this.handle = null;
  };
  Countdown.prototype.isRunning = function () { return !!this.handle; };
  /* Jump ahead by n seconds (used by the self-test helper). */
  Countdown.prototype.skip = function (n) {
    if (this.handle) { this.endAt -= n * 1000; this._tick(); }
    else { this.remaining = Math.max(0, this.remaining - n); if (this.onTick) this.onTick(this.remaining); }
  };

  return { esc: esc, shuffle: shuffle, fmtTime: fmtTime, toast: toast, topicName: topicName, $: $, $all: $all, Countdown: Countdown };
})();

/* Text-to-speech for the judge: picks the most natural voice the browser has
   (Edge "Natural"/Neural voices, Google, Apple Premium/Enhanced) and speaks in
   sentence-sized chunks, which sounds smoother and avoids Chrome cutting off long text. */
window.Voice = (function () {
  var synth = window.speechSynthesis || null;
  var GOOD = ['natural', 'neural', 'premium', 'enhanced', 'wavenet', 'studio'];
  var NAMES = ['aria', 'jenny', 'guy', 'ava', 'andrew', 'emma', 'brian', 'michelle', 'samantha', 'allison', 'susan', 'zoe', 'evan', 'nathan', 'google us english', 'google uk english'];
  function voices() { return synth ? synth.getVoices() : []; }
  function score(v, lang) {
    var n = v.name.toLowerCase(), s = 0, l = (v.lang || '').toLowerCase(), want = (lang || 'en-US').toLowerCase();
    GOOD.forEach(function (g) { if (n.indexOf(g) !== -1) s += 100; });
    if (n.indexOf('online') !== -1) s += 40;
    if (n.indexOf('google') !== -1) s += 50;
    NAMES.forEach(function (g) { if (n.indexOf(g) !== -1) s += 25; });
    if (l.replace('_', '-') === want) s += 30; else if (l.slice(0, 2) === want.slice(0, 2)) s += 10; else s -= 200;
    if (/espeak|compact|novelty|whisper|bad news|bells|bubbles|cellos|jester|organ|trinoids|zarvox|albert|fred|junior|ralph|kathy/.test(n)) s -= 300;
    return s;
  }
  function list(lang) {
    return voices().filter(function (v) { return score(v, lang) > -100; })
      .sort(function (a, b) { return score(b, lang) - score(a, lang); });
  }
  function pick(lang, name) {
    var all = voices();
    if (name) { var m = all.filter(function (v) { return v.name === name; })[0]; if (m) return m; }
    return list(lang)[0] || null;
  }
  function chunks(text) {
    return (String(text).match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [text]).map(function (t) { return t.trim(); }).filter(Boolean);
  }
  function speak(text, opts) {
    opts = opts || {};
    if (!synth) { if (opts.onend) opts.onend(); return; }
    synth.cancel();
    var v = pick(opts.lang, opts.voice);
    // Edge's neural voices read a whole passage with natural flow; splitting adds robotic gaps.
    // Only Chrome's Google voices need chunks (they cut off long text).
    var parts = v && /natural|neural|online/i.test(v.name) ? [String(text)] : chunks(text);
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = opts.lang || 'en-US';
      var natural = v && /natural|neural|online|google|premium|enhanced/i.test(v.name);
      u.rate = natural ? 1 : 0.95;
      u.pitch = 1;
      if (i === parts.length - 1 && opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }
      synth.speak(u);
    });
  }
  function cancel() { if (synth) try { synth.cancel(); } catch (e) {} }
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', function () {});
  return { supported: !!synth, list: list, pick: pick, speak: speak, cancel: cancel };
})();
