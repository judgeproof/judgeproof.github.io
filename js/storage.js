/* Safe localStorage wrapper. Every read/write is wrapped in try/catch so the
   site still works in private mode, with storage disabled, or when full. */
window.Store = (function () {
  var PREFIX = 'pfl.';
  /* Each event keeps its own progress. PFL keeps the original keys so old progress stays. */
  var SHARED = { settings: 1, themeV2: 1, sidebarCollapsed: 1, event: 1 };
  var EV = window.EVENT && window.EVENT.id !== 'pfl' ? window.EVENT.id + '.' : '';
  function full(key) { return PREFIX + (SHARED[key] ? '' : EV) + key; }
  var memory = {}; // fallback when localStorage is unavailable

  function get(key, fallback) {
    var raw = null;
    try {
      raw = localStorage.getItem(full(key));
    } catch (e) {
      raw = Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    }
    if (raw === null || raw === undefined) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    var raw;
    try {
      raw = JSON.stringify(value);
    } catch (e) {
      return false;
    }
    try {
      localStorage.setItem(full(key), raw);
      if (window.GRSync) window.GRSync.schedule(); // account sync (js/account.js)
      return true;
    } catch (e) {
      memory[key] = raw;
      return false;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(full(key));
      if (window.GRSync) window.GRSync.schedule();
    } catch (e) {
      delete memory[key];
    }
  }

  return { get: get, set: set, remove: remove };
})();
