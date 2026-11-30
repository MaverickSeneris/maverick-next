
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function AboutPage() {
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
            A little introduction
          </p>

          <h1 className="max-w-3xl text-5xl leading-tight font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
            More than just <span className="text-[#d79921]">code.</span>
          </h1>

          <div className="mt-12 grid gap-12 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6 text-base leading-8 text-[#a89984]">
              <p>
                I'm Maverick, a web developer who enjoys building useful,
                thoughtful, and well-crafted digital experiences.
              </p>

              <p>
                My work focuses on frontend development, particularly React
                and Next.js. I enjoy working on interfaces, improving user
                experiences, and turning ideas into working products.
              </p>

              <p>
                I believe good development is not just about making something
                work. It's also about making it understandable, maintainable,
                and pleasant to use.
              </p>

              <p>
                Outside development, I enjoy running, cycling, reading,
                philosophy, and working on DIY projects.
              </p>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 pt-4 font-medium text-[#d79921] transition hover:text-[#fbf1c7]"
              >
                Explore my projects <ArrowUpRight size={17} />
              </Link>
            </div>

            <aside className="h-fit rounded-xl border border-[#504945] bg-[#282828] p-6">
              <h2 className="mb-6 text-lg font-semibold text-[#fbf1c7]">
                Quick facts
              </h2>

              <div className="space-y-5 text-sm">
                <div>
                  <p className="text-[#a89984]">Based in</p>
                  <p className="mt-1 text-[#ebdbb2]">Laguna, Philippines</p>
                </div>

                <div>
                  <p className="text-[#a89984]">Primary focus</p>
                  <p className="mt-1 text-[#ebdbb2]">Frontend Development</p>
                </div>

                <div>
                  <p className="text-[#a89984]">Main technologies</p>
                  <p className="mt-1 text-[#ebdbb2]">React · Next.js · TypeScript</p>
                </div>

                <div>
                  <p className="text-[#a89984]">Currently</p>
                  <p className="mt-1 text-[#98971a]">Open to opportunities</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
