// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDlsU27NbA3LIJglcjo21Xitcp1It46jL0",
  authDomain: "online-internship-prototype.firebaseapp.com",
  projectId: "online-internship-prototype",
  storageBucket: "online-internship-prototype.firebasestorage.app",
  messagingSenderId: "811549819251",
  appId: "1:811549819251:web:e95fd6007647a720280506",
};

// Initialize app
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;


