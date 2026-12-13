import { formatCost, formatDate } from "../../lib/format";
import { isStage } from "../../lib/types";
import { Card } from "../ui/Card";
import { StageBadge } from "./StageBadge";

// 일지 본문. 상세 화면과 폼의 미리보기가 같은 모양을 쓴다.
export function LogArticle({
  title,
  stage,
  workDate,
  cost,
  content,
  authorName,
  heading: Heading = "h1",
}: {
  title: string;
  stage: string; // 미리보기에서는 아직 고르지 않아 빈 문자열일 수 있다
  workDate: string;
  cost: number | null;
  content: string;
  authorName: string;
  heading?: "h1" | "h3";
}) {
  return (
    <Card className="gap-4 md:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
        {isStage(stage) && <StageBadge stage={stage} />}
        {workDate && <span>{formatDate(workDate)}</span>}
        <span>{authorName}</span>
      </div>
      <Heading className="text-2xl font-bold">{title || "제목"}</Heading>
      <p className="leading-relaxed whitespace-pre-wrap">{content || "작업 내용"}</p>
      <p className="border-t border-line pt-4 font-semibold">{formatCost(cost)}</p>
    </Card>
  );
}
