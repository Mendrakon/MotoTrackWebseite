import { Check, Zap } from "lucide-react";

const confirmed = [
  "KTM EXC / EXC-F  (2012+)",
  "KTM SX / SXF",
  "Husqvarna FE / TE",
  "GASGAS EC / MC",
];

export default function Compatibility() {
  return (
    <section
      id="kompatibilitaet"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 md:py-28"
    >
      <h2 className="font-display text-4xl font-extrabold uppercase tracking-wide text-text-primary md:text-5xl">
        Passt zu deinem Bike
      </h2>
      <p className="mt-3 text-text-muted">
        Direkt-Kompatibilität ohne Adapter:
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {confirmed.map((bike) => (
          <li
            key={bike}
            className="flex items-center gap-3 rounded-lg border border-border bg-surface px-5 py-4"
          >
            <Check
              size={20}
              strokeWidth={3}
              className="shrink-0 text-green-400"
            />
            <span className="font-display text-lg font-semibold uppercase tracking-wide text-text-primary">
              {bike}
            </span>
          </li>
        ))}

        <li className="flex items-center gap-3 rounded-lg border border-dashed border-border px-5 py-4 sm:col-span-2">
          <Zap size={20} strokeWidth={2.5} className="shrink-0 text-accent" />
          <span className="font-display text-lg font-semibold uppercase tracking-wide text-text-muted">
            Andere Bikes auf Anfrage
          </span>
        </li>
      </ul>
    </section>
  );
}
