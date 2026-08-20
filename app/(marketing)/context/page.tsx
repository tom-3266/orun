import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import { BackArrow } from "@/components/marketing/back-arrow";
import { ContextRow } from "@/components/marketing/context-row";

export const metadata: Metadata = {
  title: "Context — Orunbase",
  description:
    "Services, owners, dependencies, decisions and policies pulled into every agent session — so agents work inside your rails instead of guessing around them.",
  alternates: { canonical: "/context" },
};

const CONTEXT_ROWS = [
  { label: "services", body: "What exists, what it does, and what calls it — with live dependencies." },
  { label: "ownership", body: "Who owns each system, and who must review a change to it." },
  { label: "decisions", body: "The architectural choices already made, so agents don't relitigate them." },
  { label: "policies", body: "The guardrails that apply here, before a line of code is written." },
  { label: "history", body: "Past sessions and incidents on this service, carried forward." },
];

export default function ContextPage() {
  return (
    <>
      <Header />

      <section className="border-b border-mkt-border-soft">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 md:grid-cols-2 md:px-8 lg:px-14 md:py-24">
          <div className="flex flex-col gap-5">
            <BackArrow />
            <div className="font-mono text-xs tracking-[0.12em] text-mkt-stone">CONTEXT</div>
            <h2 className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-balance md:text-[42px]">
              Full context in. Fewer mistakes out.
            </h2>
            <div className="flex flex-col gap-[18px] text-[16px] leading-[1.62] text-mkt-body text-pretty md:text-[17.5px]">
              <p>
                Agents don&apos;t fail at writing code. They fail because nothing told them what your system
                expects — who owns the upstream service, what depends on it, which decisions are settled. So
                they ship confident changes that pass CI and break production.
              </p>
              <p>
                Orunbase pulls your context into every session — services, owners, dependencies, decisions,
                docs, policies. Agents work inside your rails instead of guessing around them.
              </p>
              <p className="font-medium text-mkt-fg">
                Less deviation, fewer retries, fewer incidents — and context that compounds with every
                session.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-mkt-stone">
              CONTEXT PULLED INTO THIS SESSION
            </div>
            {CONTEXT_ROWS.map((row) => (
              <ContextRow key={row.label} {...row} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
