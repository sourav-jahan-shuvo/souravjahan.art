"use client";

import React, { useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Profile", href: "#profile" },
  { label: "Theatre", href: "#theatre" },
  { label: "Film", href: "#filmmaking" },
  { label: "Training", href: "#workshops" },
  { label: "Projects", href: "#projects" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="page-shell flex h-20 items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg tracking-[0.11em] text-paper transition hover:text-gold"
          onClick={closeMenu}
        >
          SOURAV JAHAN <span className="text-gold">SHUVO</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-[10px] font-medium uppercase tracking-[0.16em] text-paper/60 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-gold px-5 py-2.5 text-paper transition-all duration-300 hover:bg-gold hover:text-ink"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="grid h-11 w-11 place-items-center border border-white/15 text-paper transition hover:border-gold hover:text-gold lg:hidden"
        >
          <span className="relative h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-ink/95 px-6 py-6 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-white/10 py-3 font-display text-2xl text-paper/90 transition hover:text-gold"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-4 inline-block border border-gold py-3 text-center font-display text-xl text-gold transition hover:bg-gold hover:text-ink"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
