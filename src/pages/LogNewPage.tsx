import { useState } from "react";
import { useNavigate } from "react-router";
import { LogForm } from "../components/logs/LogForm";
import { PageTitle } from "../components/ui/PageTitle";
import { useAuth } from "../contexts/auth";
import { useToast } from "../contexts/toast";
import { useIsMounted } from "../hooks/useIsMounted";
import { createLog, newLogId } from "../lib/repairLogs";
import type { RepairLogInput } from "../lib/types";
import { todayString } from "../lib/validateLog";

export function LogNewPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();
  const isMounted = useIsMounted();
  const [id] = useState(newLogId);
  if (!user) return null; // RequireAuth 안에서만 열리므로 실제로는 오지 않는다

  const { uid, name } = user;
  async function handleSubmit(input: RepairLogInput) {
    await createLog(id, input, { uid, name });
    showToast("일지를 등록했습니다.");
    if (isMounted()) navigate(`/logs/${id}`, { replace: true });
  }

  return (
    <>
      <PageTitle title="일지 쓰기" />
      <LogForm
        initialValues={{ title: "", stage: "", workDate: todayString(), cost: "", content: "" }}
        submitLabel="등록"
        cancelTo="/logs"
        authorName={name}
        onSubmit={handleSubmit}
      />
    </>
  );
}
