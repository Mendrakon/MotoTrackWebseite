import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "./Footer";

export default function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-2xl font-extrabold uppercase tracking-wide text-accent"
          >
            MotoTracker
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} /> Zurück
          </Link>
        </div>
      </header>

      <main className="mx-auto min-h-[60vh] max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-wide text-text-primary md:text-5xl">
          {title}
        </h1>
        <div className="legal-prose mt-10 space-y-4 text-text-muted">
          {children}
        </div>
      </main>

      <Footer />
    </>
  );
}
