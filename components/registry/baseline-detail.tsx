import type { BaselineData } from "@/lib/baselines-data";
import { Header } from "@/components/marketing/header";
import { BackArrow } from "@/components/marketing/back-arrow";
import { Footer } from "@/components/marketing/footer";
import { ComponentGroup } from "@/components/registry/component-group";
import { JumpNav } from "@/components/registry/jump-nav";
import { LaneCard } from "@/components/registry/lane-card";
import { PhaseArc } from "@/components/registry/phase-arc";
import { RailCard } from "@/components/registry/rail-card";
import { StatGrid } from "@/components/registry/stat-grid";

export function BaselineDetail({ data }: { data: BaselineData }) {
  return (
    <>
      <Header />

      <header className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-12 md:px-8 lg:px-14 md:py-16">
        <BackArrow />
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-mkt-fg px-3 py-1 font-mono text-[12px] font-medium text-mkt-surface">{data.version}</span>
          <span className="rounded-full border border-mkt-border px-3 py-1 text-[12.5px] font-medium text-mkt-body">{data.provider}</span>
          <span className="rounded-full border border-mkt-border px-3 py-1 text-[12.5px] font-medium text-mkt-body">{data.buildTime}</span>
        </div>
        <h1 className="font-display text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] md:text-[52px]">{data.name}</h1>
        <p className="max-w-[68ch] text-[17px] leading-[1.5] text-mkt-body">{data.lede}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={data.buildHref}
            className="rounded-[10px] bg-mkt-fg px-5 py-2.5 text-[14.5px] font-semibold text-mkt-surface hover:opacity-90"
          >
            Build this baseline
          </a>
          <a
            href={data.repoHref}
            className="rounded-[10px] border border-mkt-border px-5 py-2.5 text-[14.5px] font-semibold text-mkt-fg hover:border-mkt-fg/40"
          >
            View the repository
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1440px] px-4 pb-4 md:px-8 lg:px-14">
        <StatGrid stats={data.stats} note={data.statsNote} />
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 lg:px-14">
        <JumpNav />
      </div>

      <section id="phases" className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-8 md:px-8 lg:px-14">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em]">How it builds</h2>
        {data.arcs.map((arc) => (
          <PhaseArc key={arc.title} arc={arc} />
        ))}
        <p className="text-[13px] text-mkt-quiet">{data.phasesFootnote}</p>
      </section>

      <section id="components" className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 md:px-8 lg:px-14">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em]">What it's made of</h2>
        {data.componentGroups.map((group) => (
          <ComponentGroup key={group.title} group={group} />
        ))}
      </section>

      <section id="checks" className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 md:px-8 lg:px-14">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em]">Merge checks</h2>
        {data.lanes.map((lane) => (
          <LaneCard key={lane.title} lane={lane} />
        ))}
      </section>

      <section id="pipeline" className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 md:px-8 lg:px-14">
        <div className="flex flex-col gap-1.5">
          <div className="font-mono text-[11.5px] tracking-[0.1em] text-mkt-quiet">MERGE CHECKS &amp; DEPLOY</div>
          <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em]">Every commit is planned, not scripted</h2>
          <p className="max-w-[72ch] text-[14.5px] leading-[1.6] text-mkt-body">
            CI runs no raw package-manager, Wrangler or Terraform commands. It compiles the repository&apos;s declared
            intent into a plan scoped to what actually changed, and that plan becomes the job matrix — one named
            check per component in scope.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {data.pipelineCards.map((card) => (
            <div key={card.title} className="flex flex-col gap-2 rounded-2xl border border-mkt-border bg-mkt-surface p-5 md:p-6">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">{card.kicker}</div>
              <h3 className="text-[16.5px] font-semibold tracking-[-0.01em]">{card.title}</h3>
              <p className="text-[13.5px] leading-[1.55] text-mkt-body">{card.body}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {data.environmentCards.map((card) => (
            <div key={card.kicker} className="flex flex-col gap-1.5 rounded-2xl border border-mkt-border bg-mkt-surface-2 p-5">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">{card.kicker}</div>
              <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{card.title}</h3>
              <p className="text-[13px] leading-[1.5] text-mkt-body">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="guardrails" className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 md:px-8 lg:px-14">
        <div className="flex flex-col gap-1.5">
          <div className="font-mono text-[11.5px] tracking-[0.1em] text-mkt-quiet">THE GUARDRAIL BASELINE</div>
          <h2 className="font-display text-[26px] font-semibold tracking-[-0.01em]">Load-bearing on day one.</h2>
          <p className="max-w-[72ch] text-[14.5px] leading-[1.6] text-mkt-body">
            Present from the first commit, in every bounded context, and the pipeline is what stops it eroding.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.guardrails.map((rail) => (
            <RailCard key={rail.kicker} rail={rail} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:px-14">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-mkt-border bg-mkt-surface-2 p-8 md:p-10">
          <h2 className="font-display text-[28px] font-semibold tracking-[-0.01em]">Build {data.name} in your workspace.</h2>
          <p className="max-w-[56ch] text-[15px] leading-[1.55] text-mkt-body">{data.ctaBody}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={data.buildHref}
              className="rounded-[10px] bg-mkt-fg px-5 py-2.5 text-[14.5px] font-semibold text-mkt-surface hover:opacity-90"
            >
              Build this baseline
            </a>
            <a
              href="/baselines"
              className="rounded-[10px] border border-mkt-border px-5 py-2.5 text-[14.5px] font-semibold text-mkt-fg hover:border-mkt-fg/40"
            >
              Back to the registry
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
