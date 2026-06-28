import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-8 sm:flex-row sm:justify-between sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold uppercase tracking-wide text-accent"
        >
          MotoTracker
        </a>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-text-muted">
          <span>© {new Date().getFullYear()}</span>
          <span className="text-border">·</span>
          <a
            href="mailto:hello@mototracker.app"
            className="transition-colors hover:text-text-primary"
          >
            Kontakt
          </a>
          <span className="text-border">·</span>
          <Link
            href="/impressum"
            className="transition-colors hover:text-text-primary"
          >
            Impressum
          </Link>
          <span className="text-border">·</span>
          <Link
            href="/datenschutz"
            className="transition-colors hover:text-text-primary"
          >
            Datenschutz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
