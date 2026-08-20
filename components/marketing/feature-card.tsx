export function FeatureCard({
  kicker,
  title,
  body,
  span,
}: {
  kicker: string;
  title: string;
  body: string;
  span: 2 | 3;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border border-mkt-border bg-mkt-surface p-7 transition-colors hover:border-mkt-accent-dark ${
        span === 3 ? "md:col-span-3" : "md:col-span-2"
      }`}
    >
      <div className="font-mono text-[11px] tracking-[0.12em] text-mkt-stone">{kicker}</div>
      <h3 className="font-display text-[23px] font-bold tracking-[-0.015em] text-balance">{title}</h3>
      <p className="text-[15.5px] leading-[1.6] text-mkt-body">{body}</p>
    </div>
  );
}
