const specs: [string, string][] = [
  ["Mikrocontroller", "ESP32 (WEMOS D1 Mini)"],
  ["Eingangsspannung", "7–35 V DC"],
  ["Stromverbrauch (aktiv)", "~150 mA"],
  ["Stromverbrauch (Sleep)", "< 1 mA"],
  ["Verbindung", "WiFi 2.4 GHz (WPA2)"],
  ["Datenspeicherung", "EEPROM lokal + Cloud-Sync"],
  ["Zündungserkennung", "Spannungsüberwachung (konfigurierbar)"],
  ["Gehäuse", "3D-gedruckt (PETG), IP-geschützt"],
  ["Anschluss", "KTM OEM-Connector (3-/4-pin)"],
  ["App / Dashboard", "Web-App (kein App-Download)"],
  ["Garantie", "12 Monate"],
];

export default function Specs() {
  return (
    <section
      id="specs"
      className="scroll-mt-20 border-y border-border bg-surface/40"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:py-28">
        {/* Left: spec table */}
        <div>
          <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-wide text-text-primary md:text-5xl">
            Technische
            <br />
            Spezifikationen
          </h2>

          <dl className="mt-10 overflow-hidden rounded-lg border border-border">
            {specs.map(([label, value], i) => (
              <div
                key={label}
                className={`flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                  i % 2 === 0 ? "bg-surface" : "bg-transparent"
                }`}
              >
                <dt className="text-sm text-text-muted">{label}</dt>
                <dd className="font-mono text-sm text-text-primary sm:text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: photo / render placeholder */}
        <div className="md:sticky md:top-24 md:self-start">
          <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface">
            <span className="absolute right-0 top-0 h-1 w-16 bg-accent" />
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                [ Platinen-Foto ]
              </p>
              <p className="mt-2 font-mono text-sm text-text-muted/70">
                oder 3D-Render
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
