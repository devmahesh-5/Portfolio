import type { Metadata } from "next";
import { ReduxProvider } from "@/app/Providers";
import Link from "next/link";
import { NoteList } from "@/components/note-list";
import { NewPostLink } from "@/components/new-post-link";
import { SiteShell } from "@/components/site-shell";
import { getNotes } from "@/lib/data/notes";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog archive",
  description: "All posts by Mahesh Bhandari. Also available as notes.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsPage() {
  const notes = await getNotes(20);

  return (
    <SiteShell>
      <ReduxProvider>
        <div className="py-10 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="hero-title">Blog</h1>
            <NewPostLink />
          </div>
          <p className="mt-4 text-sm text-muted sm:text-base">
            The full archive. The same posts are listed under{" "}
            <Link href="/notes" className="underline-link text-accent">
              Notes
            </Link>
            .
          </p>
          <div className="mt-10">
            <NoteList notes={notes} />
          </div>
        </div>
      </ReduxProvider>
    </SiteShell>
  );
}
