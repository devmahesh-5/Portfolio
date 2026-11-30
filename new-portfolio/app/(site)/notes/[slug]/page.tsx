import type { Metadata } from "next";
import { ReduxProvider } from "@/app/Providers";
import { BlogPostView } from "@/components/blog-post-view";
import { getNotes } from "@/lib/data/notes";

type NotePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const notes = await getNotes(20);
  const note = notes.find((item) => item.slug === slug || item.id === slug);

  if (!note) {
    return { title: "Note not found", robots: { index: false, follow: true } };
  }

  return {
    title: note.title,
    description: `${note.title} — a note by Mahesh Bhandari${note.category ? ` in ${note.category}` : ""}.`,
    alternates: { canonical: `/notes/${encodeURIComponent(note.slug)}` },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  return (
    <ReduxProvider>
      <BlogPostView key={slug} id={slug} />
    </ReduxProvider>
  );
}
