const MESSAGES: Record<string, string> = {
  "permission-denied": "권한이 없어 요청이 거부되었습니다.",
  "not-found": "이미 삭제된 일지입니다.",
  "resource-exhausted": "요청이 많아 잠시 처리할 수 없습니다. 조금 뒤에 다시 시도하세요.",
  "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/wrong-password": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/user-not-found": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/email-already-in-use": "이미 가입한 이메일입니다. 로그인해 주세요.",
  "auth/invalid-email": "이메일 형식이 맞지 않습니다.",
  "auth/weak-password": "비밀번호는 6자 이상이어야 합니다.",
  "auth/too-many-requests": "시도가 너무 많습니다. 조금 뒤에 다시 시도하세요.",
  "auth/network-request-failed": "네트워크에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
  "auth/operation-not-allowed": "이 로그인 방식이 아직 켜져 있지 않습니다.",
  "auth/admin-restricted-operation": "체험 로그인이 아직 켜져 있지 않습니다.",
};

// Firebase 오류를 사용자에게 보여줄 문장으로 바꾼다.
export function errorMessage(error: unknown): string {
  console.error(error);
  const code = (error as { code?: unknown } | null)?.code;
  return (typeof code === "string" && MESSAGES[code]) || "요청에 실패했습니다. 다시 시도하세요.";
}
