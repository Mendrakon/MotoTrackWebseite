"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Einstecken",
    text: "Plug & Play. MotoTracker wird direkt an die Zündung angeschlossen – kein Eingriff in die Elektronik, kein Löten.",
  },
  {
    num: "02",
    title: "Einrichten",
    text: "Einmalig WiFi-Daten eingeben via Hotspot-Setup. Danach läuft alles automatisch.",
  },
  {
    num: "03",
    title: "Tracken",
    text: "Betriebsstunden, Wartungsintervalle und History jederzeit im Browser abrufbar.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="funktionen"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 md:py-28"
    >
      <h2 className="font-display text-4xl font-extrabold uppercase tracking-wide text-text-primary md:text-5xl">
        So einfach geht&apos;s
      </h2>

      <div className="mt-12 grid gap-px md:grid-cols-3 md:gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
          >
            <span className="font-mono text-sm font-medium text-accent">
              {step.num}
            </span>
            <div className="my-4 h-px w-full bg-border" />
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-text-primary">
              {step.title}
            </h3>
            <p className="mt-3 text-text-muted">{step.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
