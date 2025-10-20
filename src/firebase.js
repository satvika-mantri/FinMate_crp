// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA5MZpSivujdTRhLAJqW7HoHlS4xspBNzs",
  authDomain: "finmate-4436.firebaseapp.com",
  projectId: "finmate-4436",
  storageBucket: "finmate-4436.firebasestorage.app",
  messagingSenderId: "868866933009",
  appId: "1:868866933009:web:e69ffe971d603f4b534cb0",
  measurementId: "G-ZL3CD1L76D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);