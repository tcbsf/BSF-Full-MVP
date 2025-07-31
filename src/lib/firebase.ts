
import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

// IMPORTANT: This configuration is hardcoded for the prototyping environment
// to bypass issues with environment variable loading in Next.js.
// These are public keys, and security is managed by Firebase Security Rules.
const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBbU8T5Kg8iqhb1PQoBGe79YtwwbcYlZOg",
  authDomain: "tax-mvp.firebaseapp.com",
  projectId: "tax-mvp",
  storageBucket: "tax-mvp.firebasestorage.app",
  messagingSenderId: "953163135950",
  appId: "1:953163135950:web:f6dadc5912aaea91d6099f",
};

// The configuration is always present now.
export const isFirebaseConfigured = true;

const app = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

const auth = getAuth(app);

export { app, auth };
