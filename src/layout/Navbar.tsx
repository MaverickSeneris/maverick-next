
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-6 border-b border-[#504945] px-6 py-5 md:px-10">
      <Link href="/" className="text-lg font-bold text-[#fbf1c7]">
        mav<span className="text-[#d79921]">.</span>
      </Link>

      <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#a89984]">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="transition-colors hover:text-[#d79921]"
          >
            {link.label}
          </Link>
        ))}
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
