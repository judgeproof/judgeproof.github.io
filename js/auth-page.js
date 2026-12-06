/* Sign-up / log-in page (ES module).
   Step 1: Google or email + password.  Step 2: profile (name optional, school, grade, main event).
   ?mode=login opens on Log in. ?step=profile opens the profile step. ?next=#/route returns there after. */
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const nextHash = /^#\//.test(params.get('next') || '') ? params.get('next') : '#/';
const on = !!(window.GR_FIREBASE && window.GR_FIREBASE.apiKey);
const preview = params.has('preview'); // lets the layout be checked before Firebase is set up
let F = null, mode = params.get('mode') === 'login' ? 'in' : 'up';

function show(step) {
  ['stepAccount', 'stepProfile', 'stepOff'].forEach(id => { $(id).hidden = id !== step; });
  if (step === 'stepProfile') $('pSchool').focus();
}
function busy(btn, b) { btn.setAttribute('aria-busy', b ? 'true' : 'false'); }
function say(el, text, ok) { el.textContent = text || ''; el.classList.toggle('ok', !!ok); }
function goApp() { location.replace('app.html' + nextHash); }

/* ---------- Sign up / Log in tabs ---------- */
function setMode(m) {
  mode = m;
  const up = m === 'up';
  $('tabUp').setAttribute('aria-selected', up); $('tabIn').setAttribute('aria-selected', !up);
  document.querySelector('.tabs').classList.toggle('in', !up);
  $('authTitle').textContent = up ? 'Create your free account' : 'Welcome back';
  $('authSub').textContent = up ? 'Your progress saves to your account, so it works on any device.' : 'Log in to pick up where you left off.';
  $('googleLabel').textContent = up ? 'Sign up with Google' : 'Log in with Google';
  $('emailBtn').textContent = up ? 'Create account' : 'Log in';
  $('password').setAttribute('autocomplete', up ? 'new-password' : 'current-password');
  $('forgotBtn').hidden = up;
  document.title = (up ? 'Sign up' : 'Log in') + ' · JudgeProof';
  say($('accountMsg'), '');
}
$('tabUp').addEventListener('click', () => setMode('up'));
$('tabIn').addEventListener('click', () => setMode('in'));
setMode(mode);

/* ---------- Event dropdown, grouped ---------- */
(function () {
  const groups = window.GR_EVENT_GROUPS || [], sel = $('pEvent');
  let saved = null; try { saved = JSON.parse(localStorage.getItem('pfl.event')); } catch (e) {}
  groups.forEach((g, gi) => {
    const og = document.createElement('optgroup'); og.label = g;
    (window.GR_EVENT_LIST || []).filter(e => e[3] === gi).forEach(e => {
      const o = document.createElement('option'); o.value = e[0]; o.textContent = e[1] + ' · ' + e[2];
      if (e[0] === saved) o.selected = true;
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
})();

/* ---------- After any sign-in: profile done? then into the app ---------- */
async function afterSignIn(user) {
  let prof = null;
  try { const s = await F.getDoc(F.profileRef(user.uid)); prof = s.exists() ? s.data() : null; } catch (e) {}
  try { localStorage.setItem('gr.uid', user.uid); } catch (e) {}
  if (prof && prof.grade) { goApp(); return; }
  if (user.displayName && !$('pName').value) $('pName').value = user.displayName.split(' ')[0];
  show('stepProfile');
}

$('googleBtn').addEventListener('click', async () => {
  if (!F) return say($('accountMsg'), preview ? 'Preview only: Google sign-in turns on once Firebase is connected.' : '');
  busy($('googleBtn'), true); say($('accountMsg'), '');
  try { const r = await F.signInWithPopup(F.auth, new F.GoogleAuthProvider()); await afterSignIn(r.user); }
  catch (e) { say($('accountMsg'), F.niceError(e)); }
  busy($('googleBtn'), false);
});

$('emailForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const email = $('email').value.trim(), pw = $('password').value;
  $('email').setAttribute('aria-invalid', !/^\S+@\S+\.\S+$/.test(email));
  $('password').setAttribute('aria-invalid', pw.length < 6);
  if (!/^\S+@\S+\.\S+$/.test(email)) return say($('accountMsg'), 'Enter a valid email.');
  if (pw.length < 6) return say($('accountMsg'), mode === 'up' ? 'Use at least 6 characters for your password.' : 'Enter your password.');
  if (!F) { if (preview && mode === 'up') show('stepProfile'); else say($('accountMsg'), 'Preview only: accounts turn on once Firebase is connected.'); return; }
  busy($('emailBtn'), true); say($('accountMsg'), '');
  try {
    const r = mode === 'up' ? await F.createUserWithEmailAndPassword(F.auth, email, pw) : await F.signInWithEmailAndPassword(F.auth, email, pw);
    await afterSignIn(r.user);
  } catch (e) { say($('accountMsg'), F.niceError(e)); }
  busy($('emailBtn'), false);
});
['email', 'password'].forEach(id => $(id).addEventListener('input', () => { $(id).removeAttribute('aria-invalid'); say($('accountMsg'), ''); }));

$('forgotBtn').addEventListener('click', async () => {
  const email = $('email').value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) { $('email').focus(); return say($('accountMsg'), 'Type your email above first, then tap "Forgot password?" again.'); }
  if (!F) return say($('accountMsg'), 'Preview only.');
  try { await F.sendPasswordResetEmail(F.auth, email); say($('accountMsg'), 'Check your inbox for a reset link.', true); }
  catch (e) { say($('accountMsg'), F.niceError(e)); }
});

/* ---------- Profile ---------- */
$('profileForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const name = $('pName').value.trim(), school = $('pSchool').value.trim(), grade = $('pGrade').value, event = $('pEvent').value;
  [['pSchool', school], ['pGrade', grade], ['pEvent', event]].forEach(([id, v]) => $(id).setAttribute('aria-invalid', !v));
  const missing = [!school && 'your school or chapter', !grade && 'your grade', !event && 'your main event'].filter(Boolean);
  if (missing.length) return say($('profileMsg'), 'Add ' + missing.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.');
  try {
    localStorage.setItem('pfl.event', JSON.stringify(event));
    const s = JSON.parse(localStorage.getItem('pfl.settings') || '{}') || {};
    if (name) { s.name = name; localStorage.setItem('pfl.settings', JSON.stringify(s)); }
  } catch (e) {}
  if (!F) { if (preview) say($('profileMsg'), 'Preview only: this would save and open the app.', true); return; }
  const user = F.auth.currentUser;
  if (!user) { show('stepAccount'); return say($('accountMsg'), 'Please sign in again.'); }
  busy($('profileBtn'), true); say($('profileMsg'), '');
  try {
    await F.setDoc(F.profileRef(user.uid), {
      name, school, grade, event, email: user.email || '',
      provider: (user.providerData[0] && user.providerData[0].providerId) || 'password',
      createdAt: Date.now()
    }, { merge: true });
    goApp();
  } catch (e) { say($('profileMsg'), F.niceError(e)); busy($('profileBtn'), false); }
});
['pSchool', 'pGrade', 'pEvent'].forEach(id => $(id).addEventListener('input', () => { $(id).removeAttribute('aria-invalid'); say($('profileMsg'), ''); }));

/* ---------- Start ---------- */
if (on) {
  F = await import('./gr-firebase.js');
  const user = await F.currentUser();
  if (user) await afterSignIn(user);
  else show('stepAccount');
} else if (preview) {
  show(params.get('step') === 'profile' ? 'stepProfile' : 'stepAccount');
} else {
  show('stepOff');
}
