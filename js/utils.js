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

