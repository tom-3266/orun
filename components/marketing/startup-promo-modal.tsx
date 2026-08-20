"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const STORAGE_KEY = "orunbase-seen-startup-promo";

export function StartupPromoModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/startup-program") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(true);
  }, [pathname]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Orunbase Startup Program"
        className="relative w-full max-w-[420px] rounded-2xl border border-mkt-border bg-mkt-surface p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Dismiss"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-mkt-quiet transition-colors hover:bg-mkt-surface-2 hover:text-mkt-fg"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        <Link href="/startup-program" onClick={() => setOpen(false)} className="flex flex-col gap-3.5">
          <span className="font-mono text-[11px] tracking-[0.08em] text-mkt-accent">NEW · APPLICATIONS OPEN</span>
          <h2 className="font-display text-[22px] font-bold leading-[1.15] tracking-[-0.01em] text-mkt-fg">
            The Orunbase Startup Program
          </h2>
          <p className="text-[14.5px] leading-[1.55] text-mkt-body-soft">
            Six months on our Scale tier, fully covered — for a limited cohort we accept each quarter.
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-mkt-accent-dark hover:text-mkt-accent">
            Apply now →
          </span>
        </Link>
      </div>
    </div>
  );
}
