import Link from "next/link";
import { Suspense } from "react";
import { ActiveNavLinks } from "@/components/active-nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { navLinks, siteConfig } from "@/lib/data/site";

function StaticNavLinks() {
  return (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="shrink-0 text-sm text-muted transition-colors duration-150 hover:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="site-container flex flex-wrap items-center justify-between gap-y-1 py-4 sm:flex-nowrap">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight"
          aria-label={`${siteConfig.name} — home`}
        >
          {siteConfig.initials.slice(0, -1)}
          <span className="accent">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto pb-1 sm:order-none sm:w-auto sm:gap-6 sm:overflow-visible sm:pb-0"
        >
          <Suspense fallback={<StaticNavLinks />}>
            <ActiveNavLinks />
          </Suspense>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
