import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDX82cfGKmmlzugwaOV65RgUWLThykU-64",
  authDomain: "archai-79491.firebaseapp.com",
  projectId: "archai-79491",
  storageBucket: "archai-79491.firebasestorage.app",
  messagingSenderId: "327502680820",
  appId: "1:327502680820:web:3693163b1f25329b5344a1",
  measurementId: "G-1YMT45CQGL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// Firestore Database
export const db = getFirestore(app);

export default app;