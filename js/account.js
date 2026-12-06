/* App side of accounts (ES module, app.html only).
   1. Sends signed-out visitors to the sign-up page.
   2. Syncs progress (every "pfl.*" localStorage key) with the user's Firestore doc,
      so it follows them to any device.
   3. Exposes window.GRAccount for the Settings page (email, sign out, delete). */
let F = null; // Firebase helpers, only loaded when accounts are switched on

const OWNER = 'gr.owner', SYNCED = 'gr.syncedAt', UID = 'gr.uid';
const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  del: k => { try { localStorage.removeItem(k); } catch (e) {} }
};
function localData() {
  const out = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('pfl.') === 0) out[k] = localStorage.getItem(k); } } catch (e) {}
  return out;
}
function clearLocal() { Object.keys(localData()).forEach(ls.del); ls.del(SYNCED); }
function toAuth() { location.replace('auth.html?next=' + encodeURIComponent(location.hash || '#/')); }

if (window.GR_FIREBASE && window.GR_FIREBASE.apiKey) {
  F = await import('./gr-firebase.js');
  const user = await F.currentUser();
  if (!user) { ls.del(UID); toAuth(); }
  else {
    ls.set(UID, user.uid);
    let profile = null;
    try { const snap = await F.getDoc(F.profileRef(user.uid)); profile = snap.exists() ? snap.data() : null; } catch (e) {}
    if (!profile || !profile.grade) location.replace('auth.html?step=profile');
    else await start(user, profile);
  }
}

async function start(user, profile) {
  // Progress on this device belongs to someone else (shared computer): start clean.
  const owner = ls.get(OWNER);
  if (owner && owner !== user.uid) clearLocal();

  let pushing = null, timer = null;
  async function push() {
    const at = Date.now();
    try { await F.setDoc(F.progressRef(user.uid), { data: localData(), updatedAt: at }); ls.set(SYNCED, String(at)); ls.set(OWNER, user.uid); }
    catch (e) { /* offline: the next change or visit retries */ }
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(() => { pushing = push(); }, 2500); }
  window.GRSync = { schedule, now: () => { clearTimeout(timer); return push(); } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); push(); } });

  // Pull: if the cloud copy is newer than what this device last synced, take it.
  try {
    const snap = await F.getDoc(F.progressRef(user.uid));
    const cloud = snap.exists() ? snap.data() : null;
    const synced = +(ls.get(SYNCED) || 0), mine = ls.get(OWNER) === user.uid;
    if (cloud && cloud.data && (!mine || cloud.updatedAt > synced)) {
      const before = JSON.stringify(localData());
      Object.keys(cloud.data).forEach(k => ls.set(k, cloud.data[k]));
      ls.set(OWNER, user.uid); ls.set(SYNCED, String(cloud.updatedAt || Date.now()));
      if (!mine) await push(); // first time on this device: merge local + cloud
      if (JSON.stringify(localData()) !== before && !sessionStorage.getItem('gr.reloaded')) {
        sessionStorage.setItem('gr.reloaded', '1'); location.reload(); return;
      }
    } else {
      await push();
    }
  } catch (e) {}
  sessionStorage.removeItem('gr.reloaded');

  window.GRAccount = {
    email: user.email, name: profile.name || '', profile,
    async signOut() {
      await window.GRSync.now();
      await F.signOut(F.auth);
      clearLocal(); ls.del(OWNER); ls.del(UID);
      location.href = 'index.html';
    },
    async deleteAccount() {
      await F.deleteDoc(F.progressRef(user.uid));
      await F.deleteDoc(F.profileRef(user.uid));
      await F.deleteUser(user);
      clearLocal(); ls.del(OWNER); ls.del(UID);
      location.href = 'index.html';
    },
    async send(p) {
      await F.addDoc(F.collection(F.db, p.kind === 'mistake' ? 'reports' : 'feedback'),
        Object.assign({}, p, { uid: user.uid, email: user.email || '', createdAt: Date.now() }));
    },
    async updateProfile(fields) {
      await F.setDoc(F.profileRef(user.uid), fields, { merge: true });
      Object.assign(profile, fields);
    },
    niceError: F.niceError
  };
  document.dispatchEvent(new CustomEvent('gr:account'));
}
