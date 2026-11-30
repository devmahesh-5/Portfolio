import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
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
          className="shrink-0 text-[13px] text-muted transition-colors duration-150 hover:text-foreground sm:text-sm"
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
      <div className="site-container flex items-center justify-between gap-3 py-4">
        <Link
          href="/"
          className="shrink-0 text-base font-semibold tracking-tight"
          aria-label={`${siteConfig.name} — home`}
        >
          {siteConfig.initials.slice(0, -1)}
          <span className="accent">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-6"
        >
          <Suspense fallback={<StaticNavLinks />}>
            <ActiveNavLinks />
          </Suspense>
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            aria-label="Open CV (PDF)"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent sm:px-2.5 sm:text-sm"
          >
            CV
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
