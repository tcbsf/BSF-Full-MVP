
import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBbU8T5Kg8iqhb1PQoBGe79YtwwbcYlZOg",
  authDomain: "tax-mvp.firebaseapp.com",
  projectId: "tax-mvp",
  storageBucket: "tax-mvp.firebasestorage.app",
  messagingSenderId: "953163135950",
  appId: "1:953163135950:web:f6dadc5912aaea91d6099f",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
