import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBWYMWGuPgbPK9awp8SDbOOGUhQ4WL_esM",
  authDomain: "web-2025-6935c.firebaseapp.com",
  projectId: "web-2025-6935c",
  storageBucket: "web-2025-6935c.firebasestorage.app",
  messagingSenderId: "943805669841",
  appId: "1:943805669841:web:d4f4a809a33b5b7ac0c0f0",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
