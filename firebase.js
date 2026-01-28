// Firebase Modular SDK v11+ Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-database.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-storage.js";

// REPLACE WITH YOUR FIREBASE CONFIGURATION
// You can get this from the Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyBxM_dvJaeBRYkcMXIMf_T4HJ7eZ5AaXEY",
  authDomain: "vitspect-5fbbe.firebaseapp.com",
  databaseURL: "https://vitspect-5fbbe-default-rtdb.firebaseio.com",
  projectId: "vitspect-5fbbe",
  storageBucket: "vitspect-5fbbe.firebasestorage.app",
  messagingSenderId: "869580217394",
  appId: "1:869580217394:web:b96cf677c2d4c0df89f02b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const auth = getAuth(app);
const db = getDatabase(app);
// const storage = getStorage(app); // Storage disabled to avoid billing requirement

export { auth, db };
