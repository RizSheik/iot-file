import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDFaPG9Xi4Vk0Kf0lktDKVt4LLqOneJvmo",
  authDomain: "docyard-a911d.firebaseapp.com",
  projectId: "docyard-a911d",
  storageBucket: "docyard-a911d.firebasestorage.app",
  messagingSenderId: "595771688589",
  appId: "1:595771688589:web:d63cc130648ac6601984c4",
  measurementId: "G-9JB9CDKM6P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (only on client side)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };
