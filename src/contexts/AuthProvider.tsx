import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { auth } from "../lib/firebase";
import { AuthContext, type AppUser, type AuthValue } from "./auth";

function toAppUser(user: User): AppUser {
  return {
    uid: user.uid,
    name: user.isAnonymous ? "체험 사용자" : user.displayName || "이름 없음",
    email: user.email,
    isGuest: user.isAnonymous,
  };
}

// 로그인 사용자 (전역 상태). 헤더, 보호 라우트, 상세 화면이 함께 쓴다.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [checking, setChecking] = useState(true);

  // 처음 한 번만 구독하고, 사라질 때 구독을 끊는다.
  useEffect(
    () =>
      onAuthStateChanged(auth, (next) => {
        setUser(next && toAppUser(next));
        setChecking(false);
      }),
    [],
  );

  const value = useMemo<AuthValue>(
    () => ({
      user,
      checking,
      signUp: async (name, email, password) => {
        const created = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(created.user, { displayName: name });
        // 이름 변경은 onAuthStateChanged로 오지 않아서 직접 반영한다.
        setUser(toAppUser(created.user));
      },
      signIn: async (email, password) => {
        await signInWithEmailAndPassword(auth, email, password);
      },
      signInAsGuest: async () => {
        await signInAnonymously(auth);
      },
      signOut: () => firebaseSignOut(auth),
    }),
    [user, checking],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
