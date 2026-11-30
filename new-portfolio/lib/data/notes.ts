export type Note = {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  createdAt: string;
  date: string;
};

type NoteRecord = {
  _id?: { toString(): string };
  slug?: string;
  title: string;
  category?: string;
  readTime?: string;
  createdAt?: string | Date;
};

// Real posts from the existing blog, used when the database is unavailable
// (for example during a static build or local development without MONGODB_URI).
const fallbackNotes: NoteRecord[] = [
  {
    _id: { toString: () => "695f9b4873fe580d69859575" },
    slug: "what-is-attention-is-all-you-need",
    title: 'what is "Attention is all you need" ?',
    category: "Other",
    readTime: "10 minutes",
    createdAt: "2026-01-08T11:55:52.421Z",
  },
  {
    _id: { toString: () => "6949751cd64389e0847fd734" },
    slug: "from-raw-text-to-llm-ready-the-ultimate-data-preprocessing-guide",
    title: "From Raw Text to LLM Ready: The Ultimate Data Preprocessing Guide",
    category: "Data Science",
    readTime: "8 minutes",
    createdAt: "2025-12-22T16:43:08.058Z",
  },
  {
    _id: { toString: () => "6945960f3653ec5cbecaca75" },
    slug: "how-does-gpt-work",
    title: "How does Gpt work?",
    category: "Other",
    readTime: "5 min",
    createdAt: "2025-12-19T18:14:39.968Z",
  },
  {
    _id: { toString: () => "694432d67410dfbf2706a8f8" },
    slug: "the-architecture-that-changed-everything-understanding-transformers-and-the-rise-of-llms",
    title: "The Architecture That Changed Everything: Understanding Transformers and the Rise of LLMs",
    category: "Other",
    readTime: "8 minutes",
    createdAt: "2025-12-18T16:59:02.106Z",
  },
  {
    _id: { toString: () => "693868a69c55996763bfd3c3" },
    slug: "navigating-llm-development-a-strategic-guide-to-pre-training-versus-fine-tuning",
    title: "Navigating LLM Development: A Strategic Guide to Pre-training versus Fine-tuning",
    category: "Other",
    readTime: "8 Minutes",
    createdAt: "2025-12-09T18:21:26.890Z",
  },
  {
    _id: { toString: () => "692d6f6efa8d1f594a06c74d" },
    slug: "git-and-github-explained-simply-a-complete-beginner-s-guide-with-examples",
    title: "Git and GitHub Explained Simply: A Complete Beginner’s Guide (With Examples)",
    category: "DevOps",
    readTime: "20 minutes",
    createdAt: "2025-12-01T10:35:26.522Z",
  },
];

function formatDate(value: string | Date | undefined) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function toNote(record: NoteRecord): Note {
  const id = record._id?.toString() ?? record.slug ?? record.title;
  return {
    id,
    slug: record.slug ?? id,
    title: record.title,
    category: record.category ?? "",
    readTime: record.readTime ?? "",
    createdAt: record.createdAt ? String(record.createdAt) : "",
    date: formatDate(record.createdAt),
  };
}

export async function getNotes(limit = 6): Promise<Note[]> {
  let records: NoteRecord[] = fallbackNotes;

  if (process.env.MONGODB_URI) {
    try {
      const [{ default: connectDB }, { default: Blog }] = await Promise.all([
        import("@/lib/db"),
        import("@/models/blogs.models"),
      ]);
      await connectDB();
      const docs = (await Blog.find({})
        .select("title slug category readTime createdAt")
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean()) as unknown as NoteRecord[];
      if (docs.length > 0) records = docs;
    } catch {
      // Keep the verified fallback list if the database cannot be reached.
    }
  }

  return records.slice(0, limit).map(toNote);
}
