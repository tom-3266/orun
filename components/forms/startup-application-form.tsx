"use client";

import { useState } from "react";

const APPLY_TO = "startups@orunbase.com";

type FieldType = "text" | "select" | "area";

type FieldSpec = {
  k: string;
  label: string;
  span: 1 | 2;
  type: FieldType;
  placeholder?: string;
  options?: string[];
};

type Group = { title: string; hint: string; keys: string[] };

const GROUPS: Group[] = [
  { title: "The company", hint: "Who you are and what you do", keys: ["startup", "website", "industry", "founded", "funding", "investor"] },
  { title: "Team & stack", hint: "How you build today", keys: ["teamSize", "location", "stack", "agents", "services", "org"] },
  { title: "Your pitch", hint: "What you're building, where it hurts", keys: ["pitch"] },
  { title: "About you", hint: "So we know who to reply to", keys: ["firstName", "lastName", "role", "email", "linkedin"] },
];

const REQUIRED = ["startup", "firstName", "email"];

const SPEC: FieldSpec[] = [
  { k: "startup", label: "Startup name", span: 1, type: "text", placeholder: "Acme, Inc." },
  { k: "website", label: "Website", span: 1, type: "text", placeholder: "https://" },
  { k: "industry", label: "Industry", span: 1, type: "text", placeholder: "Fintech, devtools, health…" },
  { k: "founded", label: "When were you founded?", span: 1, type: "text", placeholder: "e.g. March 2025" },
  { k: "funding", label: "Total funding raised", span: 1, type: "select", options: ["Bootstrapped", "Pre-seed", "Seed", "Series A", "Later"] },
  { k: "investor", label: "Partner / investor", span: 1, type: "select", options: ["None", "Accelerator", "Angel-backed", "Institutional VC", "Other"] },
  { k: "teamSize", label: "Engineering team size", span: 1, type: "select", options: ["1–3", "4–10", "11–20", "20+"] },
  { k: "location", label: "Main location", span: 1, type: "text", placeholder: "City, country" },
  { k: "stack", label: "Current stack", span: 1, type: "text", placeholder: "Lovable, Vercel, GitHub, AWS…" },
  { k: "agents", label: "Coding agents in use", span: 1, type: "text", placeholder: "Claude Code, Codex, Cursor…" },
  { k: "services", label: "Services in production (even if zero)", span: 1, type: "text", placeholder: "0" },
  { k: "org", label: "Orunbase organization slug", span: 1, type: "text", placeholder: "acme" },
  { k: "pitch", label: "Your pitch: what are you building, and where does your platform hurt? (100 words max)", span: 2, type: "area", placeholder: "Keep it short and concrete." },
  { k: "firstName", label: "First name", span: 1, type: "text", placeholder: "Priya" },
  { k: "lastName", label: "Last name", span: 1, type: "text", placeholder: "Raman" },
  { k: "role", label: "Role", span: 1, type: "text", placeholder: "Co-founder & CTO" },
  { k: "email", label: "Work email", span: 1, type: "text", placeholder: "you@yourstartup.com" },
  { k: "linkedin", label: "LinkedIn profile", span: 2, type: "text", placeholder: "https://linkedin.com/in/…" },
];

const PERSONAL_EMAIL = /@(gmail|yahoo|outlook|hotmail|icloud|proton(mail)?)\./i;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const ALL_KEYS = GROUPS.flatMap((g) => g.keys);

function specFor(k: string) {
  return SPEC.find((s) => s.k === k)!;
}

function Field({
  k,
  value,
  onChange,
}: {
  k: string;
  value: string;
  onChange: (k: string, value: string) => void;
}) {
  const spec = specFor(k);
  const required = REQUIRED.includes(k);
  const id = `f-${k}`;

  return (
    <div className={spec.span === 2 ? "col-span-2 flex flex-col gap-1.5" : "flex flex-col gap-1.5"}>
      <label htmlFor={id} className="text-[12.5px] font-semibold text-mkt-body-soft">
        {spec.label}
        {required && <span className="text-mkt-accent-dark"> *</span>}
      </label>

      {spec.type === "select" ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(k, e.target.value)}
          className="w-full rounded-[9px] border border-mkt-border bg-mkt-surface px-3.5 py-2.5 text-[14.5px] text-mkt-fg outline-none focus:border-mkt-accent-dark sm:text-[14.5px]"
        >
          <option value="">Select…</option>
          {spec.options!.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : spec.type === "area" ? (
        <>
          <textarea
            id={id}
            rows={4}
            value={value}
            placeholder={spec.placeholder}
            onChange={(e) => onChange(k, e.target.value)}
            className="w-full resize-y rounded-[9px] border border-mkt-border bg-mkt-surface px-3.5 py-2.5 text-base text-mkt-fg outline-none placeholder:text-mkt-quiet focus:border-mkt-accent-dark sm:text-[14.5px]"
          />
          <div className="text-right font-mono text-[11.5px] text-mkt-quiet">
            {value.trim() ? value.trim().split(/\s+/).length : 0} / 100 words
          </div>
        </>
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          placeholder={spec.placeholder}
          onChange={(e) => onChange(k, e.target.value)}
          className="w-full rounded-[9px] border border-mkt-border bg-mkt-surface px-3.5 py-2.5 text-base text-mkt-fg outline-none placeholder:text-mkt-quiet focus:border-mkt-accent-dark sm:text-[14.5px]"
        />
      )}
    </div>
  );
}

export function StartupApplicationForm() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [openSection, setOpenSection] = useState(0);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function setField(k: string, value: string) {
    setForm((prev) => ({ ...prev, [k]: value }));
    setError("");
  }

  function toggleSection(gi: number) {
    setOpenSection((current) => (current === gi ? -1 : gi));
  }

  function submit() {
    const email = (form.email ?? "").trim();
    const startup = (form.startup ?? "").trim();
    const firstName = (form.firstName ?? "").trim();

    if (!startup) {
      setError('Startup name is required — see "The company".');
      setOpenSection(0);
      return;
    }
    if (!firstName || !email) {
      setError('Your name and work email are required — see "About you".');
      setOpenSection(3);
      return;
    }
    if (!EMAIL.test(email) || PERSONAL_EMAIL.test(email)) {
      setError("Please apply with your work email — personal addresses aren't reviewed.");
      setOpenSection(3);
      return;
    }

    const lines = GROUPS.map(
      (g) =>
        `${g.title}\n${g.keys
          .map((k) => `  ${specFor(k).label}: ${(form[k] ?? "").trim() || "—"}`)
          .join("\n")}`
    ).join("\n\n");

    window.location.href =
      `mailto:${APPLY_TO}?subject=${encodeURIComponent(`Startup Program application — ${startup}`)}` +
      `&body=${encodeURIComponent(lines)}`;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-2.5 rounded-2xl border border-mkt-good/40 bg-mkt-good/10 p-8 px-11">
        <div className="font-display text-2xl font-bold">Application received</div>
        <div className="max-w-[60ch] text-[15.5px] leading-[1.55] text-mkt-good">
          We review applications weekly and reply within two business days, whether or not you&apos;re
          accepted this round. Watch your work inbox.
        </div>
      </div>
    );
  }

  const filledCount = ALL_KEYS.filter((k) => (form[k] ?? "").trim()).length;
  const pct = Math.round((filledCount / ALL_KEYS.length) * 100);

  return (
    <div className="overflow-hidden rounded-[20px] border border-mkt-border bg-mkt-surface shadow-[0_30px_70px_-50px_rgba(0,0,0,0.9)]">
      <div className="flex flex-col gap-[18px] border-b border-mkt-border px-10 pb-6 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em]">
              Apply to the Startup Program
            </h2>
            <p className="text-[14.5px] text-mkt-quiet">
              Four short sections. Work email only — personal addresses aren&apos;t reviewed.
            </p>
          </div>
          <div className="flex items-baseline gap-2">
            <div className="font-display text-[28px] font-bold text-mkt-accent-dark">{pct}%</div>
            <div className="text-[12.5px] text-mkt-quiet">complete</div>
          </div>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-mkt-border">
          <div
            className="h-full rounded-full bg-mkt-accent-dark transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {GROUPS.map((group, gi) => {
        const done = group.keys.filter((k) => (form[k] ?? "").trim()).length;
        const complete = done === group.keys.length;
        const open = openSection === gi;

        return (
          <div key={group.title} className={`border-b border-mkt-border ${open ? "bg-mkt-surface-2" : ""}`}>
            <div
              role="button"
              tabIndex={0}
              aria-expanded={open}
              onClick={() => toggleSection(gi)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleSection(gi);
                }
              }}
              className="flex cursor-pointer items-center gap-[18px] px-6 px-10 py-[22px] hover:bg-mkt-surface-2"
            >
              <div
                className={`grid h-[26px] w-[26px] flex-shrink-0 place-items-center rounded-full border font-mono text-[11.5px] font-semibold ${
                  complete
                    ? "border-mkt-good bg-mkt-good/15 text-mkt-good"
                    : open
                      ? "border-mkt-accent-dark text-mkt-accent-dark"
                      : "border-mkt-border text-mkt-quiet"
                }`}
              >
                {complete ? "✓" : gi + 1}
              </div>
              <div className="flex flex-1 flex-col gap-0.5">
                <div className="text-[16.5px] font-semibold tracking-[-0.01em]">{group.title}</div>
                <div className="text-[13px] text-mkt-quiet">{group.hint}</div>
              </div>
              <div className={`font-mono text-[11.5px] ${complete ? "text-mkt-good" : "text-mkt-quiet"}`}>
                {done}/{group.keys.length}
              </div>
              <div className="w-3.5 text-center text-[13px] text-mkt-quiet">{open ? "–" : "+"}</div>
            </div>

            {open && (
              <div className="px-10 pb-[30px] pt-1">
                <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
                  {group.keys.map((k) => (
                    <Field key={k} k={k} value={form[k] ?? ""} onChange={setField} />
                  ))}
                </div>
                {gi < GROUPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setOpenSection(gi + 1)}
                    className="mt-[22px] w-full rounded-[10px] border border-mkt-border px-[22px] py-2.5 text-[14.5px] font-semibold text-mkt-body-soft hover:border-mkt-accent-dark sm:w-auto"
                  >
                    Continue →
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div className="flex flex-col gap-4 px-10 pb-8 pt-7">
        {error && <div className="text-sm text-mkt-danger">{error}</div>}
        <div className="flex flex-wrap items-center gap-[18px]">
          <button
            type="button"
            onClick={submit}
            className="w-full rounded-[11px] bg-mkt-fg px-[30px] py-3.5 text-[15.5px] font-bold text-mkt-bg hover:opacity-90 sm:w-auto"
          >
            Apply now
          </button>
          <div className="max-w-[56ch] text-[12.5px] text-mkt-quiet">
            Applying doesn&apos;t guarantee a place. By applying you agree to the program terms.
          </div>
        </div>
      </div>
    </div>
  );
}
