import { cx } from "../../lib/cx";
import { STAGE_LABELS, type Stage } from "../../lib/types";

const TONE: Record<Stage, string> = {
  demolition: "bg-crit-soft text-crit",
  carpentry: "bg-ochre-soft text-ochre",
  plumbing: "bg-info-soft text-info",
  electric: "bg-warn-soft text-warn",
  finish: "bg-good-soft text-good",
  etc: "bg-surface-2 text-ink-2",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <span className={cx("inline-flex w-fit rounded-full px-2.5 py-0.5 text-sm font-semibold", TONE[stage])}>
      {STAGE_LABELS[stage]}
    </span>
  );
}
