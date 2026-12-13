import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib/cx";

interface FieldProps {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

// 입력칸에 공통으로 넣는 속성. 오류 문구를 입력칸과 연결해 화면 읽기 프로그램도 함께 읽게 한다.
const controlProps = ({ name, error, hint, required = true }: FieldProps, size: string) => ({
  id: name,
  name,
  "aria-required": required,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : hint ? `${name}-hint` : undefined,
  className: cx(
    "w-full rounded-lg border bg-surface px-3 text-base",
    "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent",
    error ? "border-crit" : "border-line-2",
    size,
  ),
});

// 이름표 + 입력칸 + 오류(없으면 도움말). 아래 세 입력 컴포넌트가 함께 쓴다.
function FieldShell({ label, name, error, hint, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="text-sm font-semibold text-crit">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${name}-hint`} className="text-sm text-ink-2">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

type Props<Tag extends "input" | "textarea" | "select"> = FieldProps & Omit<ComponentProps<Tag>, keyof FieldProps>;

export function Input({ label, name, error, hint, required, ...props }: Props<"input">) {
  const field = { label, name, error, hint, required };
  return (
    <FieldShell {...field}>
      <input {...props} {...controlProps(field, "h-12")} />
    </FieldShell>
  );
}

export function Textarea({ label, name, error, hint, required, ...props }: Props<"textarea">) {
  const field = { label, name, error, hint, required };
  return (
    <FieldShell {...field}>
      <textarea {...props} {...controlProps(field, "py-3")} />
    </FieldShell>
  );
}

export function Select({ label, name, error, hint, required, ...props }: Props<"select">) {
  const field = { label, name, error, hint, required };
  return (
    <FieldShell {...field}>
      <select {...props} {...controlProps(field, "h-12")} />
    </FieldShell>
  );
}
