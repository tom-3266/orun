"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { StartupPromoModal } from "./startup-promo-modal";
import { ThemeToggle } from "./theme-toggle";
import { useDismissibleMenu } from "./use-dismissible-menu";

const NAV_LINKS = [
  { href: "/baselines", label: "Baselines" },
  { href: "/context", label: "Context" },
  { href: "/platform", label: "Platform" },
  { href: "/guardrails", label: "Guardrails" },
  { href: "/startup-program", label: "Startup Program" },
  { href: "https://docs.orunbase.com", label: "Docs" },
];

function isActiveHref(pathname: string, href: string) {
  if (href.startsWith("http")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  label,
  active = false,
  className = "",
}: {
  href: string;
  label: string;
  active?: boolean;
  className?: string;
}) {
  const classes = `transition-colors ${active ? "font-semibold text-mkt-fg" : "text-mkt-body-soft hover:text-mkt-fg"} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-current={active ? "page" : undefined}>
      {label}
    </Link>
  );
}

export function Header() {
  const [isSmall, setIsSmall] = useState(false);
  const menuRef = useDismissibleMenu();
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    let small = false;

    function sample() {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop;
      if (!small && y > 60) {
        small = true;
        setIsSmall(true);
      } else if (small && y < 20) {
        small = false;
        setIsSmall(false);
      }
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(sample);
      }
    }

    sample();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 bg-mkt-bg transition-shadow duration-200 ${
        isSmall ? "shadow-[0_10px_30px_-22px_rgba(0,0,0,0.9)]" : ""
      }`}
    >
      <StartupPromoModal />

      <nav
        className={`relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 border-b border-mkt-border-soft px-4 transition-[padding] duration-200 md:px-8 lg:px-14 ${
          isSmall ? "py-2.5" : "py-[22px]"
        }`}
      >
        <Link href="/" aria-label="Orunbase home" className="flex items-center gap-2.5 py-1.5 text-mkt-fg">
          <BrandMark size={isSmall ? 25 : 31} className="transition-all duration-200" />
          <span
            className={`font-display font-bold tracking-[-0.01em] transition-all duration-200 ${
              isSmall ? "text-[16.5px]" : "text-[19px]"
            }`}
          >
            orunbase
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} {...link} active={isActiveHref(pathname, link.href)} />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle className="hidden lg:grid" />
          <a
            id="signin-link"
            href="https://app.orunbase.com/login"
            className="hidden text-[14.5px] font-semibold text-mkt-fg hover:text-mkt-accent-dark lg:inline"
          >
            Sign in
          </a>

          <details ref={menuRef} className="group relative lg:hidden">
            <summary
              aria-label="Menu"
              role="button"
              className="grid h-11 w-11 -mr-1.5 cursor-pointer list-none place-items-center rounded-[10px] text-mkt-fg group-open:bg-mkt-surface-2 [&::-webkit-details-marker]:hidden"
            >
              <svg
                className="group-open:hidden"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <svg
                className="hidden group-open:block"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full z-[60] flex max-h-[calc(100dvh-96px)] w-[min(320px,90vw)] flex-col overflow-y-auto rounded-2xl border border-mkt-border-soft bg-mkt-bg-alt px-5 pb-4 pt-1 text-base font-medium shadow-[0_24px_40px_-28px_rgba(0,0,0,0.9)]">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  {...link}
                  active={isActiveHref(pathname, link.href)}
                  className="border-b border-mkt-border-soft py-[15px] last:border-none"
                />
              ))}
              <a
                id="signin-link-m"
                href="https://app.orunbase.com/login"
                className="border-b border-mkt-border-soft py-[15px] text-base font-medium text-mkt-body-soft"
              >
                Sign in
              </a>
              <div className="flex items-center justify-between py-[15px] text-base font-medium text-mkt-body-soft">
                Theme
                <ThemeToggle />
              </div>
            </div>
          </details>
        </div>
      </nav>
    </div>
  );
}
