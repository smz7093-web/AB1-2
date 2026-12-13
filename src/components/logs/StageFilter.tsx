import { cx } from "../../lib/cx";
import { STAGE_LABELS, STAGES, type Stage } from "../../lib/types";

// 공정 필터. 고른 값은 부모가 갖고 있고, 여기서는 보여주고 알려주기만 한다.
export function StageFilter({ value, onChange }: { value: Stage | null; onChange: (stage: Stage | null) => void }) {
  return (
    <div role="group" aria-label="공정으로 거르기" className="flex flex-wrap gap-2">
      {[null, ...STAGES].map((stage) => (
        <button
          key={stage ?? "all"}
          type="button"
          aria-pressed={stage === value}
          onClick={() => onChange(stage)}
          className={cx(
            "h-11 rounded-full border px-4 font-semibold",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            stage === value
              ? "border-accent bg-accent text-accent-ink"
              : "border-line-2 bg-surface hover:border-accent",
          )}
        >
          {stage ? STAGE_LABELS[stage] : "전체"}
        </button>
      ))}
    </div>
  );
}
