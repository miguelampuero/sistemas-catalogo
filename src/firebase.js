// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const SISTEMAS_COLLECTION = 'sistemas';
export const SUSCRIPCIONES_COLLECTION = 'suscripciones';
export const PAGOS_COLLECTION = 'pagos';
export const LEADS_COLLECTION = 'leads';

export const sistemasRef = () => collection(db, SISTEMAS_COLLECTION);
export const suscripcionesRef = () => collection(db, SUSCRIPCIONES_COLLECTION);
export const pagosRef = () => collection(db, PAGOS_COLLECTION);
export const leadsRef = () => collection(db, LEADS_COLLECTION);

export const sistemaDocRef = (id) => doc(db, SISTEMAS_COLLECTION, id);
export const suscripcionDocRef = (id) => doc(db, SUSCRIPCIONES_COLLECTION, id);
export const pagoDocRef = (id) => doc(db, PAGOS_COLLECTION, id);
export const leadDocRef = (id) => doc(db, LEADS_COLLECTION, id);

export default app;