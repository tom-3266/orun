import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { BackArrow } from "@/components/marketing/back-arrow";
import { Footer } from "@/components/marketing/footer";
import { Button } from "@/components/marketing/button";
import { RegistryCard } from "@/components/registry/registry-card";
import { BASELINES } from "@/lib/baselines-data";

export const metadata: Metadata = {
  title: "Baselines — the Orunbase registry",
  description:
    "Every baseline Orunbase can build into a workspace: bounded-context Workers, a Next.js console, a Terraform data plane, migrations, guardrails and CI that converges on merge. Versioned and upgradable in place.",
  alternates: { canonical: "/baselines" },
};

const CONSOLE_ROWS = [
  { code: "lumen", sub: "Cloudflare + Supabase · public", dashed: false },
  { code: "cirrus", sub: "Cloudflare · public", dashed: false },
  { code: "acme-service", sub: "Your baseline · organization only", dashed: true },
  { code: "acme-data-job", sub: "Your baseline · organization only", dashed: true },
];

export default function BaselinesIndexPage() {
  return (
    <>
      <Header />

      <header className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-12 md:px-8 lg:px-14 md:py-16">
        <BackArrow />
        <div className="font-mono text-[11.5px] tracking-[0.1em] text-mkt-quiet">REGISTRY</div>
        <h1 className="font-display max-w-[18ch] text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] text-balance md:text-[52px]">
          Production baselines, built for you in an hour.
        </h1>
        <p className="max-w-[62ch] text-[17px] leading-[1.5] text-mkt-body">
          Pick a baseline. Connect your cloud. An agent builds the whole thing in its own sandbox —
          repository, infrastructure, the service fleet, the console, the pipelines — and you watch it
          happen from the cockpit.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-mkt-fg px-3 py-1 font-mono text-[12px] font-medium text-mkt-surface">
            2 public entries
          </span>
          <span className="rounded-full border border-mkt-border px-3 py-1 text-[12.5px] font-medium text-mkt-body">
            maintained by Orunbase
          </span>
        </div>
        <div className="mt-1">
          <Button href="https://app.orunbase.com" variant="bright">
            Get started
          </Button>
        </div>
      </header>

      <section className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 pb-16 md:px-8 lg:px-14">
        <RegistryCard data={BASELINES.lumen} />
        <RegistryCard data={BASELINES.cirrus} />
      </section>

      <section className="border-t border-mkt-border bg-mkt-surface-2">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-2 md:px-8 lg:px-14">
          <div className="flex flex-col gap-4">
            <div className="font-mono text-[11.5px] tracking-[0.1em] text-mkt-quiet">SIGNED IN</div>
            <h2 className="font-display text-[28px] font-semibold tracking-[-0.01em]">Your own baselines, in the same registry.</h2>
            <p className="max-w-[52ch] text-[15px] leading-[1.55] text-mkt-body">
              Inside a workspace the registry also carries the baselines your organization publishes — your golden
              paths, offered to your engineers and their agents through the same flow.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://app.orunbase.com"
                className="rounded-[10px] bg-mkt-fg px-5 py-2.5 text-[14.5px] font-semibold text-mkt-surface hover:opacity-90"
              >
                Open console
              </a>
              <a
                href="mailto:sales@orunbase.com"
                className="rounded-[10px] border border-mkt-border px-5 py-2.5 text-[14.5px] font-semibold text-mkt-fg hover:border-mkt-fg/40"
              >
                Talk to sales
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-mkt-border bg-mkt-surface p-6">
            <div className="mb-4 font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">IN THE CONSOLE</div>
            <h3 className="mb-4 text-[16.5px] font-semibold tracking-[-0.01em]">Baselines</h3>
            <div className="flex flex-col gap-2.5">
              {CONSOLE_ROWS.map((row) => (
                <div
                  key={row.code}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                    row.dashed ? "border-dashed border-mkt-border" : "border-mkt-border-soft bg-mkt-surface-2"
                  }`}
                >
                  <code className="font-mono text-[13px] text-mkt-fg">{row.code}</code>
                  <span className="text-[12.5px] text-mkt-quiet">{row.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
