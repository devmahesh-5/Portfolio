import type { MetadataRoute } from "next";
import { getNotes } from "@/lib/data/notes";
import { projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/data/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await getNotes(20);
  const lastModified = new Date();

  const staticRoutes = ["/", "/about", "/projects", "/notes"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const noteRoutes = notes.map((note) => ({
    url: `${siteConfig.url}/notes/${encodeURIComponent(note.slug)}`,
    lastModified: new Date(note.createdAt || lastModified),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
