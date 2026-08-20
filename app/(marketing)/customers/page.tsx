import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { BackArrow } from "@/components/marketing/back-arrow";
import { LeadTestimonialCard, TestimonialCard } from "@/components/marketing/testimonial-card";
import { StatRow } from "@/components/marketing/stat-row";

export const metadata: Metadata = {
  title: "Customers — Orunbase",
  description:
    "Weeks of platform work, done before lunch — hear from the teams running on Orunbase.",
  alternates: { canonical: "/customers" },
};

const TESTIMONIALS = [
  {
    quote:
      "We migrated a vibe-coded MVP off Lovable and got the pipelines and guardrails of a top SaaS company in a day. No rewrite.",
    name: "Jonas Berg",
    role: "CTO, Fairhold (proptech, seed)",
  },
  {
    quote:
      "We never hired DevOps. Within a week we had a standardized platform with every guardrail set — and it holds as we grow.",
    name: "Amara Diallo",
    role: "Founding engineer, Kestrel Health",
  },
  {
    quote: "Our platform setup was a mess. Now we run a cleaner platform than my last company, with half the people maintaining it.",
    name: "Tom Ricci",
    role: "VP Engineering, Loop Logistics (Series A)",
  },
  {
    quote:
      "We turned an idea into a shipping SaaS product in a week on the Orunbase baseline — with the platform discipline of a top-100 company from day one.",
    name: "Elena Voss",
    role: "VP Platform Engineering, Meridian Systems",
  },
];

const STATS = [
  { value: "1 week", label: "median time from signup to production" },
  { value: "6 months", label: "of platform bootstrapping replaced on day one" },
  { value: "½", label: "the platform headcount to run world-class rails" },
];

export default function CustomersPage() {
  return (
    <>
      <Header />

      <section className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 lg:px-14">
        <div className="mb-12 flex flex-col gap-3.5">
          <BackArrow />
          <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">FROM OUR CUSTOMERS</div>
          <h2 className="font-display max-w-[20ch] text-[32px] font-bold tracking-[-0.02em] text-balance md:text-[44px]">
            Weeks of platform work. Done before lunch.
          </h2>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          <LeadTestimonialCard
            quote="We were in production within a week — every developer onboarded and shipping. Six months of bootstrapping, delivered on day one."
            name="Priya Raman"
            role="Co-founder & CTO, Ledgerline (fintech, seed)"
          />
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
        <StatRow stats={STATS} />
      </section>

      <Footer />
    </>
  );
}
