
"use client";

import { auth, isFirebaseConfigured } from "@/lib/firebase";
import type { User } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
}>({
  user: null,
  loading: true,
  isFirebaseConfigured: false,
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Use the isFirebaseConfigured flag from our lib
  const configured = isFirebaseConfigured;

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    }, (error) => {
      // This error callback can catch initialization errors
      console.error("Firebase Auth Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [configured]);

  const value = { user, loading, isFirebaseConfigured: configured };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
