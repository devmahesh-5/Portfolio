export type Project = {
  slug: string;
  title: string;
  description: string;
  year: string;
  tech: string[];
  image?: string;
  github?: string;
  live?: string;
  detail: {
    problem: string;
    solution: string;
    architecture: string[];
    implementation: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "gpt-2-transformer-from-scratch",
    title: "GPT-2 Transformer — From Scratch",
    description:
      "A 355M-parameter Transformer built from the ground up to understand how language models work.",
    year: "2025",
    tech: ["Python", "PyTorch", "LLM"],
    github: "https://github.com/devmahesh-5/GenAI/tree/main/Foundational-Model",
    detail: {
      problem:
        "Understand the internals of large language models instead of treating them as black boxes.",
      solution:
        "Implemented a 355M-parameter Transformer from scratch, following “Attention is All You Need” without pre-built LLM libraries.",
      architecture: [
        "Decoder-only Transformer",
        "Multi-head self-attention",
        "Positional encoding",
        "Layer normalization",
      ],
      implementation: [
        "Built attention, positional encoding and normalization directly in PyTorch.",
        "Assembled the full 355M-parameter model from the underlying components.",
      ],
    },
  },
  {
    slug: "youtube-video-chat-rag",
    title: "YouTube Video Chat — RAG Q&A System",
    description:
      "Ask questions over any public YouTube video using retrieval-augmented generation on its transcript.",
    year: "2025",
    tech: ["Python", "LangChain", "Vector DB"],
    github: "https://github.com/devmahesh-5/GenAI/tree/main/RAG",
    detail: {
      problem:
        "Finding a specific answer in a long video is slow, and plain keyword search loses the surrounding context.",
      solution:
        "Built an end-to-end RAG pipeline that ingests YouTube transcripts and enables natural-language Q&A over the video content.",
      architecture: [
        "Transcript ingestion",
        "Chunking and embeddings",
        "Vector store retrieval",
        "Conversational Q&A layer",
      ],
      implementation: [
        "Works on any public YouTube video with no manual labeling or preprocessing.",
        "Handles multi-turn conversational queries with retrieved context, reducing irrelevant answers compared to naive keyword search.",
      ],
    },
  },
  {
    slug: "sikshya-kendra",
    title: "Sikshya Kendra",
    description:
      "An EdTech platform with online courses, live classes and in-app tutoring, delivered for a paying client.",
    year: "2025",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/devmahesh-5/Sikshya-Kendra",
    image: "/sk.png",
    live: "https://handwriting-training-center.vercel.app/",
    detail: {
      problem:
        "Students needed one place to discover courses, join live classes and get tutoring across subjects.",
      solution:
        "Delivered a full educational platform for a paying client and maintained it end-to-end through feedback rounds and iterative updates.",
      architecture: ["React client", "Node.js services", "MongoDB", "Course discovery and resource hub"],
      implementation: [
        "Built course discovery and resource hub flows to reduce time-to-enrollment.",
        "Supported online courses, live classes and in-app tutoring.",
      ],
    },
  },
  {
    slug: "room-bazar",
    title: "Room-Bazar",
    description:
      "A room rental marketplace for Kathmandu and Pokhara with search, messaging and JWT-based auth.",
    year: "2024",
    tech: ["Next.js", "MongoDB", "JWT", "Tailwind CSS"],
    image: "/room-bazar.png",
    github: "https://github.com/devmahesh-5/Room-Bazar",
    live: "https://room-bazar.vercel.app/",
    detail: {
      problem:
        "Finding a room in Kathmandu and Pokhara was largely offline and driven by word-of-mouth.",
      solution:
        "Built a full-stack marketplace where tenants and landlords can search listings, book rooms and message each other.",
      architecture: [
        "Next.js / React client",
        "Node.js / Express API",
        "MongoDB",
        "JWT cookie authentication",
        "Booking and messaging",
      ],
      implementation: [
        "Implemented JWT-based cookie authentication and instant messaging between tenants and landlords.",
        "Added price, location and amenity filters with live updates to the room-search experience.",
      ],
    },
  },
  {
    slug: "tweet-tube",
    title: "Tweet-Tube",
    description:
      "A unified REST API combining Twitter-style posts with YouTube-style video metadata.",
    year: "2024",
    tech: ["Express", "MongoDB", "Postman"],
    github: "https://github.com/devmahesh-5/TweetTube",
    detail: {
      problem:
        "Two very different content models needed to be exposed through one consistent API.",
      solution:
        "Engineered a RESTful backend combining short posts and video metadata into a single documented API.",
      architecture: ["Express.js", "MongoDB", "30+ REST endpoints", "Postman documentation"],
      implementation: [
        "Designed endpoints for both post-style and video-style resources.",
        "Published a Postman collection covering happy-path and edge-case scenarios.",
      ],
    },
  },
  {
    slug: "mahesh-keep",
    title: "Mahesh'Keep",
    description: "A note-taking app with rich-text formatting and browser-based persistence.",
    year: "",
    tech: ["React", "JavaScript", "Local Storage"],
    image: "/note.png",
    github: "https://github.com/devmahesh-5/Note",
    live: "https://devmahesh-5.github.io/Note/",
    detail: {
      problem: "A lightweight place to write and organize notes without a backend.",
      solution:
        "Built a note-taking app for creating, editing and organizing notes with rich text formatting.",
      architecture: ["React interface", "Rich-text editing", "Browser local storage"],
      implementation: [
        "Added create, edit and organize flows for notes.",
        "Persisted notes locally in the browser.",
      ],
    },
  },
  {
    slug: "tent-sewing-enterprises",
    title: "Tent Sewing Enterprises",
    description:
      "A business website for a local tent manufacturer with product listings and contact forms.",
    year: "",
    tech: ["React", "Express", "MongoDB", "Tailwind CSS"],
    image: "/tent.png",
    github: "https://github.com/devmahesh-5/Tent-Sewing-Enterprise",
    live: "https://devmahesh-5.github.io/Tent-Sewing-Enterprise/",
    detail: {
      problem: "A local manufacturing business needed a simple way to show products and take inquiries.",
      solution: "Built a business website with product listings and contact forms.",
      architecture: ["React frontend", "Express server", "MongoDB", "Tailwind CSS"],
      implementation: [
        "Created product listing pages and a contact form flow.",
        "Used a small Node/Express backend with MongoDB.",
      ],
    },
  },
  {
    slug: "mega-blogging-platform",
    title: "Mega Blogging Platform",
    description:
      "A full-featured blogging platform with authentication, CRUD operations and rich-text editing.",
    year: "",
    tech: ["React", "Appwrite", "Tailwind CSS"],
    image: "/mgblog.png",
    github: "https://github.com/devmahesh-5/Appwrite-MegaBlog",
    live: "https://appwrite-mega-blog-gamma.vercel.app",
    detail: {
      problem: "A complete writing and publishing flow that works without a custom backend.",
      solution:
        "Built a blogging platform with user authentication, CRUD operations and rich text editing using Appwrite.",
      architecture: ["React client", "Appwrite backend", "Rich-text editor", "Tailwind CSS"],
      implementation: [
        "Wired authentication and post CRUD through Appwrite.",
        "Added rich text editing for post authoring.",
      ],
    },
  },
];

export const featuredProjects = projects.slice(0, 5);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
