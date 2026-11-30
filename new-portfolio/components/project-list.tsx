import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data/projects";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div>
      {projects.map((project) => (
        <article
          key={project.slug}
          className="group flex items-start justify-between gap-5 border-b border-border py-5"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Link
                href={`/projects/${project.slug}`}
                className="text-base font-medium tracking-tight transition-colors duration-150 hover:text-accent"
              >
                {project.title}
              </Link>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </div>

            <p className="mt-1.5 text-sm text-muted">{project.description}</p>

            <p className="meta mt-2.5">{project.tech.join(" · ")}</p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-link inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent"
                >
                  <Github size={13} aria-hidden="true" /> Source
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-link inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent"
                >
                  <ExternalLink size={13} aria-hidden="true" /> Live
                </a>
              )}
            </div>
          </div>

          {project.image && (
            <Image
              src={project.image}
              alt=""
              width={120}
              height={76}
              className="mt-0.5 hidden h-[76px] w-[120px] shrink-0 rounded-md border border-border object-cover sm:block"
            />
          )}
        </article>
      ))}
    </div>
  );
}
