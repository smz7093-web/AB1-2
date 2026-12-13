import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ToastContext } from "./toast";

const TOAST_MS = 3500;

// 알림 (전역 상태). 저장한 뒤 다른 화면으로 이동해도 알림이 남아 있어야 해서 라우트 바깥에 둔다.
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => setToast({ message }), []);

  return (
    <ToastContext value={showToast}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {toast && (
          <p className="rounded-lg bg-ink px-5 py-3 text-base font-semibold text-white shadow-lg">{toast.message}</p>
        )}
      </div>
    </ToastContext>
  );
}
