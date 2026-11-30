import { siteConfig } from "@/lib/data/site";

export function SiteFooter() {
  return (
    <footer className="site-container mt-8 border-t border-border py-8">
      <div className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="underline-link">GitHub</a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="underline-link">LinkedIn</a>
          <a href={`mailto:${siteConfig.email}`} className="underline-link">Email</a>
        </nav>
      </div>
    </footer>
  );
}
