import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../../contexts/auth";
import { Loading } from "../status/Loading";

// 보호 라우트. 로그인하지 않았으면 로그인 화면으로 보내고, 로그인한 뒤 돌아올 주소를 함께 넘긴다.
export function RequireAuth() {
  const { user, checking } = useAuth();
  const { pathname } = useLocation();
  // 로그인한 채로 이 화면을 본 적이 있으면, user가 사라진 것은 로그아웃했다는 뜻이다.
  const [wasSignedIn, setWasSignedIn] = useState(false);
  if (user && !wasSignedIn) setWasSignedIn(true);

  if (checking) return <Loading message="로그인 상태를 확인하고 있습니다…" />;
  if (!user && wasSignedIn) return <Navigate to="/" replace />;
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  return <Outlet />;
}
