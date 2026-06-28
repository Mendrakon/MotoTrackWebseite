import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Impressum – MotoTracker",
  robots: { index: false },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="pt-6 font-display text-xl font-bold uppercase tracking-wide text-text-primary">
      {children}
    </h2>
  );
}

export default function ImpressumPage() {
  return (
    <LegalShell title="Impressum">
      <p className="text-sm text-accent">
        [ PLATZHALTER – bitte mit echten Angaben gemäß § 5 ECG / § 25 MedienG
        ausfüllen ]
      </p>

      <H2>Angaben gemäß § 5 ECG</H2>
      <p>
        [Firmenname / Vor- und Nachname]
        <br />
        [Straße und Hausnummer]
        <br />
        [PLZ Ort, Österreich]
      </p>

      <H2>Kontakt</H2>
      <p>
        Telefon: [Telefonnummer]
        <br />
        E-Mail: hello@mototracker.app
      </p>

      <H2>Unternehmensgegenstand</H2>
      <p>Entwicklung und Vertrieb von Tracking-Hardware für Motorräder.</p>

      <H2>UID / Firmenbuch</H2>
      <p>
        UID-Nummer: [ATU…]
        <br />
        Firmenbuchnummer: [FN …]
        <br />
        Firmenbuchgericht: [Gericht]
      </p>

      <H2>Verbraucherschlichtung</H2>
      <p>
        Plattform der EU-Kommission zur Online-Streitbeilegung:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr"
          className="text-text-primary underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          ec.europa.eu/consumers/odr
        </a>
      </p>
    </LegalShell>
  );
}
