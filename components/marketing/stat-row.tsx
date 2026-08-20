export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="mt-14 flex flex-wrap gap-10 border-t border-mkt-border-soft pt-10 md:gap-14">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1.5">
          <div className="font-display text-4xl font-bold tracking-[-0.02em]">{stat.value}</div>
          <div className="max-w-[24ch] text-[14.5px] text-mkt-quiet">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
