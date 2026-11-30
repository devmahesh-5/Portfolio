import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Note } from "@/lib/data/notes";

export function NoteList({ notes }: { notes: Note[] }) {
  if (notes.length === 0) {
    return <p className="text-sm text-muted">No notes published yet.</p>;
  }

  return (
    <div>
      {notes.map((note) => (
        <Link
          key={note.id}
          href={`/notes/${encodeURIComponent(note.slug)}`}
          className="group flex items-start justify-between gap-6 border-b border-border py-4 last:border-b-0"
        >
          <div className="min-w-0">
            <p className="meta">
              {note.date}
              {note.category ? ` · ${note.category}` : ""}
              {note.readTime ? ` · ${note.readTime}` : ""}
            </p>
            <h3 className="mt-1 text-[15px] font-medium leading-snug transition-colors duration-150 group-hover:text-accent">
              {note.title}
            </h3>
          </div>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </Link>
      ))}
    </div>
  );
}
