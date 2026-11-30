"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="flex flex-wrap items-center justify-between gap-6 border-b border-[#504945] px-6 py-5 md:px-10">
      <Link href="/" className="text-lg font-bold text-[#fbf1c7]">
        mav<span className="text-[#d79921]">.</span>
      </Link>


      <nav className="flex flex-wrap items-center gap-x-6 gap-y-4">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`py-2 text-sm transition-colors duration-200 ${
                isActive
                  ? "font-bold! text-[#d79921]!"
                  : "font-normal text-[#a89984] hover:font-semibold hover:text-[#ebdbb2]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>


      <a
        href="https://github.com/MaverickSeneris"
        target="_blank"
        rel="noreferrer"
        className="text-sm text-[#d79921] hover:text-[#fbf1c7]"
      >
        GitHub ↗
      </a>
    </header>
  );
}
