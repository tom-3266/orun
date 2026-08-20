const SECTIONS = [
  { href: "#phases", label: "Phases" },
  { href: "#components", label: "Components" },
  { href: "#checks", label: "Checks" },
  { href: "#pipeline", label: "Pipeline" },
  { href: "#guardrails", label: "Guardrails" },
];

export function JumpNav() {
  return (
    <nav className="sticky top-14 z-40 -mx-4 flex gap-5 overflow-x-auto border-b border-mkt-border bg-mkt-bg/95 px-4 py-3 backdrop-blur md:mx-0 md:rounded-full md:border md:px-2">
      {SECTIONS.map((s) => (
        <a
          key={s.href}
          href={s.href}
          className="whitespace-nowrap px-2 py-1 text-[13.5px] font-medium text-mkt-quiet hover:text-mkt-fg transition-colors"
        >
          {s.label}
        </a>
      ))}
    </nav>
  );
}
