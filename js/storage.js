/* Safe localStorage wrapper. Every read/write is wrapped in try/catch so the
   site still works in private mode, with storage disabled, or when full. */
window.Store = (function () {
  var PREFIX = 'pfl.';
  var memory = {}; // fallback when localStorage is unavailable

  function get(key, fallback) {
    var raw = null;
    try {
      raw = localStorage.getItem(PREFIX + key);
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
      localStorage.setItem(PREFIX + key, raw);
      return true;
    } catch (e) {
      memory[key] = raw;
      return false;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);
    } catch (e) {
      delete memory[key];
    }
  }

  return { get: get, set: set, remove: remove };
})();
