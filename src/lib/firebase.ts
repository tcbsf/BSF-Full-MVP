import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function allConfigValuesPresent(config: typeof firebaseConfig): boolean {
    return Object.values(config).every(value => value && !value.startsWith('your_'));
}

// We check if the config is valid, which will be used to conditionally render UI.
export const isFirebaseConfigured = allConfigValuesPresent(firebaseConfig);

// Initialize Firebase only if the config is valid.
const app = isFirebaseConfigured && !getApps().length ? initializeApp(firebaseConfig) : (isFirebaseConfigured ? getApp() : null);
const auth = app ? getAuth(app) : ({} as any);

export { app, auth };
