// Verbinding met Firebase. De config hieronder is openbaar en geen wachtwoord:
// de toegang wordt geregeld door firestore.rules.
import {
  initializeApp, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged,
  signInWithEmailAndPassword, signOut, initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, onSnapshot, setDoc
} from './firebase.js';

const app = initializeApp({
  apiKey: 'AIzaSyCsEhofdyKy_mJOIuYSy4gm1pHi1BZmBRY',
  authDomain: 'ski-fit.firebaseapp.com',
  projectId: 'ski-fit',
  storageBucket: 'ski-fit.firebasestorage.app',
  messagingSenderId: '224342805908',
  appId: '1:224342805908:web:442dd04c0163b5bb42d381'
});
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });

let stoppers = [];

// bij: { gebruiker(user|null), dagen(object, vanServer), gedeeld(object, vanServer), fout(code) }
export function start(bij) {
  onAuthStateChanged(auth, (user) => {
    stoppers.forEach((s) => s());
    stoppers = [];
    bij.gebruiker(user);
    if (!user) return;
    const fout = (e) => bij.fout(e.code || 'onbekend');
    stoppers = [
      onSnapshot(collection(db, 'dagen'), { includeMetadataChanges: true }, (snap) => {
        const uit = {};
        snap.forEach((d) => { uit[d.id] = d.data(); });
        bij.dagen(uit, !snap.metadata.fromCache);
      }, fout),
      onSnapshot(doc(db, 'instellingen', 'gedeeld'), { includeMetadataChanges: true }, (snap) => {
        bij.gedeeld(snap.data() || {}, !snap.metadata.fromCache);
      }, fout)
    ];
  });
}

export const login = (email, wachtwoord) => signInWithEmailAndPassword(auth, email, wachtwoord);
export const loguit = () => signOut(auth);
// Zonder internet blijven deze wijzigingen bewaard en gaan ze later alsnog mee.
export const bewaarDag = (dag, gegevens) => setDoc(doc(db, 'dagen', dag), gegevens, { merge: true });
export const bewaarGedeeld = (gegevens) => setDoc(doc(db, 'instellingen', 'gedeeld'), gegevens, { merge: true });
