// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDWEXX3ivU-vo1-Uafa5OYsoZjBPRdNFWQ",
  authDomain: "studyflow-d189d.firebaseapp.com",
  projectId: "studyflow-d189d",
  storageBucket: "studyflow-d189d.firebasestorage.app",
  messagingSenderId: "95966949260",
  appId: "1:95966949260:web:844e75b1b93ae80dc470a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);