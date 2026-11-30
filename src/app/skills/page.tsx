
import Link from "next/link";
import { ArrowLeft, Code2, Database, Wrench, Monitor } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Monitor,
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    description: "Working with APIs, content systems, and databases.",
    icon: Database,
    skills: ["Strapi", "REST APIs", "PostgreSQL", "SQLite", "Node.js"],
  },
  {
    title: "Development Tools",
    description: "Tools and workflows I use to build and maintain projects.",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "pnpm", "Linux"],
  },
  {
    title: "Engineering Practices",
    description: "Keeping projects maintainable and reliable.",
    icon: Code2,
    skills: ["Responsive Design", "Component Architecture", "Localization", "Debugging", "Performance Optimization"],
  },
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#504945] bg-[#32302f] shadow-2xl shadow-black/20">
        <Navbar />

        <section className="px-6 py-20 md:px-12 lg:px-16">
          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#a89984] transition hover:text-[#d79921]"
          >
            <ArrowLeft size={16} />
            Back home
          </Link>

          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#d79921] uppercase">
            Technical toolkit
          </p>

          <h1 className="max-w-3xl text-5xl leading-tight font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
            Skills & <span className="text-[#d79921]">technologies.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#a89984]">
            Technologies, tools, and practices I use to turn ideas into
            practical and maintainable software.
          </p>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article
                  key={group.title}
                  className="rounded-xl border border-[#504945] bg-[#282828] p-6 transition-colors hover:border-[#d79921]/50 md:p-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3c3836] text-[#d79921]">
                      <Icon size={21} />
                    </div>

                    <h2 className="text-lg font-semibold text-[#fbf1c7]">
                      {group.title}
                    </h2>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-[#a89984]">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#504945] bg-[#32302f] px-3 py-2 text-xs text-[#ebdbb2]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
