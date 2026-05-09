import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAnalytics }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {

  apiKey: "AIzaSyCUZDxK5t-PBa6BHf-M9cMCivZXROm51ss",

  authDomain: "ali-874df.firebaseapp.com",

  projectId: "ali-874df",

  storageBucket: "ali-874df.firebasestorage.app",

  messagingSenderId: "258475826996",

  appId: "1:258475826996:web:ac4a6f3ee1e39809658f61",

  measurementId: "G-31KLMR6X52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

// Firestore
const db = getFirestore(app);

// Auth
const auth = getAuth(app);

// Export
export {

  db,
  auth,

  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,

  signInWithEmailAndPassword,
  signOut

};
