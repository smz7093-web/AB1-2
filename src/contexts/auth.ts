import { createContext, useContext } from "react";

export interface AppUser {
  uid: string;
  name: string;
  email: string | null;
  isGuest: boolean;
}

export interface AuthValue {
  user: AppUser | null;
  // 새로고침 직후 로그인 여부를 확인하는 동안 true
  checking: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthValue | null>(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth는 AuthProvider 안에서만 쓸 수 있습니다.");
  return value;
}
