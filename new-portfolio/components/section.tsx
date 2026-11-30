import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Section({
  id,
  title,
  action,
  children,
}: {
  id?: string;
  title: string;
  action?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="section-title">{title}</h2>
        {action && (
          <Link href={action.href} className="arrow-link meta transition-colors duration-150 hover:text-accent">
            {action.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
