import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { getProject, projects } from "@/lib/data/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="py-10 sm:py-14">
      <Link href="/projects" className="arrow-link text-sm text-muted hover:text-accent">
        <ArrowLeft size={15} aria-hidden="true" />
        Projects
      </Link>

      <p className="meta mt-8">
        {project.year ? `${project.year} · ` : ""}
        {project.tech.join(" · ")}
      </p>
      <h1 className="mt-3 text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
        {project.title}
      </h1>
      <p className="mt-4 max-w-[65ch] text-base text-muted">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="underline-link inline-flex items-center gap-1.5 text-muted hover:text-accent"
          >
            <Github size={15} aria-hidden="true" /> Source
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="underline-link inline-flex items-center gap-1.5 text-muted hover:text-accent"
          >
            <ExternalLink size={15} aria-hidden="true" /> Live demo
          </a>
        )}
      </div>

      {project.image && (
        <Image
          src={project.image}
          alt=""
          width={800}
          height={420}
          className="mt-8 aspect-[2/1] w-full rounded-lg border border-border object-cover"
          priority
        />
      )}

      <div className="mt-12 space-y-9">
        <section>
          <h2 className="section-title">Problem</h2>
          <p className="max-w-[65ch] text-sm sm:text-base">{project.detail.problem}</p>
        </section>

        <section>
          <h2 className="section-title">Solution</h2>
          <p className="max-w-[65ch] text-sm sm:text-base">{project.detail.solution}</p>
        </section>

        <section>
          <h2 className="section-title">Architecture</h2>
          <ul className="ml-5 list-disc space-y-1 text-sm text-muted marker:text-muted">
            {project.detail.architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="section-title">Implementation details</h2>
          <ul className="ml-5 list-disc space-y-1 text-sm text-muted marker:text-muted">
            {project.detail.implementation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
