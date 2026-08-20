import type { Arc } from "@/lib/baselines-data";

export function PhaseArc({ arc }: { arc: Arc }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <div className="font-mono text-[11.5px] tracking-[0.1em] text-mkt-quiet">{arc.kicker}</div>
        <h3 className="font-display text-[21px] font-semibold tracking-[-0.01em]">{arc.title}</h3>
        <p className="max-w-[72ch] text-[14.5px] leading-[1.6] text-mkt-body">{arc.body}</p>
      </div>
      <div className="flex flex-col gap-3">
        {arc.phases.map((phase) => (
          <div key={phase.n} className="flex flex-col gap-2 rounded-2xl border border-mkt-border bg-mkt-surface p-5 sm:flex-row sm:items-start sm:gap-5">
            <div className="flex shrink-0 items-center gap-2 sm:w-16 sm:flex-col sm:items-start">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-mkt-border font-mono text-[12px] font-semibold text-mkt-fg">
                {phase.n}
              </span>
              {phase.time && <span className="font-mono text-[11px] text-mkt-quiet">{phase.time}</span>}
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
              <div className="text-[15.5px] font-semibold tracking-[-0.01em]">{phase.title}</div>
              <p className="text-[14px] leading-[1.55] text-mkt-body">{phase.body}</p>
              <p className="text-[12.5px] text-mkt-quiet">
                <span className="font-medium text-mkt-fg/70">Verified by:</span> {phase.verifiedBy}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
