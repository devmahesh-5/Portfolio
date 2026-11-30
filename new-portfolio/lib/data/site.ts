export const siteConfig = {
  name: "Mahesh Bhandari",
  initials: "mB.",
  title: "Computer Engineering Student & Developer",
  description:
    "I build software, explore cloud infrastructure, and enjoy understanding how systems work.",
  location: "Kathmandu, Nepal",
  url: "https://www.mahesh31.com.np",
  email: "n31mahesh@gmail.com",
  github: "https://github.com/devmahesh-5",
  linkedin: "https://www.linkedin.com/in/mahesh-bhandari-b901a4312/",
  resume: "/Mahesh_Bhandari_CV.pdf",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
] as const;

export const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services · SAA-C03",
    year: "",
    // Add the AWS badge/certificate to /public, then point this to it.
    image: "",
    href: "",
  },
  {
    title: "Instructor — Software Fellowship Program",
    issuer: "Locus 2026 Pre-Event, IOE Pulchowk",
    year: "2026",
    image: "/instructor_locus.png",
    href: "",
  },
  {
    title: "Hack-A-Week Finalist",
    issuer: "Locus 2026, IOE Pulchowk",
    year: "2026",
    image: "",
    href: "",
  },
] as const;

export const skillGroups = [
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "FastAPI", "Django", "REST API Design"],
  },
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "SQL", "Vector stores"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "GitHub Actions", "Docker", "Postman", "Bash", "VS Code"],
  },
  {
    title: "AI & Machine Learning",
    skills: ["Python", "PyTorch", "LangChain", "RAG pipelines", "Vector embeddings", "Transformer architectures"],
  },
] as const;

export const exploring = [
  "AWS cloud infrastructure",
  "Distributed systems",
  "DevOps",
  "Infrastructure as Code",
  "Applied AI",
] as const;
