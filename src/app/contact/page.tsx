
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  Code2,
  MapPin,
} from "lucide-react";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const contacts = [
  {
    label: "Email",
    value: "maverickseneris@gmail.com",
    href: "mailto:maverickseneris@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "MaverickSeneris",
    href: "https://github.com/MaverickSeneris",
    icon: Code2,
  },
];

export default function ContactPage() {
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
            Let's connect
          </p>

          <h1 className="max-w-3xl text-5xl leading-tight font-bold tracking-tight text-[#fbf1c7] sm:text-6xl">
            Have something in{" "}
            <span className="text-[#d79921]">mind?</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#a89984]">
            Whether you have a project idea, a job opportunity, or just want
            to talk about technology, I'd be happy to hear from you.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              const isExternal = contact.href.startsWith("https");

              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  className="group flex items-center justify-between rounded-xl border border-[#504945] bg-[#282828] p-6 transition-colors hover:border-[#d79921]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3c3836] text-[#d79921]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-xs text-[#a89984]">
                        {contact.label}
                      </p>

                      <p className="mt-1 font-medium text-[#ebdbb2]">
                        {contact.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#a89984] transition-colors group-hover:text-[#d79921]"
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-[#a89984]">
            <MapPin size={17} className="text-[#d79921]" />
            Laguna, Philippines
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
