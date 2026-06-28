import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Datenschutz – MotoTracker",
  robots: { index: false },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="pt-6 font-display text-xl font-bold uppercase tracking-wide text-text-primary">
      {children}
    </h2>
  );
}

export default function DatenschutzPage() {
  return (
    <LegalShell title="Datenschutzerklärung">
      <p className="text-sm text-accent">
        [ PLATZHALTER – bitte vor Live-Gang durch eine DSGVO-konforme
        Datenschutzerklärung ersetzen / juristisch prüfen lassen ]
      </p>

      <H2>1. Verantwortlicher</H2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist der im{" "}
        <a href="/impressum" className="text-text-primary underline">
          Impressum
        </a>{" "}
        genannte Betreiber.
      </p>

      <H2>2. Bestellanfragen</H2>
      <p>
        Wenn du das Bestellformular absendest, verarbeiten wir die von dir
        eingegebenen Daten (Vorname, Nachname, E-Mail-Adresse, Motorrad-Modell
        sowie eine optionale Nachricht), um deine Anfrage zu bearbeiten.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung).
      </p>

      <H2>3. Speicherung</H2>
      <p>
        Die Bestelldaten werden bei unserem Datenbank-Dienstleister (Supabase)
        gespeichert. Eine Datenübermittlung erfolgt ausschließlich zum Zweck der
        Auftragsbearbeitung.
      </p>

      <H2>4. Hosting</H2>
      <p>
        Diese Website wird bei Vercel gehostet. Beim Aufruf werden technisch
        notwendige Server-Logs (z. B. IP-Adresse, Zeitstempel) verarbeitet.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        an sicherem Betrieb).
      </p>

      <H2>5. Deine Rechte</H2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
        der Verarbeitung, Datenübertragbarkeit sowie Widerspruch. Wende dich
        dazu an die im Impressum angegebene Kontaktadresse. Außerdem besteht ein
        Beschwerderecht bei der Datenschutzbehörde.
      </p>
    </LegalShell>
  );
}
