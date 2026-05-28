
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const apiKey = import.meta.env.VITE_FIREBASE_APIKEY;
const isPlaceholderKey = 
  !apiKey || 
  apiKey.includes("your") || 
  apiKey.includes("placeholder") || 
  apiKey === "";

const firebaseConfig = {
  apiKey: apiKey,
  authDomain: "interviewiq-ba6ba.firebaseapp.com",
  projectId: "interviewiq-ba6ba",
  storageBucket: "interviewiq-ba6ba.firebasestorage.app",
  messagingSenderId: "862159592601",
  appId: "1:862159592601:web:7308d702cd708076ddec08"
};

let app;
let auth = null;
let provider = null;

if (!isPlaceholderKey) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    provider = new GoogleAuthProvider();
  } catch (error) {
    console.warn("Firebase initialization failed:", error);
  }
} else {
  console.log("Firebase API key is a placeholder or missing. Firebase will not be initialized.");
}

export { auth, provider };