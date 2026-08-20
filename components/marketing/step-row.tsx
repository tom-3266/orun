export function StepRow({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-mkt-border bg-mkt-surface px-5 py-4">
      <div className="w-14 font-mono text-xs text-mkt-accent-dark">{number}</div>
      <div className="flex flex-col gap-0.5">
        <div className="text-[15.5px] font-bold">{title}</div>
        <div className="text-[13.5px] text-mkt-quiet">{body}</div>
      </div>
    </div>
  );
}
