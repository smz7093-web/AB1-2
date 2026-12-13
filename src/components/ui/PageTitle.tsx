import type { ReactNode } from "react";

// 화면 제목(브라우저 탭 제목 포함)과 오른쪽 버튼
export function PageTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <title>{`${title} | 온기로 빈집 수리 일지`}</title>
      <h1 className="text-2xl font-bold">{title}</h1>
      {action}
    </div>
  );
}
