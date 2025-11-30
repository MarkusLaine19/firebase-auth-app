// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBX8liLnEL8PKYZomNuk87aAtD1ZJj708o",
  authDomain: "fir-auth-app-26bb2.firebaseapp.com",
  projectId: "fir-auth-app-26bb2",
  storageBucket: "fir-auth-app-26bb2.firebasestorage.app",
  messagingSenderId: "231588396032",
  appId: "1:231588396032:web:83180383636397611e6ce5",
  measurementId: "G-RZWCZVQ31E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {
  auth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
};