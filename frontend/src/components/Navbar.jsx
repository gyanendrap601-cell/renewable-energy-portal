
import { useState } from "react";
import { Menu, X, Leaf, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Solutions", href: "#solutions" },
  { name: "Calculator", href: "#calculator" },
  { name: "Solar Advisor", href: "#solar-advisor" },
  { name: "Installers", href: "#installers" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="absolute left-0 top-0 z-50 w-full border-b border-white/10 bg-[#071b13]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="#home" className="flex items-center gap-2">
          <div className="rounded-xl bg-emerald-500 p-2">
            <Leaf size={23} className="text-[#071b13]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Green<span className="text-emerald-400">Sphere</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="#community"
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#071b13] transition hover:bg-emerald-400"
          >
            Community Dashboard
            <ArrowUpRight size={17} />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#071b13] px-6 py-5 lg:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/10 py-4 text-gray-200 hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#community"
            onClick={() => setMenuOpen(false)}
            className="mt-5 block rounded-xl bg-emerald-500 px-5 py-3 text-center font-semibold text-[#071b13]"
          >
            Community Dashboard
          </a>
        </div>
      )}
    </nav>
  );
}
