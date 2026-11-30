"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data/site";

export function ActiveNavLinks() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/notes") {
      return pathname.startsWith("/notes") || pathname.startsWith("/blogs");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      {navLinks.map((link) => {
        const active = isActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 text-[13px] transition-colors duration-150 hover:text-foreground sm:text-sm ${
              active ? "accent font-medium" : "text-muted"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
