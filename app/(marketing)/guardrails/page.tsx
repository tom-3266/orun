import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { BackArrow } from "@/components/marketing/back-arrow";
import { GuardrailRow } from "@/components/marketing/guardrail-row";
import { PolicyMock } from "@/components/marketing/policy-mock";

export const metadata: Metadata = {
  title: "Guardrails — Orunbase",
  description:
    "Policy as code, applied to every actor alike: agents get the same deploy rules, data boundaries and access scopes as the engineer beside them.",
  alternates: { canonical: "/guardrails" },
};

const GUARDRAIL_ROWS = [
  { label: "deploy", body: "No actor ships to production without owner review — agents included, no exceptions." },
  { label: "data", body: "PII and secrets are fenced by region and scope; agents never read raw customer data." },
  { label: "access", body: "Scopes come from the catalog: an agent on one service can't touch another's." },
  { label: "audit", body: "Every agent action is attributable and replayable: what changed, why, by whom." },
];

export default function GuardrailsPage() {
  return (
    <>
      <Header />

      <section className="bg-mkt-bg-alt">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-24 md:grid-cols-2 md:gap-14 md:px-8 lg:px-14">
          <div className="flex flex-col gap-5">
            <BackArrow />
            <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">GUARDRAILS &amp; AI SAFETY</div>
            <h2 className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-balance md:text-[42px]">
              Give agents room to run. Never room to wreck.
            </h2>
            <p className="text-[16px] leading-[1.62] text-mkt-body text-pretty md:text-[17.5px]">
              Policy as code, applied to every actor alike: agents get the same deploy rules, data boundaries
              and access scopes as the engineer beside them. Checked before anything lands, logged after.
            </p>
            <div className="flex flex-col gap-3.5">
              {GUARDRAIL_ROWS.map((row) => (
                <GuardrailRow key={row.label} {...row} />
              ))}
            </div>
          </div>
          <PolicyMock />
        </div>
      </section>

      <Footer />
    </>
  );
}
