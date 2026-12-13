import { useState } from "react";
import { useSearchParams } from "react-router";
import { FilteredLogs } from "../components/logs/FilteredLogs";
import { StageFilter } from "../components/logs/StageFilter";
import { AsyncView } from "../components/status/AsyncView";
import { EmptyState } from "../components/status/EmptyState";
import { ButtonLink } from "../components/ui/Button";
import { Input } from "../components/ui/Field";
import { PageTitle } from "../components/ui/PageTitle";
import { useLogs } from "../hooks/useLogs";
import { isStage, type Stage } from "../lib/types";

export function LogListPage() {
  const { state, reload } = useLogs();
  const [keyword, setKeyword] = useState("");

  // 고른 공정은 주소(?stage=electric)에 둔다. 상세를 보고 뒤로 와도 필터가 남고 링크로 공유할 수 있다.
  const [params, setParams] = useSearchParams();
  const stageParam = params.get("stage");
  const stage = isStage(stageParam) ? stageParam : null;
  const handleStageChange = (next: Stage | null) => setParams(next ? { stage: next } : {}, { replace: true });

  return (
    <>
      <PageTitle
        title="일지 목록"
        action={
          <ButtonLink to="/logs/new" variant="primary">
            일지 쓰기
          </ButtonLink>
        }
      />
      <AsyncView
        state={state}
        onRetry={reload}
        isEmpty={(logs) => logs.length === 0}
        empty={<EmptyState title="아직 일지가 없습니다." description="첫 작업을 기록해 보세요." />}
      >
        {(logs) => (
          <>
            <StageFilter value={stage} onChange={handleStageChange} />
            <div className="max-w-md">
              <Input
                label="제목·내용 검색"
                name="keyword"
                type="search"
                required={false}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <FilteredLogs logs={logs} stage={stage} keyword={keyword} />
          </>
        )}
      </AsyncView>
    </>
  );
}
