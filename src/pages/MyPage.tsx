import { useNavigate } from "react-router";
import { LogList } from "../components/logs/LogList";
import { AsyncView } from "../components/status/AsyncView";
import { EmptyState } from "../components/status/EmptyState";
import { Button, ButtonLink } from "../components/ui/Button";
import { Notice } from "../components/ui/Notice";
import { PageTitle } from "../components/ui/PageTitle";
import { useAuth } from "../contexts/auth";
import { useToast } from "../contexts/toast";
import { useLogs } from "../hooks/useLogs";
import { errorMessage } from "../lib/errors";

export function MyPage() {
  const { user, signOut } = useAuth();
  const { state, reload } = useLogs(user?.uid);
  const navigate = useNavigate();
  const showToast = useToast();

  async function handleSignOut() {
    try {
      // 홈으로 먼저 나간다. 여기서 바로 로그아웃하면 보호 라우트가 로그인 화면으로 보낸다.
      await navigate("/");
      await signOut();
      showToast("로그아웃했습니다.");
    } catch (error) {
      showToast(errorMessage(error));
    }
  }

  return (
    <>
      <PageTitle title="내 일지" action={<Button onClick={handleSignOut}>로그아웃</Button>} />
      <p className="text-ink-2">
        {user?.name}
        {user?.email && ` · ${user.email}`}
      </p>
      {user?.isGuest && (
        <Notice tone="warn">체험 중입니다. 로그아웃하면 지금 쓴 일지를 더는 고치거나 지울 수 없습니다.</Notice>
      )}
      <AsyncView
        state={state}
        onRetry={reload}
        isEmpty={(logs) => logs.length === 0}
        empty={
          <EmptyState
            title="아직 쓴 일지가 없습니다."
            action={
              <ButtonLink to="/logs/new" variant="primary">
                일지 쓰기
              </ButtonLink>
            }
          />
        }
      >
        {(logs) => <LogList logs={logs} />}
      </AsyncView>
    </>
  );
}
