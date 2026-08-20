import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { Hero } from "@/components/marketing/hero";
import { Button } from "@/components/marketing/button";
import { StepRow } from "@/components/marketing/step-row";

export const metadata: Metadata = {
  title: "Orunbase — The agentic developer portal",
  description:
    "Golden paths, guardrails that hold, and your full product context in every agent session. The discipline of a great engineering org — from your first repo to your thousandth.",
  openGraph: {
    title: "Orunbase — The agentic developer portal",
    description:
      "Every engineer. Every agent. One set of rails. Golden paths, guardrails and full product context in every agent session.",
    url: "https://orunbase.com",
    type: "website",
  },
  alternates: { canonical: "/" },
};

const SUN_RAY_COUNT = 4;
const SUN_RAYS = Array.from({ length: SUN_RAY_COUNT }, (_, i) => {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / SUN_RAY_COUNT;
  const inner = 22;
  const outer = 155;
  return {
    id: `ray-${i}`,
    x1: Number((100 + inner * Math.cos(angle)).toFixed(2)),
    y1: Number((100 + inner * Math.sin(angle)).toFixed(2)),
    x2: Number((100 + outer * Math.cos(angle)).toFixed(2)),
    y2: Number((100 + outer * Math.sin(angle)).toFixed(2)),
    faint: i % 2 === 1,
  };
});

const CHOICE_POINTS = [
  { kicker: "YOUR CHOICE", body: "Your infra. Your code. Your architecture." },
  { kicker: "ANY SIZE", body: "One service or thousands, one cloud or many." },
  { kicker: "YOUR BASE", body: "Set the golden path. Hold the platform. Keep agents robust." },
];

const MIGRATION_STEPS = [
  { number: "01", title: "Connect your repos", body: "GitHub, GitLab, or a Lovable / Vercel export — Orunbase reads what you have." },
  { number: "02", title: "Get your catalog", body: "Services, dependencies, and gaps mapped automatically. You confirm owners." },
  { number: "03", title: "Adopt golden paths", body: "Pipelines, environments, and observability wired in per service, incrementally." },
  { number: "04", title: "Turn on guardrails", body: "Start with our starter policy pack; tighten as you grow. Agents inherit it all." },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <section className="relative overflow-hidden border-b border-mkt-border-soft bg-mkt-bg-deep">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mkt-accent/10 blur-[110px]" />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 origin-center animate-[mkt-spin_160s_linear_infinite]"
            style={{
              maskImage: "radial-gradient(circle at 50% 50%, black 0%, black 20%, transparent 62%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 0%, black 20%, transparent 62%)",
            }}
          >
            <svg className="h-full w-full" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {SUN_RAYS.map((ray) => (
                <line
                  key={ray.id}
                  x1={ray.x1}
                  y1={ray.y1}
                  x2={ray.x2}
                  y2={ray.y2}
                  className="stroke-mkt-accent"
                  strokeWidth={1.8}
                  vectorEffect="non-scaling-stroke"
                  opacity={ray.faint ? 0.28 : 0.42}
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M16,27 C40,8 62,10 85,35 C98,52 96,66 82,75 C64,90 40,92 20,79 C4,64 4,44 16,27 Z"
              fill="none"
              className="stroke-mkt-border"
              strokeWidth="0.12"
              vectorEffect="non-scaling-stroke"
              opacity="0.7"
            />
            <path
              d="M16,27 C40,8 62,10 85,35 C98,52 96,66 82,75 C64,90 40,92 20,79 C4,64 4,44 16,27 Z"
              fill="none"
              strokeWidth="0.2"
              strokeLinecap="round"
              strokeDasharray="1.2 9"
              vectorEffect="non-scaling-stroke"
              opacity="0.9"
              className="stroke-mkt-accent animate-[mkt-flow_7s_linear_infinite]"
            />
          </svg>
          <div className="absolute left-[7%] top-[24%] flex items-center gap-2 rounded-full border border-mkt-border-soft bg-mkt-surface/80 px-3.5 py-2 font-mono text-[11.5px] text-mkt-quiet shadow-[0_16px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-mkt-accent" />
            Golden paths
          </div>
          <div className="absolute right-[8%] top-[32%] flex items-center gap-2 rounded-full border border-mkt-border-soft bg-mkt-surface/80 px-3.5 py-2 font-mono text-[11.5px] text-mkt-quiet shadow-[0_16px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-mkt-good" />
            Guardrails that hold
          </div>
          <div className="absolute left-[11%] bottom-[18%] flex items-center gap-2 rounded-full border border-mkt-border-soft bg-mkt-surface/80 px-3.5 py-2 font-mono text-[11.5px] text-mkt-quiet shadow-[0_16px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-mkt-accent-dark" />
            Full product context
          </div>
          <div className="absolute right-[10%] bottom-[22%] flex items-center gap-2 rounded-full border border-mkt-border-soft bg-mkt-surface/80 px-3.5 py-2 font-mono text-[11.5px] text-mkt-quiet shadow-[0_16px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-mkt-danger" />
            Policy, enforced
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-[900px] flex-col items-center justify-center gap-7 px-4 py-24 text-center md:px-8 lg:px-14">
          <h2 className="font-display bg-gradient-to-br from-mkt-fg to-mkt-accent-dark bg-clip-text pb-2 text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-balance text-transparent md:text-[84px] md:leading-[1.06]">
            Start with one repo. See your whole system by Friday.
          </h2>
          <p className="max-w-[54ch] text-lg leading-[1.6] text-mkt-body text-pretty md:text-[19px]">
            Orunbase builds your catalog, proposes golden paths and drafts your guardrails. You decide what
            becomes policy.
          </p>
          <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Button href="#baselines" variant="ghost">
              See how it works
            </Button>
          </div>
        </div>
      </section>

      <Hero />

      <section className="border-t border-mkt-border-soft bg-mkt-bg">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-11 px-4 py-20 md:px-8 lg:px-14 md:py-24">
          <div className="font-mono text-xs tracking-[0.12em] text-mkt-accent">DEVELOPER PORTAL</div>
          <h2 className="font-display text-[38px] font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-[72px]">
            An intelligent portal that guides developers and agents alike.
          </h2>
          <div className="grid gap-7 border-t border-mkt-border-soft pt-9 md:grid-cols-3">
            {CHOICE_POINTS.map((point) => (
              <div key={point.kicker} className="flex flex-col gap-2.5">
                <div className="font-mono text-[11.5px] tracking-[0.12em] text-mkt-stone">{point.kicker}</div>
                <div className="text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] md:text-[25px]">
                  {point.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-mkt-border-soft bg-mkt-bg-alt">
        <div className="mx-auto flex max-w-[820px] flex-col gap-7 px-4 py-20 md:px-8 lg:px-14 md:py-24">
          <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">BOOTSTRAP</div>
          <h2 className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-balance md:text-[40px]">
            Faster bootstrap. Production-ready on day one.
          </h2>
          <div className="flex flex-col gap-[18px] text-lg leading-[1.65] text-mkt-body-soft text-pretty">
            <p>
              Catalog, pipelines, environments, observability, policy, access: six months of work before a
              customer sees anything. Most teams skip it and pay later, or hire ahead of the product to build
              it.
            </p>
            <p>
              Orunbase ships that platform on day one. Connect a repo: golden paths, pipelines, environments
              and a policy pack, already wired. Every service born compliant, every developer onboarded in
              week one.
            </p>
            <p className="font-medium text-mkt-fg">
              Six months of bootstrapping, collapsed into an afternoon — with nothing to maintain or rewrite
              later.
            </p>
          </div>
        </div>
      </section>

      <section id="baselines" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 lg:px-14">
        <div className="grid gap-6 border-y border-mkt-border-soft py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div>
            <div className="mb-4 font-mono text-xs tracking-[0.12em] text-mkt-stone">NOT A TEMPLATE</div>
            <h3 className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-balance md:text-[34px]">
              A template is a snapshot. A baseline is a line you stay on.
            </h3>
          </div>
          <p className="text-[16px] leading-[1.65] text-mkt-body text-pretty md:text-[17.5px]">
            You fork a template once and drift from it forever — whatever it got right about CI, authorization
            or audit decays from the first commit you make on top. A baseline is versioned and maintained:
            today Lumen is on{" "}
            <code className="font-mono text-[15px] text-mkt-accent-dark">baseline-v24</code>, and the product
            it built can move with it. What you get on day one is not a starting shape, it is a working
            platform with its guardrails already load-bearing.
          </p>
        </div>

        <div className="mt-[26px]">
          <a href="/baselines" className="text-[15.5px] font-semibold text-mkt-accent-dark hover:text-mkt-accent">
            See the full registry →
          </a>
        </div>
      </section>

      <section className="border-t border-mkt-border-soft bg-mkt-bg-alt">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 md:grid-cols-2 md:gap-16 md:px-8 lg:px-14 md:py-24">
          <div className="flex flex-col gap-[18px]">
            <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">MIGRATION</div>
            <h2 className="font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-balance md:text-[38px]">
              Meet your stack where it is. Take it production-grade.
            </h2>
            <p className="text-[16px] leading-[1.62] text-mkt-body text-pretty md:text-[17px]">
              A Lovable MVP, a Vercel deploy, a homegrown portal, a thousand microservices — keep what works.
              Orunbase imports your repos, maps them into the catalog, wires in pipelines and policies, and
              turns platform toil into leverage. No rewrite.
            </p>
            <a href="https://docs.orunbase.com" className="text-base font-bold text-mkt-accent-dark hover:text-mkt-accent">
              Read the migration guide →
            </a>
          </div>
          <div className="flex flex-col gap-3">
            {MIGRATION_STEPS.map((step) => (
              <StepRow key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-mkt-border-soft bg-mkt-bg-deep">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-[22px] px-4 py-20 text-center md:px-8 lg:px-14">
          <Button href="https://app.orunbase.com" variant="bright">
            Get started
          </Button>
          <div className="text-sm text-mkt-quiet">
            Early-stage?{" "}
            <a href="/startup-program" className="font-semibold text-mkt-accent-dark hover:text-mkt-accent">
              Apply to the Startup Program
            </a>{" "}
            — a limited cohort each quarter.
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
