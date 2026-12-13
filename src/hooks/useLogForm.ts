import { useState, type FormEvent } from "react";
import { errorMessage } from "../lib/errors";
import type { LogFormValues, RepairLogInput } from "../lib/types";
import { toLogInput, validateLog } from "../lib/validateLog";

// 등록·수정 폼의 상태: 입력값, 칸별 오류, 제출 중, 요청 실패
export function useLogForm(
  initialValues: LogFormValues,
  onSubmit: (input: RepairLogInput) => Promise<void>,
) {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // 오류는 values에서 계산할 수 있으므로 state로 따로 두지 않는다.
  // 처음부터 빨간 글씨가 보이지 않게, 저장을 한 번 누른 뒤부터 보여준다.
  const errors = submitted ? validateLog(values) : {};

  function setValue(name: keyof LogFormValues, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitted(true);
    setSubmitError(null);

    const firstError = Object.keys(validateLog(values))[0];
    if (firstError) {
      // 고쳐야 할 첫 칸으로 커서를 옮긴다.
      const field = event.currentTarget.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(toLogInput(values));
    } catch (error) {
      setSubmitError(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, submitting, submitError, setValue, handleSubmit };
}
