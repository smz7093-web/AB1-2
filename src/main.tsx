import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App";
import { ErrorState } from "./components/status/ErrorState";
import { AuthProvider } from "./contexts/AuthProvider";
import { ToastProvider } from "./contexts/ToastProvider";
import "./index.css";
import { isFirebaseConfigured } from "./lib/firebase";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      {isFirebaseConfigured ? (
        <AuthProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </AuthProvider>
      ) : (
        <div className="mx-auto max-w-xl p-6">
          <ErrorState message="Firebase 환경변수가 없습니다. .env.example을 참고해 .env를 만들고 서버를 다시 시작하세요." />
        </div>
      )}
    </BrowserRouter>
  </StrictMode>,
);
