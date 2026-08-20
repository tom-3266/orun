export function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 rounded-2xl border border-mkt-border bg-mkt-surface p-7">
      <p className="text-base leading-[1.55] text-mkt-body-soft text-pretty">&ldquo;{quote}&rdquo;</p>
      <div className="flex flex-col gap-0.5">
        <div className="text-[14.5px] font-bold">{name}</div>
        <div className="text-[13px] text-mkt-stone">{role}</div>
      </div>
    </div>
  );
}

export function LeadTestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-8 rounded-2xl bg-mkt-surface-2 p-9 text-mkt-fg md:row-span-2">
      <p className="font-display text-[27px] font-semibold leading-[1.32] tracking-[-0.015em] text-pretty">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex flex-col gap-1">
        <div className="text-[15.5px] font-bold">{name}</div>
        <div className="text-sm text-mkt-quiet">{role}</div>
      </div>
    </div>
  );
}
