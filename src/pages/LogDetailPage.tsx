import { useNavigate, useParams } from "react-router";
import { DeleteLogButton } from "../components/logs/DeleteLogButton";
import { LogArticle } from "../components/logs/LogArticle";
import { LogNotFound } from "../components/logs/LogNotFound";
import { AsyncView } from "../components/status/AsyncView";
import { ButtonLink } from "../components/ui/Button";
import { useAuth } from "../contexts/auth";
import { useToast } from "../contexts/toast";
import { useIsMounted } from "../hooks/useIsMounted";
import { useLog } from "../hooks/useLog";
import { deleteLog } from "../lib/repairLogs";

export function LogDetailPage() {
  const { id = "" } = useParams();
  const { state, reload } = useLog(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();
  const isMounted = useIsMounted();

  async function handleDelete() {
    await deleteLog(id);
    showToast("일지를 삭제했습니다.");
    // replace: 뒤로 가기를 눌러도 지운 일지로 돌아가지 않는다.
    if (isMounted()) navigate("/logs", { replace: true });
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <AsyncView state={state} onRetry={reload} isEmpty={(log) => log === null} empty={<LogNotFound />}>
        {(log) =>
          log && (
            <>
              <title>{`${log.title} | 온기로 빈집 수리 일지`}</title>
              <LogArticle
                title={log.title}
                stage={log.stage}
                workDate={log.workDate}
                cost={log.cost}
                content={log.content}
                authorName={log.authorName}
              />
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/logs">목록으로</ButtonLink>
                {user?.uid === log.uid && (
                  <>
                    <ButtonLink to={`/logs/${log.id}/edit`}>수정</ButtonLink>
                    <DeleteLogButton onDelete={handleDelete} />
                  </>
                )}
              </div>
            </>
          )
        }
      </AsyncView>
    </div>
  );
}
