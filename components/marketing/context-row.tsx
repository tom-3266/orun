export function ContextRow({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-mkt-border bg-mkt-surface p-4 px-5 sm:flex-row sm:items-baseline sm:gap-3.5">
      <div className="w-[88px] flex-shrink-0 font-mono text-xs text-mkt-accent-dark">{label}</div>
      <div className="text-[14.5px] leading-[1.5] text-mkt-body">{body}</div>
    </div>
  );
}
