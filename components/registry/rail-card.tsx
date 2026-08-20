import type { Rail } from "@/lib/baselines-data";

export function RailCard({ rail }: { rail: Rail }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-mkt-border bg-mkt-surface p-5 md:p-6">
      <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">{rail.kicker}</div>
      <h4 className="text-[16px] font-semibold tracking-[-0.01em]">{rail.title}</h4>
      <p className="text-[13.5px] leading-[1.55] text-mkt-body">{rail.body}</p>
    </div>
  );
}
