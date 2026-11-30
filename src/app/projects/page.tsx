
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const projects = [
  {
    number: "01",
    name: "Tanos Motorsport",
    category: "E-commerce",
    description:
      "An e-commerce platform for camper van parts, focused on product discovery, vehicle compatibility, and a smooth shopping experience.",
    stack: ["Next.js", "TypeScript", "Strapi", "Tailwind CSS"],
    status: "Featured project",
    link: "#",
  },
  {
    number: "02",
    name: "ODO24",
    category: "Web Application",
    description:
      "Worked on UI improvements and localization quality for a production web application, helping improve consistency across translated interfaces.",
    stack: ["Next.js", "TypeScript", "Next Intl", "Strapi"],
    status: "Professional work",
    link: "https://odo24.pl",
  },

  {
    number: "03",
    name: "PixelHorizon",
    category: "Software Development",
    description:
      "A multilingual website for a software development studio offering custom web applications, mobile apps, SaaS platforms, and AI-powered solutions.",
    stack: [],
    status: "Live website",
    link: "https://pixelhorizon.dev",
  },

  {
    number: "04",
    name: "Expedition Lapland",
    category: "Travel & Tourism",
    description:
      "A travel marketing website designed to showcase Lapland experiences, destinations, and travel opportunities through an engaging digital experience.",
    stack: [],
    status: "Web Development",
    link: "#",
  },
];

export default function ProjectsPage() {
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
            Selected work
          </p>

          <h1 className="max-w-3xl text-5xl leading-tight font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
            Things I've <span className="text-[#d79921]">built.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#a89984]">
            A collection of projects and professional work. Each one represents
            a different challenge, learning experience, and opportunity to
            build something useful.
          </p>

          <div className="mt-16 space-y-5">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group rounded-xl border border-[#504945] bg-[#282828] p-6 transition-colors hover:border-[#d79921]/60 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-[#d79921]">
                      {project.number}
                    </span>
                    <span className="text-xs text-[#a89984]">
                      {project.category}
                    </span>
                  </div>

                  <span className="rounded-full border border-[#504945] px-3 py-1 text-xs text-[#98971a]">
                    {project.status}
                  </span>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <h2 className="text-2xl font-semibold text-[#fbf1c7] transition-colors group-hover:text-[#d79921] md:text-3xl">
                      {project.name}
                    </h2>

                    <p className="mt-4 leading-7 text-[#a89984]">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-[#3c3836] px-3 py-1.5 text-xs text-[#d5c4a1]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-3">
                    {project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${project.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#504945] text-[#a89984] transition hover:border-[#d79921] hover:text-[#d79921]"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    )}

                    <a
                      href="https://github.com/MaverickSeneris"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub profile"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#504945] text-[#a89984] transition hover:border-[#d79921] hover:text-[#d79921]"
                    >
                      <span className="text-xs font-bold">GH</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
