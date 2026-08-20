import Link from "next/link";
import type { BaselineData } from "@/lib/baselines-data";

export function RegistryCard({ data }: { data: BaselineData }) {
  const facts: [string, string][] = [
    ["Version", data.version],
    ["Components", data.stats[0]?.value ?? ""],
    ["Build time", data.buildTime],
    ["Requires", data.provider],
    ["Source", data.repoSlug],
  ];

  return (
    <Link
      href={`/baselines/${data.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-mkt-border bg-mkt-surface p-6 transition-colors hover:border-mkt-fg/30 md:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-[24px] font-semibold tracking-[-0.01em]">{data.name}</h3>
        <span className="font-mono text-[13px] font-medium text-mkt-fg opacity-70 group-hover:opacity-100">
          View baseline →
        </span>
      </div>
      <p className="max-w-[60ch] text-[15px] leading-[1.55] text-mkt-body">{data.listingSummary}</p>
      <div className="flex flex-wrap gap-2">
        {data.stackChips.map((chip) => (
          <span key={chip} className="rounded-full border border-mkt-border-soft bg-mkt-surface-2 px-3 py-1 text-[12px] font-medium text-mkt-quiet">
            {chip}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-mkt-border-soft pt-4 sm:grid-cols-5">
        {facts.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-0.5">
            <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-mkt-quiet">{label}</div>
            <div className="truncate font-mono text-[13px] text-mkt-fg">{value}</div>
          </div>
        ))}
      </div>
    </Link>
  );
}
