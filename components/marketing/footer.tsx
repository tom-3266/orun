import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

const COLUMNS = [
  {
    heading: "PRODUCT",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/guardrails", label: "Guardrails" },
      { href: "/startup-program", label: "Startup Program" },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      { href: "https://docs.orunbase.com", label: "Docs" },
      { href: "https://docs.orunbase.com", label: "Migration guide" },
      { href: "#", label: "Blog" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { href: "#", label: "Terms" },
      { href: "#", label: "Privacy" },
    ],
  },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  const classes = "text-mkt-body-soft hover:text-mkt-fg transition-colors";
  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-mkt-bg-footer text-mkt-quiet">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-start justify-between gap-10 px-4 py-14 md:px-8 lg:px-14">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <BrandMark size={27} />
            <span className="font-display text-base font-bold text-mkt-fg">orunbase</span>
          </div>
          <div className="text-[13px]">The agentic developer portal.</div>
        </div>

        <div className="flex flex-wrap gap-16 text-[13.5px]">
          {COLUMNS.map((column) => (
            <div key={column.heading} className="flex flex-col gap-2.5">
              <div className="font-mono text-[11px] tracking-[0.1em] text-mkt-stone">{column.heading}</div>
              {column.links.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-4 pb-8 text-[12.5px] text-mkt-stone md:px-8 lg:px-14">© 2026 Orunbase, Inc.</div>
    </footer>
  );
}
