
"use client";

import { auth } from "@/lib/firebase";
import type { User } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
}>({
  user: null,
  loading: true,
  // Since config is hardcoded, this is always true.
  isFirebaseConfigured: true,
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    }, (error) => {
      console.error("Firebase Auth Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = { user, loading, isFirebaseConfigured: true };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
