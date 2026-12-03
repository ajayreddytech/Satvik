import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection,
  addDoc,
  query,
  orderBy,
  getDocs,
  writeBatch,
} from 'firebase/firestore';

// Config comes from Vite env vars (see .env.example). Set them locally in .env and in Vercel.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => {});

// Offline-capable Firestore: writes are queued locally and synced when online,
// so the app keeps working in standalone/PWA mode without a connection.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

export function signInWithGoogle() {
  return signInWithPopup(auth, provider);
}

export function signOutUser() {
  return fbSignOut(auth);
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

// ---- Results storage: users/{uid}/results/{id} ----

export async function saveResult(uid, result) {
  const ref = collection(db, 'users', uid, 'results');
  const docRef = await addDoc(ref, result);
  return docRef.id;
}

export async function loadResults(uid) {
  const ref = collection(db, 'users', uid, 'results');
  const snap = await getDocs(query(ref, orderBy('takenAt', 'asc')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Deletes every saved result for this user. Firestore batches hold at most 500 writes.
export async function deleteAllResults(uid) {
  const ref = collection(db, 'users', uid, 'results');
  const snap = await getDocs(ref);
  for (let i = 0; i < snap.docs.length; i += 450) {
    const batch = writeBatch(db);
    snap.docs.slice(i, i + 450).forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
}
