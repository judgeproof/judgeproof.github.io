/* Sound effects, synthesized with the Web Audio API (no audio files to download).
   Sfx.play('correct') etc. Respects the Sound setting and volume; silent if audio is unavailable. */
window.Sfx = (function () {
  var ctx = null, master = null;

  function on() { var s = Settings.get(); return s.sound !== false; }
  function vol() { var v = Settings.get().soundVol; return typeof v === 'number' ? Math.max(0, Math.min(1, v)) : 0.6; }

  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); master = ctx.createGain(); master.connect(ctx.destination); } catch (e) { ctx = null; return null; }
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    master.gain.value = vol();
    return ctx;
  }

  // One enveloped oscillator note. t = start offset (s), d = length (s).
  function tone(f, t, d, opt) {
    opt = opt || {};
    var c = ctx, o = c.createOscillator(), g = c.createGain(), now = c.currentTime + t;
    o.type = opt.type || 'sine';
    o.frequency.setValueAtTime(f, now);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(opt.to, now + d);
    var peak = opt.gain || 0.2;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + (opt.attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    var out = g;
    if (opt.lp) { var f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = opt.lp; g.connect(f2); out = f2; }
    o.connect(g); out.connect(master);
    o.start(now); o.stop(now + d + 0.05);
  }

  // Filtered noise burst (whooshes, swipes, thumps).
  var noiseBuf = null;
  function noise(t, d, opt) {
    opt = opt || {};
    var c = ctx, now = c.currentTime + t;
    if (!noiseBuf) {
      noiseBuf = c.createBuffer(1, c.sampleRate * 0.6, c.sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noiseBuf;
    f.type = opt.filter || 'bandpass';
    f.Q.value = opt.q || 1.2;
    f.frequency.setValueAtTime(opt.from || 800, now);
    if (opt.to) f.frequency.exponentialRampToValueAtTime(opt.to, now + d);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(opt.gain || 0.15, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(now); src.stop(now + d + 0.05);
  }

  var SOUNDS = {
    tap: function () { tone(1100, 0, 0.05, { gain: 0.05, to: 900 }); },
    check: function () { tone(620, 0, 0.09, { gain: 0.14, to: 930, type: 'triangle' }); },
    uncheck: function () { tone(700, 0, 0.08, { gain: 0.1, to: 480, type: 'triangle' }); },
    correct: function () {
      tone(659, 0, 0.16, { type: 'triangle', gain: 0.22 });
      tone(988, 0.09, 0.3, { type: 'triangle', gain: 0.24 });
      tone(1976, 0.09, 0.25, { gain: 0.05 });
    },
    wrong: function () {
      tone(247, 0, 0.18, { type: 'sawtooth', gain: 0.1, lp: 900 });
      tone(185, 0.13, 0.32, { type: 'sawtooth', gain: 0.11, lp: 700, to: 160 });
    },
    streak: function () { [1319, 1568, 2093].forEach(function (f, i) { tone(f, 0.18 + i * 0.06, 0.18, { gain: 0.09, type: 'triangle' }); }); },
    flip: function () { noise(0, 0.16, { from: 700, to: 2600, gain: 0.12, q: 0.9 }); },
    swipe: function () { noise(0, 0.13, { from: 2400, to: 900, gain: 0.08, q: 0.8 }); },
    got: function () {
      tone(784, 0, 0.14, { type: 'triangle', gain: 0.2 });
      tone(1175, 0.08, 0.28, { type: 'triangle', gain: 0.22 });
      noise(0.02, 0.18, { from: 3000, to: 1200, gain: 0.05 });
    },
    learn: function () { tone(523, 0, 0.12, { type: 'triangle', gain: 0.15 }); tone(392, 0.1, 0.22, { type: 'triangle', gain: 0.14 }); },
    complete: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, i === 3 ? 0.6 : 0.2, { type: 'triangle', gain: 0.2 }); });
      tone(1568, 0.3, 0.6, { gain: 0.05 });
    },
    okay: function () { [392, 494, 587].forEach(function (f, i) { tone(f, i * 0.11, i === 2 ? 0.45 : 0.18, { type: 'triangle', gain: 0.18 }); }); },
    start: function () { tone(440, 0, 0.28, { type: 'triangle', gain: 0.16, to: 880 }); tone(880, 0.22, 0.25, { gain: 0.08 }); },
    ding: function () { tone(880, 0, 0.9, { gain: 0.16 }); tone(1320, 0, 0.7, { gain: 0.07 }); tone(1760, 0.01, 0.4, { gain: 0.03 }); },
    warn: function () { tone(880, 0, 0.14, { type: 'square', gain: 0.06, lp: 2500 }); tone(880, 0.22, 0.14, { type: 'square', gain: 0.06, lp: 2500 }); },
    timeup: function () { tone(523, 0, 1.4, { gain: 0.2 }); tone(784, 0, 1.2, { gain: 0.1 }); tone(1046, 0.02, 0.9, { gain: 0.05 }); },
    micOn: function () { tone(520, 0, 0.09, { gain: 0.14, to: 780, type: 'triangle' }); },
    micOff: function () { tone(780, 0, 0.09, { gain: 0.12, to: 520, type: 'triangle' }); },
    save: function () { tone(523, 0, 0.12, { type: 'triangle', gain: 0.18 }); tone(784, 0.1, 0.3, { type: 'triangle', gain: 0.2 }); },
    tick: function () { tone(1500, 0, 0.03, { gain: 0.04 }); }
  };

  function play(name) {
    if (!SOUNDS[name] || !on()) return;
    if (!ac()) return;
    try { SOUNDS[name](); } catch (e) {}
  }

  // Quiet tap for general buttons and nav links, unless the element plays its own sound.
  var OWN = '.q-option, #fcGot, #fcLearn, #fcPrev, #fcNext, #fcCard, #rpMic, #rpStart, #rpSave, #jpDone, #drStart, #sSoundBtn, #soundBtn, [data-plan], [data-cram], input, select, textarea, label';
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button, a.btn, #siteNav a, .sb-cta, .seg a, .tile, a.bt, .more-link, .pill-back');
    if (!el || el.closest(OWN) || el.matches(OWN)) return;
    play('tap');
  }, true);

  return { play: play, names: Object.keys(SOUNDS) };
})();
