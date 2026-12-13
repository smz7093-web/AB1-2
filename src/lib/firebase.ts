import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
// lite 버전은 요청을 보낼 때마다 서버와 직접 통신한다. 오프라인 캐시가 없어서
// 네트워크가 끊기면 바로 오류가 나고, 화면이 에러 상태를 정확히 보여줄 수 있다.
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore/lite";

const useEmulator = import.meta.env.MODE === "emulator";

const config = useEmulator
  ? { apiKey: "demo", projectId: "demo-repair-log" }
  : {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

// 환경변수가 빠졌으면 main.tsx가 앱 대신 안내 화면을 보여준다.
export const isFirebaseConfigured = Object.values(config).every(Boolean);

const app = initializeApp(isFirebaseConfigured ? config : { apiKey: "missing", projectId: "missing" });
export const auth = getAuth(app);
export const db = getFirestore(app);

if (useEmulator) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}
