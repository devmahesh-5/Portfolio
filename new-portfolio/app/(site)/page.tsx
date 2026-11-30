import Image from "next/image";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { NoteList } from "@/components/note-list";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { certifications, siteConfig } from "@/lib/data/site";
import { featuredProjects } from "@/lib/data/projects";
import { getNotes } from "@/lib/data/notes";

const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: Linkedin,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
];

export default async function HomePage() {
  const notes = await getNotes(3);

  return (
    <div className="py-10 sm:py-14">
      <section aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="hero-title">
          {siteConfig.name}
        </h1>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted sm:text-lg">
          <span>{siteConfig.title}</span>
          <span aria-hidden="true" className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5 text-sm">
            <MapPin size={14} aria-hidden="true" />
            {siteConfig.location}
          </span>
        </p>

        <p className="mt-6 max-w-[62ch] text-base">
          {siteConfig.description}{" "}
          <span className="text-muted">
            Interested in cloud engineering, distributed systems, software development, and applied AI.
          </span>
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className="underline-link inline-flex items-center gap-1.5 text-accent"
          >
            <FileText size={15} aria-hidden="true" />
            Resume
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="underline-link inline-flex items-center gap-1.5 text-muted hover:text-accent"
            >
              <Icon size={15} aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </section>

      <Section
        id="projects"
        title="Selected projects"
        action={{ label: "All projects", href: "/projects" }}
      >
        <ProjectList projects={featuredProjects} />
      </Section>

      <Section id="certifications" title="Certifications">
        <div>
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-b-0"
            >
              <div className="min-w-0">
                {cert.href ? (
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium hover:text-accent"
                  >
                    {cert.title}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <h3 className="text-sm font-medium">{cert.title}</h3>
                )}
                <p className="meta mt-1">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ""}
                </p>
              </div>
              {cert.image && (
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${cert.title} image`}
                  className="shrink-0 rounded-md border border-border p-1 transition-colors duration-150 hover:border-accent"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    width={128}
                    height={80}
                    className="h-14 w-22 rounded object-contain sm:h-16 sm:w-28"
                  />
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="About" action={{ label: "More", href: "/about" }}>
        <p className="max-w-[65ch] text-sm sm:text-base">
          I&apos;m a Computer Engineering student at Pulchowk Engineering Campus, currently in my
          sixth semester. Most of what I build spans full-stack applications, APIs, cloud
          infrastructure, and applied AI — from transformers to retrieval-augmented systems.
        </p>
      </Section>

      <Section
        id="notes"
        title="Notes"
        action={{ label: "All notes", href: "/notes" }}
      >
        <NoteList notes={notes} />
      </Section>
    </div>
  );
}
