import { Button } from "./button";

const CATALOG_ROWS = [
  { name: "checkout-web", team: "team-storefront", tag: "golden path", dot: "bg-[oklch(0.65_0.15_150)]" },
  { name: "payments-api", team: "team-payments", tag: "tier 1", dot: "bg-[oklch(0.65_0.15_150)]" },
  { name: "ml-recs", team: "team-growth", tag: "tier 2", dot: "bg-[oklch(0.72_0.15_60)]" },
  { name: "legacy-cron", team: "unowned → assign", tag: "flagged", dot: "bg-[oklch(0.65_0.18_25)]" },
];

export function Hero() {
  return (
    <header className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:px-8 lg:px-14 md:py-24">
      <div className="flex flex-col gap-6">
        <div className="font-mono text-xs tracking-[0.12em] text-mkt-accent">THE AGENTIC DEVELOPER PORTAL</div>
        <h1 className="font-display text-[42px] font-bold leading-[1.05] tracking-[-0.025em] text-balance md:text-[62px] md:leading-[1.02]">
          Every engineer. Every agent. One set of rails.
        </h1>
        <p className="max-w-[54ch] text-lg leading-[1.55] text-mkt-body text-pretty md:text-[19px]">
          Golden paths, guardrails that hold, and your full product context in every agent session. The
          discipline of a great engineering org — from your first repo to your thousandth.
        </p>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <Button href="https://app.orunbase.com" variant="bright">
            Get started
          </Button>
        </div>
        <div className="font-mono text-xs text-mkt-quiet">
          Free for 3 engineers · SSO &amp; audit-ready plans · Import from any Git repo, Lovable, or Vercel
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-mkt-border bg-mkt-surface shadow-[0_24px_60px_-30px_oklch(0.4_0.04_60/0.35)]">
        <div className="flex items-center gap-2 border-b border-mkt-border-soft bg-mkt-surface-2 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[#39352c]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#39352c]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#39352c]" />
          </div>
          <div className="ml-1.5 font-mono text-[11.5px] text-mkt-quiet">orunbase / acme-co</div>
        </div>
        <div className="flex flex-col gap-3.5 p-[18px]">
          <div className="flex flex-col gap-1.5">
            <div className="font-mono text-[10.5px] tracking-[0.1em] text-mkt-quiet">CATALOG</div>
            {CATALOG_ROWS.map((row) => (
              <div
                key={row.name}
                className="flex flex-wrap items-center gap-3 rounded-[10px] border border-mkt-border-soft bg-mkt-bg-alt px-3 py-2.5"
              >
                <div className={`h-2 w-2 rounded-full ${row.dot}`} />
                <div className="flex-1 font-mono text-[12.5px] font-medium">{row.name}</div>
                <div className="text-xs text-mkt-quiet">{row.team}</div>
                <div className="rounded-md bg-[#232220] px-2 py-1 font-mono text-[10.5px] text-[#cdc6b6]">
                  {row.tag}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#3a3021] bg-[#1e1a13] p-3.5">
            <div className="flex items-center gap-2">
              <div className="h-[7px] w-[7px] rounded-full bg-mkt-accent" />
              <div className="font-mono text-[11px] tracking-[0.08em] text-[#d6b660]">
                AGENT SESSION · payments-api
              </div>
            </div>
            <div className="text-[13.5px] text-[#dcd6c8]">Adding rate limiting to the checkout endpoint</div>
            <div className="flex flex-col gap-1.5 font-mono text-[11.5px]">
              <div className="text-mkt-good">✓ guardrail — no direct deploy to prod</div>
              <div className="text-mkt-good">✓ policy — PII stays inside eu-west-1</div>
              <div className="text-mkt-accent-dark">● awaiting review — @maya (owner, payments)</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
