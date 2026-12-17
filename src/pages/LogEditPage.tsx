import { useNavigate, useParams } from "react-router";
import { LogForm } from "../components/logs/LogForm";
import { LogNotFound } from "../components/logs/LogNotFound";
import { AsyncView } from "../components/status/AsyncView";
import { EmptyState } from "../components/status/EmptyState";
import { ButtonLink } from "../components/ui/Button";
import { PageTitle } from "../components/ui/PageTitle";
import { useAuth } from "../contexts/auth";
import { useToast } from "../contexts/toast";
import { useIsMounted } from "../hooks/useIsMounted";
import { useLog } from "../hooks/useLog";
import { updateLog } from "../lib/repairLogs";
import type { RepairLogInput } from "../lib/types";

export function LogEditPage() {
  const { id = "" } = useParams();
  const { state, reload } = useLog(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();
  const isMounted = useIsMounted();

  async function handleSubmit(input: RepairLogInput) {
    await updateLog(id, input);
    showToast("일지를 수정했습니다.");
    if (isMounted()) navigate(`/logs/${id}`, { replace: true });
  }

  return (
    <>
      <PageTitle title="일지 수정" />
      <AsyncView state={state} onRetry={reload} isEmpty={(log) => log === null} empty={<LogNotFound />}>
        {(log) =>
          log &&
          (log.uid === user?.uid ? (
            <LogForm
              initialValues={{
                title: log.title,
                stage: log.stage,
                workDate: log.workDate,
                cost: log.cost?.toLocaleString("ko-KR") ?? "",
                content: log.content,
              }}
              submitLabel="저장"
              cancelTo={`/logs/${id}`}
              authorName={log.authorName}
              onSubmit={handleSubmit}
            />
          ) : (
            <EmptyState
              title="수정할 수 없는 일지입니다."
              description="본인이 쓴 일지만 수정할 수 있습니다."
              action={<ButtonLink to={`/logs/${id}`}>일지 보기</ButtonLink>}
            />
          ))
        }
      </AsyncView>
    </>
  );
}
