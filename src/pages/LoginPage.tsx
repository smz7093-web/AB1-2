import { Navigate, useLocation } from "react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { Loading } from "../components/status/Loading";
import { PageTitle } from "../components/ui/PageTitle";
import { useAuth } from "../contexts/auth";

export function LoginPage() {
  const { user, checking } = useAuth();
  const location = useLocation();
  // 보호 라우트에서 왔으면 로그인한 뒤 그 화면으로 돌아간다.
  const from = (location.state as { from?: string } | null)?.from ?? "/logs";

  if (checking) return <Loading message="로그인 상태를 확인하고 있습니다…" />;
  if (user) return <Navigate to={from} replace />;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <PageTitle title="로그인" />
      <LoginForm />
    </div>
  );
}
