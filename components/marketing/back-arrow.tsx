import Link from "next/link";

export function BackArrow() {
  return (
    <Link
      href="/"
      aria-label="Back to home"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-mkt-border text-mkt-fg hover:bg-mkt-surface-2 transition-colors"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
    </Link>
  );
}
