import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";
import { exploring, skillGroups, siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mahesh Bhandari — Computer Engineering student at Pulchowk Engineering Campus, interested in cloud infrastructure, distributed systems and applied AI.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14">
      <h1 className="hero-title">About</h1>
      <p className="mt-5 max-w-[65ch] text-base sm:text-lg">
        I&apos;m Mahesh, a Computer Engineering student at Pulchowk Engineering Campus in Lalitpur.
        I build software, explore cloud infrastructure and enjoy understanding how systems work.
      </p>

      <Section title="Background">
        <div className="max-w-[65ch] space-y-3 text-sm sm:text-base">
          <p>
            I started with frontend work and gradually moved into full-stack development. Most of my
            projects since then have involved designing APIs, working with databases and deploying
            the result — sometimes for a client, sometimes just to learn how something works.
          </p>
          <p>
            I&apos;m especially interested in cloud computing and distributed systems: how services
            are structured, how they communicate and what makes them reliable. Alongside that, I&apos;ve
            been studying language models from the implementation side, including transformers and
            retrieval-augmented pipelines.
          </p>
        </div>
      </Section>

      <Section title="Education">
        <div className="border-b border-border py-4 last:border-b-0">
          <h3 className="text-sm font-medium">
            BE in Computer Engineering — Pulchowk Engineering Campus, Tribhuvan University
          </h3>
          <p className="meta mt-1">2023 – present · Lalitpur, Nepal</p>
        </div>
        <div className="border-b border-border py-4 last:border-b-0">
          <h3 className="text-sm font-medium">
            +2 in Computer Science — Himalayan Whitehouse International College
          </h3>
          <p className="meta mt-1">2021 – 2023 · GPA 3.86 / 4.0</p>
        </div>
      </Section>

      <Section title="Currently learning">
        <p className="max-w-[65ch] text-sm sm:text-base">
          {exploring.join(", ")}. Right now that means more hands-on AWS work, reading about system
          design, and turning what I learn into small, documented projects.
        </p>
      </Section>

      <Section title="Toolkit">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium">{group.title}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Contact">
        <p className="text-sm text-muted sm:text-base">
          Open to internships, collaborations and conversations about software or infrastructure.
          Reach me at{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline-link text-accent">
            {siteConfig.email}
          </a>
          , or see my{" "}
          <Link href="/projects" className="underline-link text-accent">
            projects
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
