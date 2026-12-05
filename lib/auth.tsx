"use client";
/**
 * MOCK AUTH — frontend-only Round 1 static mockup.
 *
 * There is no real authentication. A static "Demo User" is always signed in so
 * judges land straight in the product. login/signup/logout are no-ops that
 * resolve successfully (so the /login and /signup screens still demo cleanly).
 */
import { createContext, useContext, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  profile_complete: boolean;
  display_name?: string;
  credits_remaining?: number;
  credits_reset_date?: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const DEMO_USER: User = {
  id: "demo-user",
  email: "demo@gigpilot.app",
  profile_complete: true,
  display_name: "Demo User",
  credits_remaining: 23,
  credits_reset_date: new Date(Date.now() + 20 * 86_400_000).toISOString(),
};

const AuthContext = createContext<AuthContextValue>({
  user: DEMO_USER,
  loading: false,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const value: AuthContextValue = {
    user: DEMO_USER,
    loading: false,
    login: async () => {},
    signup: async () => {},
    logout: async () => {},
    refreshUser: async () => {},
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
