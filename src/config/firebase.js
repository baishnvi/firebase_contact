// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBofYD1QajVc3hZTfYGym24LZijRf6mrGQ",
  authDomain: "vite-project-2654d.firebaseapp.com",
  projectId: "vite-project-2654d",
  storageBucket: "vite-project-2654d.firebasestorage.app",
  messagingSenderId: "191813387209",
  appId: "1:191813387209:web:b6a84e3f758ee128ffde18"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);