export function Loading({ message = "불러오는 중입니다…" }: { message?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-ink-2">
      <span aria-hidden className="size-8 animate-spin rounded-full border-3 border-accent border-t-transparent" />
      <p>{message}</p>
    </div>
  );
}
