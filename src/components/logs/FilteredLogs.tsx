import { useMemo } from "react";
import { formatCost } from "../../lib/format";
import { MAX_LOGS } from "../../lib/repairLogs";
import type { RepairLog, Stage } from "../../lib/types";
import { EmptyState } from "../status/EmptyState";
import { LogList } from "./LogList";

// 필터와 검색어에 맞는 일지만 보여준다. 걸러진 목록은 계산해서 얻는 값이라 state로 두지 않는다.
export function FilteredLogs({ logs, stage, keyword }: { logs: RepairLog[]; stage: Stage | null; keyword: string }) {
  const filtered = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    return logs.filter(
      (log) =>
        (!stage || log.stage === stage) && (!word || `${log.title}\n${log.content}`.toLowerCase().includes(word)),
    );
  }, [logs, stage, keyword]);

  const totalCost = filtered.reduce((sum, log) => sum + (log.cost ?? 0), 0);

  return (
    <>
      <p aria-live="polite" className="text-ink-2">
        {filtered.length}건 · 비용 합계 <b className="text-ink">{formatCost(totalCost)}</b>
      </p>
      {logs.length >= MAX_LOGS && (
        <p className="text-sm text-ink-2">
          최근 작업일 순으로 {MAX_LOGS}건까지만 불러옵니다. 건수와 합계, 검색도 이 안에서 계산합니다.
        </p>
      )}
      {filtered.length > 0 ? (
        <LogList logs={filtered} />
      ) : (
        <EmptyState title="조건에 맞는 일지가 없습니다." description="다른 공정이나 검색어로 찾아보세요." />
      )}
    </>
  );
}
