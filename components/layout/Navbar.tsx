
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Journey", href: "/journey" },
  { label: "Projects", href: "/projects" },
  { label: "Aqua City", href: "/projects/saakaar-aqua-city" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111110]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1800px] items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16">

        {/* Original Saakaar Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Saakaar Home"
          className="relative block h-[54px] w-[150px] shrink-0 transition-opacity duration-300 hover:opacity-80 md:w-[165px]"
        >
          <Image
            src="/images/saakaar-logo.png"
            alt="Saakaar"
            fill
            priority
            sizes="(max-width: 768px) 150px, 165px"
            className="object-contain object-left"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex 2xl:gap-7"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.13em] text-white/70 transition-colors duration-300 hover:text-[#c4a46a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Enquiry Button */}
        <Link
          href="/contact"
          className="hidden shrink-0 items-center gap-3 border border-[#c4a46a]/70 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c4a46a] transition-all duration-300 hover:bg-[#c4a46a] hover:text-[#111110] xl:flex"
        >
          Enquire Now
          <ArrowUpRight size={14} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#c4a46a] hover:text-[#c4a46a] xl:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-white/10 bg-[#111110] px-6 py-6 xl:hidden"
        >
          <div className="flex flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-4 text-[12px] uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#c4a46a]"
              >
                <span className="mr-4 text-[10px] text-[#c4a46a]/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-6 flex items-center justify-between bg-[#c4a46a] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#111110] transition-colors hover:bg-[#d6b77e]"
            >
              Enquire Now
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
