import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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

  // 가입하는 동안 true. 이름까지 저장된 뒤에 로그인한 것으로 보여주려고 구독 알림을 건너뛴다.
  const signingUp = useRef(false);

  // 처음 한 번만 구독하고, 사라질 때 구독을 끊는다.
  useEffect(
    () =>
      onAuthStateChanged(auth, (next) => {
        if (signingUp.current) return;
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
        signingUp.current = true;
        try {
          // 계정만 만들어지고 이름 저장에 실패했다면, 다시 누를 때 그 계정에서 이어서 한다.
          const current = auth.currentUser;
          const resuming = current?.email?.toLowerCase() === email.toLowerCase() && !current.displayName;
          const { user: created } = resuming
            ? await signInWithEmailAndPassword(auth, email, password)
            : await createUserWithEmailAndPassword(auth, email, password);
          await updateProfile(created, { displayName: name });
          // firestore.rules가 작성자 이름을 토큰과 비교하므로, 이름이 담긴 토큰을 새로 받는다.
          await created.getIdToken(true);
          setUser(toAppUser(created));
        } finally {
          signingUp.current = false;
        }
      },
      signIn: async (email, password) => {
        const { user: signedIn } = await signInWithEmailAndPassword(auth, email, password);
        // 가입하다 만 계정이면 이미 로그인된 상태라 onAuthStateChanged가 오지 않는다.
        setUser(toAppUser(signedIn));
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
