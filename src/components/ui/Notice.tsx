import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

const TONE = {
  warn: "border-warn/30 bg-warn-soft",
  error: "border-crit/30 bg-crit-soft",
};

// 안내 상자. error는 화면 읽기 프로그램이 바로 읽도록 alert로 표시한다.
export function Notice({ tone, children }: { tone: keyof typeof TONE; children: ReactNode }) {
  return (
    <div role={tone === "error" ? "alert" : undefined} className={cx("rounded-lg border px-4 py-3", TONE[tone])}>
      {children}
    </div>
  );
}
