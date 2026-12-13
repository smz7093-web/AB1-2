import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-line-2 px-4 py-12 text-center">
      <p className="text-lg font-semibold">{title}</p>
      {description && <p className="text-ink-2">{description}</p>}
      {action}
    </div>
  );
}
