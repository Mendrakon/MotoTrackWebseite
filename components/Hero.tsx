"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5 pb-20 pt-32 sm:px-8 md:flex-row md:items-center md:gap-10 md:pb-28 md:pt-40"
    >
      {/* Statement */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex-1"
      >
        <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-wide text-text-primary sm:text-6xl md:text-7xl lg:text-8xl">
          Weißt du wirklich,
          <br />
          wie lange dein Motor
          <br />
          <span className="text-accent">schon läuft?</span>
        </h1>

        <p className="mt-6 max-w-md text-lg text-text-muted">
          MotoTracker zählt automatisch – ohne Tacho, ohne Display, ohne
          Gedanken.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#kaufen"
            className="inline-flex items-center justify-center rounded-md bg-accent px-7 py-3.5 font-display text-base font-bold uppercase tracking-wide text-white transition-transform duration-150 hover:bg-accent-dim hover:scale-[1.02]"
          >
            Jetzt bestellen
          </a>
          <a
            href="#funktionen"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-7 py-3.5 font-display text-base font-bold uppercase tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            Wie&apos;s funktioniert <ArrowDown size={18} strokeWidth={2.5} />
          </a>
        </div>
      </motion.div>

      {/* Product photo placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="flex-1"
      >
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface">
          {/* subtle corner accent */}
          <span className="absolute left-0 top-0 h-16 w-1 bg-accent" />
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              [ Produktfoto ]
            </p>
            <p className="mt-2 font-mono text-sm text-text-muted/70">
              ESP32-Einheit · KTM-Kabelstrang
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
