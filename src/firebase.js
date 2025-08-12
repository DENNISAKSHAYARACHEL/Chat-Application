// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//to use auth product
import { getAuth } from "firebase/auth";
//to use firestore
import { getFirestore } from "firebase/firestore";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCd0YNkN2AcR4A1uR105nS0_mthCbsLOYw",
  authDomain: "practice-33aba.firebaseapp.com",
  projectId: "practice-33aba",
  storageBucket: "practice-33aba.firebasestorage.app",
  messagingSenderId: "423477160751",
  appId: "1:423477160751:web:7390f17b88c464b8c10fda",
  measurementId: "G-W7C70ZLLDX"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
//Initialize and export auth
export const auth = getAuth(app);
//Initialize and export firestore db 
export const db = getFirestore(app)
