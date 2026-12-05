/* Topic colors, line-art illustrations, a small icon set, and user settings. */
window.Art = (function () {
  var COLORS = {
    income: '#E2B45E',
    budgeting: '#E0958C',
    saving: '#7FC294',
    investing: '#7DB3CB',
    credit: '#C29BDB',
    insurance: '#E8996A',
    taxes: '#C4B77A'
  };
  // Deeper tones for the white theme so labels stay readable.
  var LIGHT = { income: '#B07D00', budgeting: '#5F6B71', saving: '#00873F', investing: '#1172C4', credit: '#C41E36', insurance: '#4E8A13', taxes: '#1C2A47' };
  // Other events map their topic keys onto these palette/motif keys.
  function base(t) { return COLORS[t] ? t : ((window.EVENT && EVENT.look && EVENT.look[t]) || t); }
  function color(topic) {
    topic = base(topic);
    var light = document.documentElement.getAttribute('data-theme') !== 'dark';
    return (light ? LIGHT[topic] : COLORS[topic]) || (light ? '#0A6FD6' : '#E2B45E');
  }

  function grid(c) {
    var g = '';
    for (var x = 20; x <= 220; x += 25) g += '<line x1="' + x + '" y1="8" x2="' + x + '" y2="122" stroke="' + c + '" stroke-opacity=".14"/>';
    for (var y = 12; y <= 122; y += 22) g += '<line x1="12" y1="' + y + '" x2="228" y2="' + y + '" stroke="' + c + '" stroke-opacity=".14"/>';
    return g + '<line x1="30" y1="8" x2="30" y2="118" stroke="' + c + '" stroke-opacity=".45"/><line x1="18" y1="112" x2="226" y2="112" stroke="' + c + '" stroke-opacity=".45"/>';
  }

  var MOTIFS = {
    // Rising bars with a trend line
    income: function (c) {
      var bars = [[50, 82], [82, 66], [114, 54], [146, 38], [178, 24]];
      return bars.map(function (b) { return '<rect x="' + b[0] + '" y="' + b[1] + '" width="20" height="' + (112 - b[1]) + '" rx="4" fill="' + c + '" fill-opacity=".22" stroke="' + c + '" stroke-width="1.6"/>'; }).join('') +
        '<path d="M48 76 L92 58 L124 48 L156 32 L196 16" stroke="' + c + '" stroke-width="2.6" fill="none"/><circle cx="196" cy="16" r="5" fill="' + c + '"/>';
    },
    // Pie / donut split like 50/30/20
    budgeting: function (c) {
      return '<circle cx="120" cy="62" r="42" fill="none" stroke="' + c + '" stroke-opacity=".25" stroke-width="16"/>' +
        '<circle cx="120" cy="62" r="42" fill="none" stroke="' + c + '" stroke-width="16" stroke-dasharray="132 132" transform="rotate(-90 120 62)"/>' +
        '<circle cx="120" cy="62" r="42" fill="none" stroke="#f6bd27" stroke-width="16" stroke-dasharray="53 211" stroke-dashoffset="-132" transform="rotate(-90 120 62)"/>' +
        '<line x1="120" y1="62" x2="120" y2="20" stroke="' + c + '" stroke-dasharray="3 4"/>';
    },
    // Compound growth curve
    saving: function (c) {
      return '<path d="M32 108 C 90 104, 130 92, 160 70 S 205 22, 218 12" stroke="' + c + '" stroke-width="2.8" fill="none"/>' +
        '<path d="M32 108 L218 72" stroke="' + c + '" stroke-width="1.6" stroke-dasharray="5 5" fill="none" opacity=".6"/>' +
        '<circle cx="160" cy="70" r="5.5" fill="' + c + '"/><line x1="160" y1="70" x2="160" y2="112" stroke="' + c + '" stroke-dasharray="3 4"/><line x1="30" y1="70" x2="160" y2="70" stroke="' + c + '" stroke-dasharray="3 4"/>';
    },
    // Scatter with a trend line
    investing: function (c) {
      var pts = [[52, 96], [72, 100], [96, 82], [122, 86], [146, 64], [166, 70], [192, 44], [212, 30]];
      return '<path d="M40 104 L220 34" stroke="' + c + '" stroke-width="2.4" fill="none"/>' +
        pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="' + c + '"/>'; }).join('');
    },
    // Credit card + utilization gauge
    credit: function (c) {
      return '<rect x="52" y="24" width="96" height="62" rx="9" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="2"/>' +
        '<rect x="52" y="38" width="96" height="11" fill="' + c + '" fill-opacity=".5"/><rect x="64" y="62" width="34" height="7" rx="3" fill="' + c + '"/>' +
        '<path d="M160 96 A 32 32 0 0 1 224 96" stroke="' + c + '" stroke-opacity=".3" stroke-width="9" fill="none"/>' +
        '<path d="M160 96 A 32 32 0 0 1 176 68" stroke="' + c + '" stroke-width="9" fill="none"/><line x1="192" y1="96" x2="178" y2="74" stroke="' + c + '" stroke-width="2.4"/><circle cx="192" cy="96" r="4" fill="' + c + '"/>';
    },
    // Shield with check
    insurance: function (c) {
      return '<path d="M120 14 L160 28 V60 C160 86 140 102 120 110 C100 102 80 86 80 60 V28 Z" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="2.4"/>' +
        '<path d="M103 62 L116 75 L139 48" stroke="' + c + '" stroke-width="3.2" fill="none"/>' +
        '<circle cx="190" cy="40" r="15" fill="none" stroke="' + c + '" stroke-opacity=".6" stroke-width="1.6"/><path d="M182 40 h16 M190 32 v16" stroke="' + c + '" stroke-opacity=".6" stroke-width="1.6"/>';
    },
    // Stepped brackets
    taxes: function (c) {
      return '<path d="M32 104 H78 V84 H124 V62 H170 V38 H220" stroke="' + c + '" stroke-width="2.6" fill="none"/>' +
        '<path d="M32 104 H78 V84 H124 V62 H170 V38 H220 V112 H32 Z" fill="' + c + '" fill-opacity=".12"/>' +
        [[55, '10'], [101, '12'], [147, '22'], [195, '24']].map(function (t, i) { return '<text x="' + t[0] + '" y="' + (98 - i * 22) + '" font-size="11" font-weight="700" fill="' + c + '" text-anchor="middle" font-family="Nunito Sans, sans-serif">' + t[1] + '%</text>'; }).join('');
    }
  };

  function topicArt(topic, opts) {
    var c = color(topic);
    var motif = MOTIFS[base(topic)] || MOTIFS.income;
    return '<svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="stroke-linecap:round;stroke-linejoin:round">' + (opts && opts.noGrid ? '' : grid(c)) + motif(c) + '</svg>';
  }

  var ICONS = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    flag: '<path d="M5 21V4M5 4.5h11l-2 4 2 4H5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M8 16L16.5 7.5M9.5 7.5h7v7"/>',
    shuffle: '<path d="M16 4h4v4M20 4l-7.5 7.5M4 20l5.5-5.5M16 20h4v-4M20 20l-5-5M4 4l5 5"/>',
    chart: '<path d="M4 20V4M4 20h16M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9"/>',
    doc: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h6"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6M12 16.8v.1"/>',
    print: '<path d="M7 9V3.5h10V9M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2"/><rect x="7" y="14" width="10" height="6.5" rx="1"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    cards: '<rect x="3.5" y="6.5" width="13" height="13" rx="2"/><path d="M7.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 20.5 5v10a1.5 1.5 0 0 1-1.5 1.5h-2.5"/>',
    list: '<path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17M11 6.5h9.5M11 12.5h9.5M11 18.5h9.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    trophy: '<path d="M8 4.5h8v4a4 4 0 0 1-8 0zM8 6.5H5a3 3 0 0 0 3 3.5M16 6.5h3a3 3 0 0 1-3 3.5M12 12.5V16M8.5 20h7M10 16h4l.5 4h-5z"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4"/>',
    spark: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/>'
  };
  function icon(name, cls) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + (ICONS[name] || '') + '</svg>';
  }

  return { color: color, topicArt: topicArt, icon: icon };
})();

/* User settings with defaults. */
window.Settings = (function () {
  var DEFAULTS = { name: '', prepMin: 10, presentMin: 10, warnMin: 2, speechLang: 'en-US', reduceMotion: false, autoAdvance: true, eventDate: '', judgeVoice: true, voiceName: '', sound: true, soundVol: 0.6 };
  function get() {
    var s = Store.get('settings', {}) || {};
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = (s[k] === undefined || s[k] === null) ? DEFAULTS[k] : s[k]; });
    // Team events run 30 min prep / 15 min presentation unless the student changed the defaults.
    var E = window.EVENT;
    if (E && E.prepMin && out.prepMin === DEFAULTS.prepMin) out.prepMin = E.prepMin;
    if (E && E.presentMin && out.presentMin === DEFAULTS.presentMin) out.presentMin = E.presentMin;
    return out;
  }
  function set(patch) {
    var s = get();
    Object.keys(patch).forEach(function (k) { s[k] = patch[k]; });
    Store.set('settings', s);
    return s;
  }
  return { get: get, set: set, DEFAULTS: DEFAULTS };
})();
