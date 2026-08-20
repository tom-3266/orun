import type { Lane } from "@/lib/baselines-data";

export function LaneCard({ lane }: { lane: Lane }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-mkt-border bg-mkt-surface p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <div className="font-mono text-[11px] tracking-[0.08em] text-mkt-quiet">{lane.type}</div>
        <h4 className="text-[16.5px] font-semibold tracking-[-0.01em]">{lane.title}</h4>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.55] text-mkt-body">{lane.body}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {lane.columns.map((col) => (
          <div key={col.label} className="flex flex-col gap-2 rounded-xl bg-mkt-surface-2 p-4">
            <div className="flex flex-col gap-0.5">
              <div className="text-[13px] font-semibold">{col.label}</div>
              <div className="font-mono text-[11px] text-mkt-quiet">{col.profile}</div>
            </div>
            <ol className="flex flex-col gap-1 text-[12.5px] leading-[1.5] text-mkt-body">
              {col.items.map((item, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="font-mono text-mkt-quiet">{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            {col.note && <p className="text-[12px] leading-[1.5] text-mkt-quiet">{col.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
