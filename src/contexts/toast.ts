import { createContext, useContext } from "react";

export const ToastContext = createContext<((message: string) => void) | null>(null);

// 화면 아래 알림을 띄우는 함수를 돌려준다. 예: showToast("저장했습니다.")
export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error("useToast는 ToastProvider 안에서만 쓸 수 있습니다.");
  return showToast;
}
