import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "bright" | "ghost" | "ghost-cta" | "pill";

const VARIANT_CLASSES: Record<Variant, string> = {
  bright:
    "bg-mkt-fg text-mkt-bg font-bold text-base rounded-xl px-[26px] py-3.5 hover:brightness-[1.06]",
  ghost:
    "border-[1.5px] border-mkt-border bg-mkt-surface text-mkt-body-soft font-semibold text-base rounded-xl px-6 py-[13px] hover:border-mkt-accent-dark",
  "ghost-cta":
    "border-[1.5px] border-mkt-border text-mkt-fg font-semibold text-base rounded-xl px-[26px] py-3.5 hover:border-mkt-accent-dark",
  pill:
    "bg-mkt-fg text-mkt-bg font-semibold text-[14.5px] rounded-[10px] px-4 py-[11px] hover:opacity-90 whitespace-nowrap",
};

export function Button({
  href,
  variant = "bright",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  const classes = `inline-flex items-center justify-center gap-2 transition ${VARIANT_CLASSES[variant]} ${className}`;
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
