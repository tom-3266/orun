import type { ComponentGroup as ComponentGroupType } from "@/lib/baselines-data";

export function ComponentGroup({ group }: { group: ComponentGroupType }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-mkt-border bg-mkt-surface p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <h4 className="text-[16.5px] font-semibold tracking-[-0.01em]">{group.title}</h4>
        {group.sub && <p className="max-w-[68ch] text-[13.5px] leading-[1.55] text-mkt-quiet">{group.sub}</p>}
      </div>

      {group.items && (
        <div className="flex flex-col divide-y divide-mkt-border-soft">
          {group.items.map((item) => (
            <div key={item.code} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4">
              <code className="shrink-0 rounded-md bg-mkt-surface-2 px-2 py-0.5 font-mono text-[12.5px] text-mkt-fg sm:w-[220px]">
                {item.code}
              </code>
              <p className="text-[13.5px] leading-[1.5] text-mkt-body">{item.body}</p>
            </div>
          ))}
        </div>
      )}

      {group.dense && (
        <div className="flex flex-wrap gap-1.5">
          {group.dense.map((code) => (
            <code key={code} className="rounded-md bg-mkt-surface-2 px-2 py-1 font-mono text-[12px] text-mkt-body">
              {code}
            </code>
          ))}
        </div>
      )}
    </div>
  );
}
