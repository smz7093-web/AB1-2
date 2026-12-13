// 공정. Firestore에는 영어 키를 저장하고 화면에는 STAGE_LABELS의 이름을 보여준다.
export const STAGES = ["demolition", "carpentry", "plumbing", "electric", "finish", "etc"] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_LABELS: Record<Stage, string> = {
  demolition: "철거",
  carpentry: "목공",
  plumbing: "배관",
  electric: "전기",
  finish: "마감",
  etc: "기타",
};

export function isStage(value: unknown): value is Stage {
  return STAGES.includes(value as Stage);
}

// 저장할 내용 (사용자가 정하는 값)
export interface RepairLogInput {
  title: string;
  stage: Stage;
  workDate: string; // YYYY-MM-DD
  cost: number | null; // 원. 적지 않았으면 null
  content: string;
}

// Firestore에서 읽은 일지
export interface RepairLog extends RepairLogInput {
  id: string;
  uid: string;
  authorName: string;
}

// 폼의 입력 상태. input의 value는 모두 문자열이다.
export interface LogFormValues {
  title: string;
  stage: string;
  workDate: string;
  cost: string;
  content: string;
}

// 비동기 데이터는 항상 셋 중 하나다. "빈 상태"는 성공했지만 내용이 없는 경우로 본다.
export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };
