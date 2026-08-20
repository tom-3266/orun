import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { BackArrow } from "@/components/marketing/back-arrow";
import { FeatureCard } from "@/components/marketing/feature-card";

export const metadata: Metadata = {
  title: "Platform — Orunbase",
  description:
    "Everything your engineering org runs on: product context, golden paths, a guardrails engine, fewer agent mistakes, and living docs.",
  alternates: { canonical: "/platform" },
};

const FEATURES = [
  {
    span: 3 as const,
    kicker: "PRODUCT CONTEXT",
    title: "Your context, pulled into every session",
    body: "Services, owners, dependencies, decisions and docs flow to agents automatically. Every session starts knowing your system.",
  },
  {
    span: 3 as const,
    kicker: "GOLDEN PATHS",
    title: "Ship on rails, not from scratch",
    body: "Templates for services, jobs and frontends with CI, observability, security review and deploys included. Idea to staging in minutes, already compliant.",
  },
  {
    span: 2 as const,
    kicker: "GUARDRAILS ENGINE",
    title: "Policy as code, enforced everywhere",
    body: "Deploy rules, data boundaries, access scopes — declared once, applied to every human and agent action, fully audited.",
  },
  {
    span: 2 as const,
    kicker: "FEWER MISTAKES",
    title: "Agents that stay on the rails",
    body: "Grounded agents deviate less: changes fit your architecture, respect ownership, and pass policy the first time.",
  },
  {
    span: 2 as const,
    kicker: "LIVING DOCS",
    title: "Documentation that writes itself",
    body: "Docs generated from the work, not written after it — so they stay current.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <Header />

      <section className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 lg:px-14">
        <div className="mb-12 flex flex-col gap-3.5">
          <BackArrow />
          <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">THE PLATFORM</div>
          <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] md:text-[44px]">
            Everything your engineering org runs on
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-6">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
