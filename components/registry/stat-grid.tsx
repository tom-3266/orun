import type { Stat } from "@/lib/baselines-data";

export function StatGrid({ stats, note }: { stats: Stat[]; note: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-mkt-border bg-mkt-surface px-5 py-4">
            <div className="font-display text-[26px] font-semibold tracking-[-0.01em]">{stat.value}</div>
            <div className="text-[13px] text-mkt-quiet">{stat.label}</div>
          </div>
        ))}
      </div>
      <p className="text-[13px] text-mkt-quiet">{note}</p>
    </div>
  );
}
