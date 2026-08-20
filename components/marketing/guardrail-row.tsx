export function GuardrailRow({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3.5">
      <div className="whitespace-nowrap font-mono text-[13px] font-semibold text-mkt-accent-dark">{label}</div>
      <div className="text-[15.5px] leading-[1.55] text-mkt-body">{body}</div>
    </div>
  );
}
