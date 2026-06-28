"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Funktioniert MotoTracker ohne Handyempfang?",
    a: "Ja. Die Betriebsstunden werden lokal im EEPROM gespeichert und beim nächsten WiFi-Kontakt automatisch in die Cloud synchronisiert. Ohne Empfang zählt das Gerät einfach weiter – es geht nichts verloren.",
  },
  {
    q: "Muss ich eine App installieren?",
    a: "Nein. Das Dashboard läuft komplett im Browser. Für die Ersteinrichtung verbindest du dich einmalig mit dem WiFi-Hotspot des Geräts und gibst deine WLAN-Daten ein – das war's.",
  },
  {
    q: "Ist die Montage reversibel?",
    a: "Vollständig. MotoTracker wird über den OEM-Connector eingesteckt – kein Schneiden, kein Löten, kein Eingriff in den Kabelbaum. Du kannst das Gerät jederzeit rückstandslos entfernen.",
  },
  {
    q: "Was passiert, wenn kein WiFi in der Nähe ist?",
    a: "Das Tracking läuft unabhängig vom WiFi weiter. Sobald du wieder in Reichweite eines bekannten Netzes bist (z. B. zuhause oder in der Werkstatt), werden alle Daten nachgeladen.",
  },
  {
    q: "Wie wird das Gerät mit Strom versorgt?",
    a: "MotoTracker bezieht seinen Strom direkt aus dem Bordnetz (7–35 V) über einen Mini360-Buck-Wandler. Es gibt keinen Akku, der getauscht oder geladen werden muss. Im Sleep-Modus liegt der Verbrauch unter 1 mA.",
  },
  {
    q: "Bekomme ich Updates?",
    a: "Ja. Firmware- und Dashboard-Updates werden über die Cloud eingespielt. Während der 12-monatigen Cloud-Laufzeit sind alle Updates inklusive.",
  },
  {
    q: "Wofür brauche ich die Cloud?",
    a: "Die Cloud ist das Zuhause deiner Daten: Sie speichert deine Betriebsstunden dauerhaft, synchronisiert sie geräteübergreifend und stellt das Dashboard bereit, in dem du Laufzeiten, Wartungsintervalle und Verlauf im Browser einsiehst. Außerdem laufen Firmware- und Dashboard-Updates darüber. Ohne aktive Cloud zählt das Gerät zwar lokal weiter, du hast aber keinen Online-Zugriff und keine Auswertung.",
  },
  {
    q: "Warum ist die Cloud auf 12 Monate begrenzt?",
    a: "Der Cloud-Zugang deckt den laufenden Betrieb ab – Server, Datenbank, Synchronisierung und Updates. Beim Kauf sind 12 Monate bereits inklusive. Danach läuft das Tracking lokal ungestört weiter; nur der Online-Zugriff pausiert, bis du verlängerst. Es gehen keine Daten verloren.",
  },
  {
    q: "Wie verlängere ich meine Cloud?",
    a: "Rechtzeitig vor Ablauf erinnern wir dich per E-Mail. Die Verlängerung buchst du direkt über dein Dashboard – nach der Zahlung ist dein Zugang sofort wieder freigeschaltet, inklusive aller in der Zwischenzeit lokal gespeicherten Stunden, die dann nachsynchronisiert werden.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-lg font-semibold uppercase tracking-wide text-text-primary">
          {q}
        </span>
        <Plus
          size={22}
          strokeWidth={2.5}
          className={`shrink-0 text-accent transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-8 text-text-muted">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
      <h2 className="font-display text-4xl font-extrabold uppercase tracking-wide text-text-primary md:text-5xl">
        Häufige Fragen
      </h2>
      <div className="mt-10 border-t border-border">
        {faqs.map((f) => (
          <FaqItem key={f.q} {...f} />
        ))}
      </div>
    </section>
  );
}
