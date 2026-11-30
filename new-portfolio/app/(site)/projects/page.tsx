import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software projects by Mahesh Bhandari — from full-stack web apps to transformers and RAG systems.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="py-10 sm:py-14">
      <h1 className="hero-title">Projects</h1>
      <p className="mt-4 max-w-[62ch] text-sm text-muted sm:text-base">
        Things I&apos;ve built while learning — web applications, backend systems and experiments in
        machine learning. Every project links to its source or live version where available.
      </p>
      <div className="mt-10">
        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
