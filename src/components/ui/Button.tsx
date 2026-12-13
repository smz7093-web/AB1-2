import type { ComponentProps } from "react";
import { Link } from "react-router";
import { cx } from "../../lib/cx";

type Style = { variant?: "primary" | "secondary" | "danger" };

const VARIANT = {
  primary: "border-accent bg-accent font-semibold text-accent-ink hover:brightness-110",
  secondary: "border-line-2 bg-surface text-ink hover:border-accent",
  danger: "border-crit bg-surface text-crit hover:bg-crit-soft",
};

function buttonClass({ variant = "secondary" }: Style) {
  return cx(
    "inline-flex h-12 items-center justify-center gap-2 rounded-lg border px-5 whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    "disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT[variant],
  );
}

// 버튼. loading이면 누를 수 없고 스피너가 돈다.
export function Button({
  variant,
  loading = false,
  disabled,
  className,
  type = "button",
  children,
  ...props
}: ComponentProps<"button"> & Style & { loading?: boolean }) {
  return (
    <button type={type} disabled={disabled || loading} className={cx(buttonClass({ variant }), className)} {...props}>
      {loading && (
        <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}

// 버튼 모양의 링크 (화면 이동)
export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & Style) {
  return <Link className={cx(buttonClass({ variant }), className)} {...props} />;
}
