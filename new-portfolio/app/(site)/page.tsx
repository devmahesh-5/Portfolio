import Image from "next/image";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { NoteList } from "@/components/note-list";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import {
  certifications,
  exploring,
  siteConfig,
  skillGroups,
} from "@/lib/data/site";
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
       

        <h1 id="hero-heading" className="hero-title mt-5">
          {siteConfig.name}
        </h1>
        <p className="meta mt-2">Build. Learn. Explore.</p>
        <p className="mt-3 text-base text-muted sm:text-lg">{siteConfig.title}</p>

        <p className="mt-6 max-w-[62ch] text-base">{siteConfig.description}</p>
        <p className="meta mt-3">
          Interested in cloud engineering, distributed systems, software development and applied AI.
        </p>
        <p className="meta mt-3 inline-flex items-center gap-1.5">
          <MapPin size={13} aria-hidden="true" />
          {siteConfig.location}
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
              className="flex items-start justify-between gap-4 border-b border-border py-4"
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
                  className="group shrink-0 rounded-md border border-border p-1 transition-colors duration-150 hover:border-accent"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    width={160}
                    height={110}
                    className="h-16 w-24 rounded object-contain sm:h-20 sm:w-32"
                  />
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="About" action={{ label: "More", href: "/about" }}>
        <div className="max-w-[65ch] space-y-3 text-sm sm:text-base">
          <p>
            I&apos;m a Computer Engineering student at Pulchowk Engineering Campus, currently in my
            sixth semester. I started with frontend work and moved into full-stack development, so
            most of what I build touches APIs, databases and deployment.
          </p>
          <p>
            Lately I&apos;ve been focused on cloud computing and distributed systems — how services
            are structured, deployed and kept reliable. I&apos;m also working through applied AI,
            especially transformers and retrieval-based systems.
          </p>
        </div>
      </Section>

      <Section id="skills" title="Technical skills">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium">{group.title}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="exploring" title="Currently exploring">
        <p className="meta">
          {exploring.map((item, index) => (
            <span key={item}>
              {index > 0 && <span className="mx-2 text-border">/</span>}
              {item}
            </span>
          ))}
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
