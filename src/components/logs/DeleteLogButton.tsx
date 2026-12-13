import { useState } from "react";
import { errorMessage } from "../../lib/errors";
import { Button } from "../ui/Button";
import { Notice } from "../ui/Notice";

// 삭제 버튼. 한 번 누르면 그 자리에서 되묻고, 다시 눌러야 지운다.
export function DeleteLogButton({ onDelete }: { onDelete: () => Promise<void> }) {
  const [step, setStep] = useState<"idle" | "confirm" | "deleting">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setStep("deleting");
    setError(null);
    try {
      await onDelete();
    } catch (e) {
      setError(errorMessage(e));
      setStep("confirm");
    }
  }

  if (step === "idle") {
    return (
      <Button variant="danger" onClick={() => setStep("confirm")}>
        삭제
      </Button>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3 rounded-lg border border-crit/30 bg-crit-soft p-4">
      <p className="font-semibold">이 일지를 삭제할까요? 삭제하면 되돌릴 수 없습니다.</p>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="flex gap-3">
        <Button variant="danger" loading={step === "deleting"} onClick={handleDelete}>
          {step === "deleting" ? "삭제하는 중…" : "삭제하기"}
        </Button>
        <Button autoFocus disabled={step === "deleting"} onClick={() => setStep("idle")}>
          취소
        </Button>
      </div>
    </div>
  );
}
