import type { Metadata } from "next";
import { StartupApplicationForm } from "@/components/forms/startup-application-form";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { BackArrow } from "@/components/marketing/back-arrow";

export const metadata: Metadata = {
  title: "Orunbase Startup Program — six months on Scale, covered",
  description:
    "Six months on our Scale tier, fully covered — for a small number of startups we accept each quarter. Golden paths, guardrails and full product context for your agents from day one.",
  openGraph: {
    title: "Orunbase Startup Program",
    description: "Six months on our Scale tier, fully covered — for a small number of startups we accept each quarter.",
    url: "https://orunbase.com/startup-program",
    type: "website",
  },
  alternates: { canonical: "/startup-program" },
};

const INCLUDED = [
  "Scale tier for 6 months, unlimited services",
  "Usage credits for agent sessions and compute",
  "Premium P1 support and a shared Slack channel",
  "A platform engineer on your migration, first week",
  "Preview access to new features",
];

const WHO_WE_ACCEPT = [
  "Founded within the last two years, under 20 engineers",
  "Building on agents and shipping to real users",
  "Not already a paying Orunbase customer",
  "A team we can move to production inside a week",
];

const FAQ = [
  {
    q: "What is the Orunbase Startup Program?",
    a: "Six months on our Scale tier, fully covered, plus credits and premium support — for a limited number of startups we accept each quarter.",
  },
  {
    q: "Who is eligible?",
    a: "Startups founded within the last two years with fewer than 20 engineers, building with coding agents, and not already paying customers. Any stack, funded or bootstrapped.",
  },
  {
    q: "How selective is it?",
    a: "We accept a small cohort each quarter so every team gets a platform engineer's attention. Strong applications are specific about what they're building and where their platform hurts.",
  },
  {
    q: "How do I apply?",
    a: "Fill in the form above with your work email. We review weekly and reply within two business days either way.",
  },
  {
    q: "What does the program include?",
    a: "Unlimited services on Scale, usage credits, P1 support with a shared Slack channel, hands-on migration help, and preview access to new features.",
  },
  {
    q: "How long does it last?",
    a: "Six months, starting the day you onboard rather than the day you're accepted.",
  },
  {
    q: "What happens when it ends?",
    a: "You move onto standard pricing with startup terms, and we'll size the plan with you a month before the program ends. Nothing switches off without notice.",
  },
  {
    q: "I have more questions.",
    a: "Email startups@orunbase.com and a human will answer.",
  },
];

export default function StartupProgramPage() {
  return (
    <>
      <Header />

      <header className="mx-auto flex max-w-[1440px] flex-col gap-[18px] px-4 py-16 md:px-8 lg:px-14 md:py-20">
        <BackArrow />
        <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">SELECTIVE · APPLICATION ONLY</div>
        <h1 className="font-display text-[40px] font-bold leading-[1.02] tracking-[-0.025em] md:text-[60px]">
          Startup Program
        </h1>
        <p className="max-w-[46ch] text-xl leading-[1.45] text-mkt-body-soft">
          Six months on our Scale tier, fully covered — for a small number of startups we accept each quarter.
        </p>
        <p className="max-w-[72ch] text-[15.5px] leading-[1.6] text-mkt-quiet text-pretty">
          Golden paths, guardrails, and full product context for your agents from day one, with a platform
          engineer on your migration. We review every application and accept the teams we can genuinely
          accelerate. Apply with your work email.
        </p>
      </header>

      <section className="mx-auto max-w-[1440px] px-4 pb-6 md:px-8 lg:px-14">
        <div className="overflow-hidden rounded-[18px] border border-mkt-border bg-mkt-surface">
          <div className="grid border-b border-mkt-border-soft md:grid-cols-2">
            <div className="flex flex-col gap-1.5 border-b border-mkt-border-soft p-[26px] md:border-b-0 md:border-r">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">TIER</div>
              <div className="font-display text-[26px] font-bold">Scale</div>
              <div className="text-[13.5px] text-mkt-quiet">Our most complete plan, unlimited services</div>
            </div>
            <div className="flex flex-col gap-1.5 p-[26px]">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">PROGRAM LENGTH</div>
              <div className="font-display text-[26px] font-bold">6 months</div>
              <div className="text-[13.5px] text-mkt-quiet">Starts the day you onboard</div>
            </div>
          </div>
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col gap-3 border-b border-mkt-border-soft p-[26px] md:border-b-0 md:border-r">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">INCLUDED</div>
              {INCLUDED.map((item) => (
                <div key={item} className="flex items-baseline gap-2.5 text-[14.5px] text-mkt-body-soft">
                  <span className="font-mono text-xs text-mkt-accent-dark">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 p-[26px]">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-quiet">WHO WE ACCEPT</div>
              {WHO_WE_ACCEPT.map((item) => (
                <div key={item} className="flex items-baseline gap-2.5 text-[14.5px] text-mkt-body-soft">
                  <span className="font-mono text-xs text-mkt-quiet">→</span>
                  <span>{item}</span>
                </div>
              ))}
              <a
                href="https://docs.orunbase.com"
                className="mt-1 text-[13.5px] font-semibold text-mkt-accent-dark hover:text-mkt-accent"
              >
                More about our pricing →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="mx-auto max-w-[1440px] px-4 py-12 pb-20 md:px-8 lg:px-14">
        <StartupApplicationForm />
      </section>

      <section id="faq" className="border-t border-mkt-border-soft bg-mkt-bg-alt">
        <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 lg:px-14">
          <h2 className="font-display mb-8 text-[32px] font-bold tracking-[-0.02em] md:text-[38px]">
            Questions and answers
          </h2>
          <div className="flex flex-col border-t border-mkt-border-soft">
            {FAQ.map((item) => (
              <div
                key={item.q}
                className="grid gap-4 border-b border-mkt-border-soft py-[22px] md:grid-cols-[0.9fr_1.1fr] md:gap-10"
              >
                <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{item.q}</h3>
                <p className="text-[15px] leading-[1.6] text-mkt-quiet text-pretty">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
