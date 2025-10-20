// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYMGhevXnibj3Fobmh7N_H0QK8Xr5Wd4Q",
  authDomain: "finmate-7aadc.firebaseapp.com",
  projectId: "finmate-7aadc",
  storageBucket: "finmate-7aadc.firebasestorage.app",
  messagingSenderId: "159787162771",
  appId: "1:159787162771:web:18f5c10f5b76cf0e25c166",
  measurementId: "G-FNYT12JZJ9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);