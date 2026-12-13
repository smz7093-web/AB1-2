import { memo } from "react";
import { Link } from "react-router";
import { formatCost, formatDate } from "../../lib/format";
import type { RepairLog } from "../../lib/types";
import { Card } from "../ui/Card";
import { StageBadge } from "./StageBadge";

// 검색어를 입력할 때마다 목록 화면이 다시 렌더링된다.
// memo로 감싸면 log가 그대로인 카드는 다시 그리지 않는다.
export const LogCard = memo(function LogCard({ log }: { log: RepairLog }) {
  return (
    <Link
      to={`/logs/${log.id}`}
      className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Card className="h-full transition-colors hover:border-accent">
        <div className="flex items-center justify-between gap-2">
          <StageBadge stage={log.stage} />
          <span className="text-sm text-ink-2">{formatDate(log.workDate)}</span>
        </div>
        <h3 className="text-lg font-semibold">{log.title}</h3>
        <p className="line-clamp-2 text-ink-2">{log.content}</p>
        <div className="mt-auto flex flex-wrap justify-between gap-2 pt-1 text-sm">
          <span className="text-ink-2">{log.authorName}</span>
          <span className="font-semibold">{formatCost(log.cost)}</span>
        </div>
      </Card>
    </Link>
  );
});
