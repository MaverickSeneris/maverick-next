
import Link from "next/link";
import { ArrowLeft, ArrowDownToLine, BriefcaseBusiness, GraduationCap } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const experiences = [
  {
    role: "Web Developer",
    company: "ODO24",
    period: "2025 – 2026",
    description:
      "Worked on UI improvements and localization quality for a production Next.js application.",
    responsibilities: [
      "Improved user interface consistency and usability.",
      "Worked with Next.js, TypeScript, and Next Intl.",
      "Identified and addressed localization issues.",
      "Collaborated with QA and the development team.",
    ],
  },
];

export default function ResumePage() {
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

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#d79921] uppercase">
                Professional background
              </p>

              <h1 className="text-5xl font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
                My <span className="text-[#d79921]">resume.</span>
              </h1>

              <p className="mt-6 max-w-xl leading-8 text-[#a89984]">
                My professional experience, education, and development journey.
              </p>
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#d79921] px-5 py-3 text-sm font-semibold text-[#282828] transition hover:bg-[#e5ad35]"
            >
              Download CV <ArrowDownToLine size={17} />
            </a>
          </div>

          <div className="mt-16 grid gap-16 md:grid-cols-[1.5fr_1fr]">
            <section>
              <div className="mb-8 flex items-center gap-3">
                <BriefcaseBusiness className="text-[#d79921]" size={21} />
                <h2 className="text-xl font-semibold text-[#fbf1c7]">
                  Experience
                </h2>
              </div>

              <div className="space-y-10 border-l border-[#665c54] pl-6">
                {experiences.map((experience) => (
                  <article key={experience.company}>
                    <p className="font-mono text-xs text-[#d79921]">
                      {experience.period}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-[#fbf1c7]">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-sm text-[#98971a]">
                      {experience.company}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-[#a89984]">
                      {experience.description}
                    </p>

                    <ul className="mt-4 space-y-3">
                      {experience.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-6 text-[#bdae93]"
                        >
                          <span className="text-[#d79921]">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-8 flex items-center gap-3">
                <GraduationCap className="text-[#d79921]" size={22} />
                <h2 className="text-xl font-semibold text-[#fbf1c7]">
                  Education
                </h2>
              </div>

              <article className="rounded-xl border border-[#504945] bg-[#282828] p-6">
                <p className="font-mono text-xs text-[#d79921]">
                  2004 – 2008
                </p>

                <h3 className="mt-3 text-lg font-semibold text-[#fbf1c7]">
                  Letran Manila
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#a89984]">
                  Studied at Colegio de San Juan de Letran.
                </p>
              </article>
            </section>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
