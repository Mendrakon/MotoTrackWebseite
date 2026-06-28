# MotoTracker – Website Projektspezifikation

> Diese Datei dient als vollständige Spezifikation für Claude Code (VS Code).
> Ziel: Landing Page + Shop-Grundlage für den Verkauf des MotoTracker ESP32-Chips.

---

## Projektübersicht

**Produkt:** MotoTracker – ein ESP32-basierter Betriebsstunden-Tracker für Motorräder.
Verbindet sich per WiFi mit einer Cloud-Datenbank und trackt automatisch die Motorlaufzeit via Zündungserkennung. Ideal für Enduro, Supermoto und alle Motorräder ohne Display.

**Ziel der Website:**
- Produkt vorstellen & verkaufen (Single-Product-Shop)
- Vertrauen aufbauen (Technik zeigen, Fotos, Specs)
- Bestellungen entgegennehmen (zunächst einfach: Formular oder Stripe)

---

## Tech Stack

| Bereich | Technologie |
|---|---|
| Framework | **Next.js 14** (App Router) |
| Styling | **Tailwind CSS v3** |
| Sprache | **TypeScript** |
| Datenbank (optional) | **Supabase** (für Bestellungen / Waitlist) |
| Payments (Phase 2) | **Stripe** (Checkout Session) |
| Hosting | **Vercel** |
| Fonts | Google Fonts via `next/font` |
| Icons | `lucide-react` |
| Animationen | `framer-motion` (sparsam einsetzen) |

---

## Design-Richtlinien

### Palette

```
--bg:           #0d0d0d   /* Fast-schwarz, Haupthintergrund */
--surface:      #141414   /* Card-Hintergrund, leicht abgehoben */
--border:       #242424   /* Subtile Trennlinien */
--accent:       #ff5500   /* KTM-Orange – primäre CTA-Farbe */
--accent-dim:   #cc4400   /* Hover-State für Buttons */
--text-primary: #f0f0f0   /* Haupttext */
--text-muted:   #888888   /* Labels, sekundärer Text */
--white:        #ffffff
```

### Typografie

```
Display:  "Barlow Condensed" – Bold/ExtraBold, uppercase, tracking-wide
          (technisch, kompakt, motorsport-feel)
Body:     "Inter" – Regular/Medium
          (clean, gut lesbar)
Mono:     "JetBrains Mono" – für Specs/Zahlen
          (technisch, hebt Daten hervor)
```

### Design-Prinzipien

- **Dark-only** – kein Light Mode
- **Orange als einziger Akzent** – nur für CTAs, Highlights, Trennelemente
- **Viel Luft** – großzügiges Padding, die Hardware soll atmen
- **Keine Stock-Fotos** – echte Produktfotos (KTM mit Gerät), oder Placeholder-Bilder mit `[FOTO HIER]`-Labels
- Kein generisches Hero-Bild mit Gradienten; der Einstieg ist **eine Zahl oder ein Statement**

---

## Seitenstruktur & Sections

### 1. `Navbar`

```
[ MOTOTRACKER ]                    [ Funktionen ]  [ Specs ]  [ Kaufen ↗ ]
```

- Logo links (Wortmarke, kein Icon nötig): `MOTOTRACKER` in Barlow Condensed, orange
- Links: smooth-scroll Anker zu den Sections
- `Kaufen`-Button: gefüllter orange Button, rechts
- Sticky, leicht blur-backdrop bei Scroll
- Mobile: Hamburger-Menü

---

### 2. `Hero`

**Konzept:** Großes Statement, kein Slider, kein Video-Loop.

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   WEISST DU WIRKLICH,                               │
│   WIE LANGE DEIN MOTOR                              │
│   SCHON LÄUFT?                                      │
│                                                     │
│   MotoTracker zählt automatisch – ohne              │
│   Tacho, ohne Display, ohne Gedanken.               │
│                                                     │
│   [ Jetzt bestellen ]    [ Wie's funktioniert ↓ ]   │
│                                                     │
│               [PRODUKTFOTO RECHTS]                  │
└─────────────────────────────────────────────────────┘
```

- Headline: Barlow Condensed, ExtraBold, ca. `text-6xl md:text-8xl`, uppercase
- Subtext: Inter Regular, `text-lg text-muted`
- CTA primär: orange Button → scrollt zu `#kaufen`
- CTA sekundär: Ghost-Button → scrollt zu `#funktionen`
- Rechts: Produktbild (ESP32-Einheit, KTM-Kabelstrang), responsive
- Kein Background-Image, kein Gradient-Blob – nur dunkler Hintergrund + Foto

---

### 3. `#funktionen` – So funktioniert's

**3-Schritt-Flow** (weil es wirklich eine Sequenz ist):

```
┌──────────────────────────────────────────────────────────┐
│  SO EINFACH GEHT'S                                       │
│                                                          │
│  01 ─────────────────────────────────────────            │
│  Einstecken                                              │
│  Plug & Play. MotoTracker wird direkt an die            │
│  Zündung angeschlossen – kein Eingriff in die           │
│  Elektronik, kein Löten.                                │
│                                                          │
│  02 ─────────────────────────────────────────            │
│  Einrichten                                              │
│  Einmalig WiFi-Daten eingeben via Hotspot-Setup.        │
│  Danach läuft alles automatisch.                        │
│                                                          │
│  03 ─────────────────────────────────────────            │
│  Tracken                                                 │
│  Betriebsstunden, Wartungsintervalle und History        │
│  jederzeit im Browser abrufbar.                         │
└──────────────────────────────────────────────────────────┘
```

- Nummerierung 01/02/03 in orange Mono-Font, klein
- Horizontaler Divider nach jeder Nummer
- Alternativ auf Desktop: 3 Columns nebeneinander

---

### 4. `#specs` – Technische Daten

**Zwei-Spalten-Layout**: Links Feature-Liste, rechts Foto oder technische Zeichnung.

```
┌───────────────────┬──────────────────────┐
│  TECHNISCHE       │                      │
│  SPEZIFIKATIONEN  │   [PLATINEN-FOTO     │
│                   │    oder 3D-Render]   │
│  Mikrocontroller  │                      │
│  ESP32 (WEMOS     │                      │
│  D1 Mini)         │                      │
│                   │                      │
│  Stromversorgung  │                      │
│  7–35V via        │                      │
│  Mini360 Buck     │                      │
│  ...              │                      │
└───────────────────┴──────────────────────┘
```

**Spec-Tabelle (Daten):**

| Feld | Wert |
|---|---|
| Mikrocontroller | ESP32 (WEMOS D1 Mini) |
| Eingangsspannung | 7–35 V DC |
| Stromverbrauch (aktiv) | ~150 mA |
| Stromverbrauch (Sleep) | < 1 mA |
| Verbindung | WiFi 2.4 GHz (WPA2) |
| Datenspeicherung | EEPROM lokal + Cloud-Sync |
| Zündungserkennung | Spannungsüberwachung (Schwellwert konfigurierbar) |
| Gehäuse | 3D-gedruckt (PETG), IP-geschützt |
| Anschluss | KTM OEM-Connector (3-pin / 4-pin je nach Modell) |
| App / Dashboard | Web-App (Browser, kein App-Download nötig) |
| Garantie | 12 Monate |

Darstellung: Abwechselnd helle/dunkle Zeilen (`surface` / transparent), Mono-Font für Werte.

---

### 5. `#kompatibilitaet` – Passt zu deinem Bike

Kurze Section, visuell simpel:

```
┌──────────────────────────────────────────┐
│  KOMPATIBILITÄT                          │
│                                          │
│  ✓  KTM EXC / EXC-F  (2012+)           │
│  ✓  KTM SX / SXF                        │
│  ✓  Husqvarna FE / TE                   │
│  ✓  GASGAS EC / MC                       │
│  ⚡  Andere Bikes auf Anfrage            │
└──────────────────────────────────────────┘
```

- Grüne Checkmarks (Tailwind `text-green-400`) für bestätigte Modelle
- Blitz-Icon für „auf Anfrage"
- Optional: kleines KTM-Logo-ähnliches Motiv (kein offizielles Branding!)

---

### 6. `#kaufen` – Bestellen

**Produktkarte + Bestellformular** (Phase 1: Formular → Supabase / E-Mail):

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  MOTOTRACKER                                        │
│  ─────────────────────────────────────              │
│                                                     │
│  [PRODUKTBILD]      Inkl. Kabelbaum & Connector     │
│                     Inkl. Ersteinrichtung via App   │
│                     Inkl. 12 Monate Cloud-Zugang    │
│                                                     │
│  € 79,– *                    [ Jetzt bestellen ]    │
│  * inkl. MwSt., zzgl. Versand                       │
│                                                     │
│  ────────────────────────────────────────────────   │
│                                                     │
│  Vorname:  [          ]  Nachname:  [          ]    │
│  E-Mail:   [                                   ]    │
│  Modell:   [  Dropdown: KTM EXC-F 350, ...    ]    │
│  Nachricht (optional): [                       ]    │
│                                                     │
│                         [ Bestellung absenden ]     │
└─────────────────────────────────────────────────────┘
```

- Preis groß, Mono-Font, orange
- Formular: Tailwind-styled Inputs, dunkler Hintergrund, orange Focus-Ring
- Submit → API Route `/api/order` → schreibt in Supabase-Tabelle `orders`
- Danach: Inline-Success-Message (kein Page-Reload)
- **Phase 2:** Stripe Checkout Session statt Formular

---

### 7. `FAQ`

Accordion-Komponente, 5–6 häufige Fragen:

- Funktioniert MotoTracker ohne Handyempfang?
- Muss ich etwas installieren (App)?
- Ist die Montage reversibel?
- Was passiert wenn kein WiFi in der Nähe ist?
- Wie lange hält der Akku / Wie wird er versorgt?
- Bekomme ich Updates?

---

### 8. `Footer`

```
MOTOTRACKER          © 2025  ·  Kontakt  ·  Impressum  ·  Datenschutz
```

- Minimalistisch, einzeilig auf Desktop
- Impressum & Datenschutz: eigene Unterseiten `/impressum`, `/datenschutz`

---

## Ordnerstruktur (Next.js App Router)

```
mototracker-web/
├── app/
│   ├── layout.tsx            # Root Layout (Fonts, Metadata)
│   ├── page.tsx              # Landing Page (alle Sections)
│   ├── impressum/
│   │   └── page.tsx
│   ├── datenschutz/
│   │   └── page.tsx
│   └── api/
│       └── order/
│           └── route.ts      # POST-Handler → Supabase
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Specs.tsx
│   ├── Compatibility.tsx
│   ├── Order.tsx             # Formular + Produktkarte
│   ├── FAQ.tsx
│   └── Footer.tsx
├── lib/
│   └── supabase.ts           # Supabase-Client
├── public/
│   └── images/               # Produktfotos hier ablegen
├── styles/
│   └── globals.css           # Tailwind Directives + CSS Vars
├── tailwind.config.ts
├── next.config.ts
├── .env.local                # SUPABASE_URL, SUPABASE_ANON_KEY
└── CLAUDE.md                 # Diese Datei (Projektreferenz)
```

---

## Supabase Setup

### Tabelle `orders`

```sql
create table orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  bike_model text,
  message text,
  status text default 'pending'  -- pending | confirmed | shipped
);
```

### `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

---

## API Route `/api/order`

```ts
// app/api/order/route.ts
import { createClient } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const supabase = createClient()

  const { error } = await supabase.from('orders').insert([body])

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
```

---

## Animationen (Framer Motion)

Nur dort einsetzen wo sie etwas erzählen:

- **Hero Headline:** Fade-in + leichtes Slide-up beim Load
- **HowItWorks Steps:** Scroll-triggered Fade-in, nacheinander (stagger 0.15s)
- **Spec-Rows:** keine Animation (zu viel = unruhig)
- **Order-Button:** Subtle Scale auf Hover (CSS reicht, kein Framer nötig)

---

## Entwicklungs-Reihenfolge (empfohlen)

1. `layout.tsx` + `globals.css` (Fonts, CSS Vars, Tailwind)
2. `Navbar.tsx` (sticky, mobile-ready)
3. `Hero.tsx` (Statement + CTA)
4. `HowItWorks.tsx` (3 Steps)
5. `Specs.tsx` (Tabelle + Foto-Placeholder)
6. `Compatibility.tsx` (Liste)
7. `Order.tsx` (Formular + Supabase)
8. `FAQ.tsx` (Accordion)
9. `Footer.tsx`
10. Impressum + Datenschutz Unterseiten
11. SEO: `metadata` in `layout.tsx` + `og:image`
12. Responsive Check (Mobile first!)

---

## SEO / Metadata

```ts
// app/layout.tsx
export const metadata = {
  title: 'MotoTracker – Betriebsstunden-Tracker für Motorräder',
  description: 'Automatisches Tracking deiner Motorlaufzeit. Plug & Play, WiFi-Sync, Webdashboard. Für KTM, Husqvarna, GASGAS und mehr.',
  openGraph: {
    title: 'MotoTracker',
    description: 'Kein Display? Kein Problem.',
    images: ['/images/og-image.jpg'],
  },
}
```

---

## Preisgestaltung (Referenz aus Kalkulation)

| Variante | Preis |
|---|---|
| Standard (WiFi, Cloud 1 Jahr) | € 79,– |
| Pro (+ Premium Dashboard, unbegrenzt) | € 99,– (Phase 2) |
| Versand AT | € 4,90 |
| Versand DE/EU | € 6,90 |

---

## Offene TODOs (für später)

- [ ] Echte Produktfotos einbauen (ESP32-Einheit auf KTM montiert)
- [ ] Stripe Checkout integrieren (Phase 2)
- [ ] Admin-Dashboard für Bestellübersicht (Supabase Table Editor reicht vorerst)
- [ ] E-Mail-Bestätigung an Kunden via Resend oder Supabase Edge Functions
- [ ] DSGVO-konforme Cookie-Banner-Komponente
- [ ] Google Analytics / Plausible (datenschutzfreundlich)
