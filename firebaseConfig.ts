import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBF8M-NNIIqmB7sGKk8ZTYxreOAADZFasw",
  authDomain: "tailorconnect-57668.firebaseapp.com",
  projectId: "tailorconnect-57668",
  storageBucket: "tailorconnect-57668.firebasestorage.app",
  messagingSenderId: "621987573466",
  appId: "1:621987573466:web:05a76c10a5439fa3f37fe3",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
