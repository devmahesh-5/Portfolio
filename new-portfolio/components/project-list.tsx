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
          className="flex items-start justify-between gap-5 border-b border-border py-5 last:border-b-0"
        >
          <div className="min-w-0">
            <Link
              href={`/projects/${project.slug}`}
              className="group/title inline-flex items-center gap-2 text-base font-medium tracking-tight transition-colors duration-150 hover:text-accent"
            >
              <span>{project.title}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="shrink-0 text-muted transition-transform duration-150 group-hover/title:translate-x-0.5 group-hover/title:text-accent"
              />
            </Link>

            <p className="mt-1.5 text-sm text-muted">{project.description}</p>

            <p className="meta mt-2.5">{project.tech.join(" · ")}</p>

            {(project.github || project.live) && (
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
            )}
          </div>

          {project.image && (
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View ${project.title} details`}
              className="mt-0.5 hidden shrink-0 overflow-hidden rounded-md border border-border transition-colors duration-150 hover:border-accent sm:block"
            >
              <Image
                src={project.image}
                alt=""
                width={120}
                height={76}
                className="h-[76px] w-[120px] object-cover"
              />
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
