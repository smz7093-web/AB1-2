import { isStage, type LogFormValues, type RepairLogInput } from "./types";

export const LOG_LIMITS = { title: 60, content: 2000, cost: 1_000_000_000 } as const;

export type LogFormErrors = Partial<Record<keyof LogFormValues, string>>;

// 오늘 날짜 (사용자 기기의 시간대 기준, YYYY-MM-DD)
export function todayString(now = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// "1,200,000" → 1200000. 비어 있으면 null, 숫자가 아니면 NaN
export function parseCost(raw: string): number | null {
  const text = raw.replace(/[,\s]/g, "");
  if (text === "") return null;
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

// 칸별 오류. 문제가 없으면 빈 객체를 돌려준다.
export function validateLog(values: LogFormValues, today = todayString()): LogFormErrors {
  const errors: LogFormErrors = {};

  const title = values.title.trim();
  if (!title) errors.title = "제목을 입력해 주세요.";
  else if (title.length > LOG_LIMITS.title) errors.title = `제목은 ${LOG_LIMITS.title}자까지 쓸 수 있습니다.`;

  if (!isStage(values.stage)) errors.stage = "공정을 골라 주세요.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.workDate)) errors.workDate = "작업일을 골라 주세요.";
  else if (values.workDate > today) errors.workDate = "작업일은 오늘까지만 고를 수 있습니다.";

  const cost = parseCost(values.cost);
  if (Number.isNaN(cost)) errors.cost = "비용은 숫자만 입력해 주세요.";
  else if (cost !== null && cost > LOG_LIMITS.cost) errors.cost = "비용은 10억 원까지 입력할 수 있습니다.";

  const content = values.content.trim();
  if (!content) errors.content = "작업 내용을 입력해 주세요.";
  else if (content.length > LOG_LIMITS.content)
    errors.content = `작업 내용은 ${LOG_LIMITS.content.toLocaleString("ko-KR")}자까지 쓸 수 있습니다.`;

  return errors;
}

// 검증을 통과한 입력값을 저장할 모양으로 바꾼다.
export function toLogInput(values: LogFormValues): RepairLogInput {
  if (!isStage(values.stage)) throw new Error("검증하지 않은 입력값입니다.");
  return {
    title: values.title.trim(),
    stage: values.stage,
    workDate: values.workDate,
    cost: parseCost(values.cost),
    content: values.content.trim(),
  };
}
