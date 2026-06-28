"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#funktionen", label: "Funktionen" },
  { href: "#specs", label: "Specs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-2xl font-extrabold uppercase tracking-wide text-accent"
        >
          MotoTracker
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm font-semibold uppercase tracking-wide text-text-muted transition-colors hover:text-text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#kaufen"
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-dim"
          >
            Kaufen <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-text-primary md:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-bg/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 font-display text-lg font-semibold uppercase tracking-wide text-text-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kaufen"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-accent px-4 py-3 font-display text-base font-bold uppercase tracking-wide text-white"
            >
              Jetzt kaufen <ArrowUpRight size={18} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
