/* Shared Firebase setup for JudgeProof accounts (ES module). */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail,
  signOut, deleteUser, updateProfile
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, addDoc, collection } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const cfg = window.GR_FIREBASE;
export const ready = !!(cfg && cfg.apiKey);
export const auth = ready ? getAuth(initializeApp(cfg)) : null;
export const db = ready ? getFirestore() : null;

export function currentUser() {
  return new Promise(resolve => { const off = onAuthStateChanged(auth, u => { off(); resolve(u); }); });
}
export const profileRef = uid => doc(db, 'users', uid);
export const progressRef = uid => doc(db, 'users', uid, 'private', 'progress');

/* Friendly messages for the errors people actually hit. */
export function niceError(e) {
  const c = (e && e.code) || '';
  return ({
    'auth/invalid-email': 'That email doesn\'t look right.',
    'auth/missing-password': 'Enter a password.',
    'auth/weak-password': 'Use at least 6 characters for your password.',
    'auth/email-already-in-use': 'There\'s already an account with that email. Try logging in.',
    'auth/invalid-credential': 'Wrong email or password.',
    'auth/wrong-password': 'Wrong email or password.',
    'auth/user-not-found': 'No account with that email. Try signing up.',
    'auth/too-many-requests': 'Too many tries. Wait a minute and try again.',
    'auth/popup-closed-by-user': 'The Google window was closed before finishing.',
    'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.',
    'auth/requires-recent-login': 'For safety, log out and back in, then try again.',
    'auth/unauthorized-domain': 'Google sign-in isn\'t enabled for this web address yet.'
  })[c] || 'Something went wrong. Try again.';
}

export {
  onAuthStateChanged, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, sendPasswordResetEmail, signOut, deleteUser, updateProfile,
  doc, getDoc, setDoc, deleteDoc, addDoc, collection
};
