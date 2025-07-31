import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// This function now robustly checks that all values are non-empty strings.
function allConfigValuesPresent(config: FirebaseOptions): boolean {
    return Object.values(config).every(value => typeof value === 'string' && value.length > 0);
}

export const isFirebaseConfigured = allConfigValuesPresent(firebaseConfig);

const app = isFirebaseConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;

// Initialize auth only if the app was successfully configured.
const auth = app ? getAuth(app) : ({} as any);

export { app, auth };
