import type { Metadata } from "next";
import { NoteList } from "@/components/note-list";
import { getNotes } from "@/lib/data/notes";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Notes",
  description: "Technical notes and writing by Mahesh Bhandari on software, LLMs, DevOps and things I'm learning.",
  alternates: { canonical: "/notes" },
};

export default async function NotesPage() {
  const notes = await getNotes(20);

  return (
    <div className="py-10 sm:py-14">
      <h1 className="hero-title">Notes</h1>
      <p className="mt-4 max-w-[62ch] text-sm text-muted sm:text-base">
        Short write-ups and guides from things I&apos;ve been working through — mostly software
        development, LLMs and DevOps.
      </p>
      <div className="mt-10">
        <NoteList notes={notes} />
      </div>
    </div>
  );
}
