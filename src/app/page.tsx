
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Code2, Terminal } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#504945] bg-[#32302f] shadow-2xl shadow-black/20">
        <Navbar />

        <section className="grid min-h-[620px] items-center gap-14 px-6 py-20 md:grid-cols-2 md:px-12 lg:px-16">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#504945] bg-[#282828] px-3 py-2 text-xs text-[#a89984]">
              <span className="h-2 w-2 rounded-full bg-[#98971a]" />
              Available for opportunities
            </div>

            <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#d79921] uppercase">
              Hello, I'm Maverick
            </p>

            <h1 className="max-w-xl text-5xl leading-[1.1] font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
              I build things for the{" "}
              <span className="text-[#d79921]">web.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#a89984]">
              I'm a web developer focused on creating clean, functional, and
              thoughtful digital experiences. I enjoy turning complex ideas
              into simple, useful products.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 rounded-lg bg-[#d79921] px-5 py-3 text-sm font-semibold text-[#282828] transition hover:bg-[#e5ad35]"
              >
                Explore my work <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg border border-[#665c54] px-5 py-3 text-sm font-medium text-[#ebdbb2] transition hover:border-[#d79921] hover:text-[#d79921]"
              >
                Get in touch <ArrowDownRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-8 rounded-full bg-[#d79921]/5 blur-3xl" />

            <div className="relative overflow-hidden rounded-xl border border-[#665c54] bg-[#1d2021] shadow-2xl">
              <div className="flex items-center gap-2 border-b border-[#3c3836] px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-[#cc241d]" />
                <span className="h-3 w-3 rounded-full bg-[#d79921]" />
                <span className="h-3 w-3 rounded-full bg-[#98971a]" />
                <span className="ml-3 text-xs text-[#a89984]">
                  developer.ts
                </span>
              </div>

              <div className="space-y-5 p-6 font-mono text-sm leading-7 sm:p-8">
                <div className="flex items-center gap-2 text-[#a89984]">
                  <Terminal size={16} />
                  <span>~/about-maverick</span>
                </div>

                <div>
                  <p>
                    <span className="text-[#fb4934]">const</span>{" "}
                    <span className="text-[#8ec07c]">developer</span> = {"{"}
                  </p>
                  <p className="pl-5">
                    <span className="text-[#83a598]">name</span>:{" "}
                    <span className="text-[#b8bb26]">"Maverick"</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-[#83a598]">role</span>:{" "}
                    <span className="text-[#b8bb26]">"Web Developer"</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-[#83a598]">focus</span>: [
                  </p>
                  <p className="pl-10 text-[#b8bb26]">"React",</p>
                  <p className="pl-10 text-[#b8bb26]">"Next.js",</p>
                  <p className="pl-10 text-[#b8bb26]">"UI Engineering"</p>
                  <p className="pl-5">],</p>
                  <p className="pl-5">
                    <span className="text-[#83a598]">curiosity</span>:{" "}
                    <span className="text-[#b8bb26]">Infinity</span>
                  </p>
                  <p>{"};"}</p>
                </div>

                <div className="flex items-center gap-3 border-t border-[#3c3836] pt-5 text-xs text-[#a89984]">
                  <Code2 size={16} className="text-[#d79921]" />
                  <span>Always learning. Always building.</span>
                  <span className="ml-auto h-4 w-2 animate-pulse bg-[#d79921]" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-lg border border-[#665c54] bg-[#3c3836] px-4 py-3 text-xs text-[#ebdbb2] shadow-xl sm:block">
              <span className="text-[#98971a]">●</span> Building something useful
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
