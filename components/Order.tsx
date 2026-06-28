"use client";

import { useState } from "react";
import { Check, CircleCheck } from "lucide-react";

const bikeModels = [
  "KTM EXC-F 350",
  "KTM EXC 300",
  "KTM EXC-F 250",
  "KTM SX-F 450",
  "KTM SX 125",
  "Husqvarna FE 350",
  "Husqvarna TE 300",
  "GASGAS EC 300",
  "GASGAS MC 250",
  "Anderes Modell",
];

const includes = [
  "Inkl. Kabelbaum & Connector",
  "Inkl. Ersteinrichtung via App",
  "Inkl. 12 Monate Cloud-Zugang",
];

const inputClasses =
  "w-full rounded-md border border-border bg-bg px-4 py-3 text-text-primary placeholder:text-text-muted/60 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40";

type Status = "idle" | "submitting" | "success" | "error";

export default function Order() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      first_name: data.get("first_name"),
      last_name: data.get("last_name"),
      email: data.get("email"),
      bike_model: data.get("bike_model"),
      message: data.get("message"),
    };

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error ?? "Etwas ist schiefgelaufen.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setErrorMsg("Netzwerkfehler. Bitte später erneut versuchen.");
      setStatus("error");
    }
  }

  return (
    <section
      id="kaufen"
      className="scroll-mt-20 border-t border-border bg-surface/40"
    >
      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-28">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          {/* Product card */}
          <div className="border-b border-border p-6 sm:p-10">
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-wide text-text-primary md:text-5xl">
              MotoTracker
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
              {/* image placeholder */}
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-border bg-bg">
                <span className="absolute left-0 top-0 h-12 w-1 bg-accent" />
                <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                  [ Produktbild ]
                </p>
              </div>

              {/* includes */}
              <ul className="space-y-3">
                {includes.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check
                      size={18}
                      strokeWidth={3}
                      className="shrink-0 text-accent"
                    />
                    <span className="text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-6">
              <div>
                <span className="font-mono text-4xl font-bold text-accent">
                  € 79,–
                </span>
                <p className="mt-1 text-xs text-text-muted">
                  * inkl. MwSt., zzgl. Versand (AT € 4,90 · DE/EU € 6,90)
                </p>
              </div>
            </div>
          </div>

          {/* Order form / success state */}
          <div className="p-6 sm:p-10">
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CircleCheck size={48} className="text-green-400" />
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-text-primary">
                  Bestellung eingegangen
                </h3>
                <p className="max-w-md text-text-muted">
                  Danke! Wir melden uns zeitnah per E-Mail mit den Zahlungs- und
                  Versanddetails.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-accent hover:text-accent-dim"
                >
                  Weitere Bestellung
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="first_name"
                      className="mb-2 block text-sm text-text-muted"
                    >
                      Vorname
                    </label>
                    <input
                      id="first_name"
                      name="first_name"
                      required
                      autoComplete="given-name"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="last_name"
                      className="mb-2 block text-sm text-text-muted"
                    >
                      Nachname
                    </label>
                    <input
                      id="last_name"
                      name="last_name"
                      required
                      autoComplete="family-name"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-text-muted"
                  >
                    E-Mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="bike_model"
                    className="mb-2 block text-sm text-text-muted"
                  >
                    Modell
                  </label>
                  <select
                    id="bike_model"
                    name="bike_model"
                    defaultValue=""
                    className={inputClasses}
                  >
                    <option value="" disabled>
                      Bitte wählen …
                    </option>
                    {bikeModels.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm text-text-muted"
                  >
                    Nachricht (optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-accent">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-md bg-accent px-6 py-3.5 font-display text-base font-bold uppercase tracking-wide text-white transition-transform duration-150 hover:bg-accent-dim hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting"
                    ? "Wird gesendet …"
                    : "Bestellung absenden"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
