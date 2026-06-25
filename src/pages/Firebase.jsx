// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDR-NajjCYM5sYlplf6c8k6QlhU7yK5Qbk",
  authDomain: "auth-22-07-2006.firebaseapp.com",
  projectId: "auth-22-07-2006",
  storageBucket: "auth-22-07-2006.firebasestorage.app",
  messagingSenderId: "95353298037",
  appId: "1:95353298037:web:a813732ae35e76d3fbec3c",
  measurementId: "G-CFKW8NVKTK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;