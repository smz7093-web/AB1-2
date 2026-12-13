import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx("flex flex-col gap-3 rounded-lg border border-line bg-surface p-5", className)}>{children}</div>
  );
}
