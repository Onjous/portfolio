/**
 * MIKO STUDIO — single source of truth.
 *
 * Studio details, contact, social links and all project data live here.
 * UI strings live in src/i18n/dictionary.ts.
 *
 * Screenshots: add a WebP/JPG to src/assets/projects/<slug>/, import it
 * below and reference it from `cover` or `screens`. Static imports give
 * next/image the real dimensions, so screenshots are never stretched.
 * A project without images falls back to a clearly labelled temporary visual.
 */

import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";

import atelierHome from "@/assets/projects/atelier-auto/home.webp";
import atelierPricing from "@/assets/projects/atelier-auto/pricing.webp";
import brutHome from "@/assets/projects/brut/home.webp";
import brutBooking from "@/assets/projects/brut/booking.webp";
import coffeeHome from "@/assets/projects/coffee-bakery/home.webp";
import coffeeMenu from "@/assets/projects/coffee-bakery/menu.webp";
import aetherHome from "@/assets/projects/aether-one/home.webp";
import aetherExploded from "@/assets/projects/aether-one/exploded.webp";
import arkadaHome from "@/assets/projects/arkada/home.webp";
import arkadaTechnology from "@/assets/projects/arkada/technology.webp";
import arkadaPricing from "@/assets/projects/arkada/pricing.webp";
import arkadaMobileHome from "@/assets/projects/arkada/mobile-home.webp";
import arkadaMobileServices from "@/assets/projects/arkada/mobile-services.webp";
import brzozoweHome from "@/assets/projects/brzozowe/home.webp";
import brzozoweBooking from "@/assets/projects/brzozowe/booking.webp";
import brzozoweTeam from "@/assets/projects/brzozowe/team.webp";
import brzozoweMobileHome from "@/assets/projects/brzozowe/mobile-home.webp";
import brzozoweMobileContact from "@/assets/projects/brzozowe/mobile-contact.webp";
import beyondHome from "@/assets/projects/beyond-earth/home.webp";

export type SocialLink = { label: string; href: string };

export type ProjectImage = {
  /** Static import of a screenshot. Leave undefined to show the temporary visual. */
  src?: StaticImageData;
  alt: Localized;
};

export type ProjectScreen = ProjectImage & {
  label: Localized;
  /** desktop = full-width frame, mobile = portrait frame shown in pairs. */
  kind: "desktop" | "mobile";
};

export type ProjectArtKind = "atelier" | "brut" | "coffee" | "aether";

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  summary: Localized;
  concept: Localized;
  direction: { title: Localized; text: Localized }[];
  palette: { name: Localized; hex: string }[];
  typography: Localized;
  keywords: Localized<string[]>;
  scope: Localized<string[]>;
  /** Card / case-study summary: the brief and what was delivered. */
  brief: { task: Localized; done: Localized<string[]> };
  /** Live demo URL. Leave undefined to show "coming soon" instead of a link. */
  liveUrl?: string;
  cover: ProjectImage;
  screens: ProjectScreen[];
  /** Fallback art direction used only while screenshots are missing. */
  art: ProjectArtKind;
  theme: { tint: string; accent: string };
};

export const site = {
  name: "MIKO STUDIO",
  shortName: "MIKO",
  tagline: "Digital Design & Development.",
  founder: "Mikołaj",
  /**
   * Production URL used for canonical links, hreflang, sitemap and Open Graph.
   * NEXT_PUBLIC_SITE_URL overrides it; Vercel production builds use the
   * studio's public address, other builds fall back to their own domain.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_ENV === "production"
      ? "https://miko-studio.vercel.app"
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  email: "nikolaidod22@gmail.com",
  /**
   * Phone shown in the contact section, e.g. { display: "+48 600 000 000", href: "tel:+48600000000" }.
   * Leave null to show e-mail and the contact form only.
   */
  phone: null as { display: string; href: string } | null,
  /** Starting price of the website redesign offer (shown in the offer section). */
  priceFrom: "2500 zł",
  socials: [{ label: "GitHub", href: "https://github.com/Onjous" }] as SocialLink[],
  /** Section anchors used by the navigation. */
  nav: [
    { key: "work", hash: "projekty" },
    { key: "offer", hash: "oferta" },
    { key: "studio", hash: "studio" },
    { key: "process", hash: "proces" },
  ] as const,
};

export const projects: Project[] = [
  {
    slug: "arkada",
    index: "01",
    name: "Arkada",
    category: "Dental Clinic",
    summary: {
      pl: "Strona kliniki stomatologicznej w spokojnym, premium stylu — z cennikiem, technologiami i zapisem na wizytę w trzech krokach.",
      en: "A calm, premium dental clinic website — with pricing, technology pages and a three-step appointment request.",
    },
    concept: {
      pl: "Arkada to fikcyjna klinika stomatologiczna. Koncept „architektonicznego luksusu” buduje zaufanie spokojem: łuki, kość słoniowa, granat i szałwia, smukły szeryf w nagłówkach. Pacjent szybko znajduje to, czego szuka — zakres leczenia, ceny, sprzęt i lekarzy — a umówienie wizyty zajmuje chwilę.",
      en: "Arkada is a fictional dental clinic. The “architectural luxury” concept builds trust through calm: arches, ivory, navy and sage, a slender serif for headlines. Patients quickly find what they need — treatments, prices, equipment and doctors — and requesting a visit takes a moment.",
    },
    direction: [
      {
        title: { pl: "Spokój zamiast stresu", en: "Calm instead of stress" },
        text: {
          pl: "Jasne tło, łukowe kadry i dużo powietrza — strona uspokaja, zanim pacjent przekroczy próg gabinetu.",
          en: "Light backgrounds, arched frames and plenty of air — the site reassures before the patient walks in.",
        },
      },
      {
        title: { pl: "Technologia prostym językiem", en: "Technology in plain words" },
        text: {
          pl: "Każde urządzenie opisane z perspektywy pacjenta: do czego służy i co mu daje.",
          en: "Each piece of equipment explained from the patient’s side: what it does and why it matters.",
        },
      },
      {
        title: { pl: "Wizyta w trzech krokach", en: "A visit in three steps" },
        text: {
          pl: "Formularz z wyborem usług, terminem i zgodą RODO. W wersji demo nic nie jest wysyłane.",
          en: "A form with service choice, preferred time and GDPR consent. In the demo, nothing is submitted.",
        },
      },
    ],
    palette: [
      { name: { pl: "Kość słoniowa", en: "Ivory" }, hex: "#F5F3EE" },
      { name: { pl: "Granat", en: "Navy" }, hex: "#182A35" },
      { name: { pl: "Szałwia", en: "Sage" }, hex: "#87999A" },
      { name: { pl: "Piasek", en: "Sand" }, hex: "#B9A98E" },
    ],
    typography: {
      pl: "Smukły szeryf z kursywą w nagłówkach i czytelny grotesk w tekście.",
      en: "A slender serif with italics for headlines and a readable grotesque for text.",
    },
    keywords: { pl: ["Precyzja", "Spokój", "Zaufanie"], en: ["Precision", "Calm", "Trust"] },
    scope: { pl: ["Projekt UI", "Cennik i podstrony usług", "Formularz wizyty", "Development", "SEO lokalne"], en: ["UI design", "Pricing and service pages", "Appointment form", "Development", "Local SEO"] },
    brief: {
      task: {
        pl: "Klinika z pełnym zakresem leczenia potrzebuje strony, która wygląda tak nowocześnie jak jej gabinety — i skraca drogę do umówienia wizyty.",
        en: "A full-service clinic needs a site that looks as modern as its surgeries — and shortens the path to booking a visit.",
      },
      done: {
        pl: ["Identyfikacja „architektoniczny luksus” z autorskim logo", "Strony usług, technologii, zespołu i cennika", "Formularz wizyty w 3 krokach ze zgodą RODO", "Wersja mobilna i SEO lokalne"],
        en: ["“Architectural luxury” identity with an original logo", "Service, technology, team and pricing pages", "Three-step appointment form with GDPR consent", "Mobile version and local SEO"],
      },
    },
    cover: { src: arkadaHome, alt: { pl: "Arkada — strona główna kliniki stomatologicznej", en: "Arkada — dental clinic homepage" } },
    screens: [
      { kind: "desktop", src: arkadaHome, label: { pl: "Strona główna", en: "Homepage" }, alt: { pl: "Arkada — strona główna", en: "Arkada — homepage" } },
      {
        kind: "desktop",
        src: arkadaTechnology,
        label: { pl: "Technologie", en: "Technology" },
        alt: { pl: "Arkada — sekcja technologii na granatowym tle", en: "Arkada — technology section on navy" },
      },
      { kind: "desktop", src: arkadaPricing, label: { pl: "Cennik", en: "Pricing" }, alt: { pl: "Arkada — cennik", en: "Arkada — price list" } },
      { kind: "mobile", src: arkadaMobileHome, label: { pl: "Telefon — start", en: "Mobile — home" }, alt: { pl: "Arkada — strona główna na telefonie", en: "Arkada — homepage on a phone" } },
      { kind: "mobile", src: arkadaMobileServices, label: { pl: "Telefon — usługi", en: "Mobile — services" }, alt: { pl: "Arkada — usługi na telefonie", en: "Arkada — services on a phone" } },
    ],
    art: "coffee",
    theme: { tint: "rgba(185, 169, 142, 0.2)", accent: "#B9A98E" },
  },
  {
    slug: "brzozowe",
    index: "02",
    name: "Brzozowe",
    category: "Veterinary Clinic",
    summary: {
      pl: "Ciepła, redakcyjna strona przychodni weterynaryjnej — zespół, usługi i kreator wizyty krok po kroku.",
      en: "A warm, editorial veterinary clinic website — team, services and a step-by-step visit planner.",
    },
    concept: {
      pl: "Brzozowe Centrum Weterynarii to fikcyjna przychodnia dla psów i kotów. Leśna zieleń, kremowe tło i elegancki szeryf dają poczucie spokoju i opieki. Opiekun zwierzęcia od razu widzi, kto się czym zajmuje, i może zaplanować wizytę bez dzwonienia.",
      en: "Brzozowe Veterinary Centre is a fictional clinic for dogs and cats. Forest green, a cream background and an elegant serif convey calm and care. Owners see at once who treats what, and can plan a visit without phoning.",
    },
    direction: [
      {
        title: { pl: "Ludzie na pierwszym planie", en: "People first" },
        text: {
          pl: "Zespół i specjalizacje lekarzy pokazane czytelnie — z linkami do usług, którymi się zajmują.",
          en: "The team and their specialisms are clear — linked to the services each vet leads.",
        },
      },
      {
        title: { pl: "Wizyta w sześciu krokach", en: "A visit in six steps" },
        text: {
          pl: "Pacjent, usługa, lekarz, termin, dane i podsumowanie. Wersja demonstracyjna — nic nie jest wysyłane.",
          en: "Patient, service, vet, time, details and summary. A demo flow — nothing is submitted.",
        },
      },
      {
        title: { pl: "Spokojna zieleń", en: "Quiet green" },
        text: {
          pl: "Leśna zieleń i beże zamiast klinicznej bieli — strona kojarzy się z troską, nie z lękiem.",
          en: "Forest green and beige instead of clinical white — the site feels like care, not anxiety.",
        },
      },
    ],
    palette: [
      { name: { pl: "Kość", en: "Ivory" }, hex: "#F7F6F1" },
      { name: { pl: "Las", en: "Forest" }, hex: "#24483D" },
      { name: { pl: "Szałwia", en: "Sage" }, hex: "#A7B99A" },
      { name: { pl: "Piasek", en: "Sand" }, hex: "#E9E1D4" },
    ],
    typography: {
      pl: "Elegancki szeryf w nagłówkach, przyjazny grotesk w tekście i monospace w detalach.",
      en: "An elegant serif for headlines, a friendly grotesque for text and monospace for details.",
    },
    keywords: { pl: ["Troska", "Spokój", "Zaufanie"], en: ["Care", "Calm", "Trust"] },
    scope: { pl: ["Projekt UI", "Kreator wizyty", "Podstrony usług", "Development"], en: ["UI design", "Visit planner", "Service pages", "Development"] },
    brief: {
      task: {
        pl: "Przychodnia ma wielu specjalistów, ale pacjenci nie wiedzą, do kogo się zapisać. Strona ma to uporządkować i ułatwić umówienie wizyty.",
        en: "The clinic has many specialists, but owners don’t know whom to book. The site should make that clear and make booking easy.",
      },
      done: {
        pl: ["Usługi powiązane z lekarzami, którzy je prowadzą", "Kreator wizyty w 6 krokach", "Galeria i strona pacjentów", "Wersja mobilna z szybkim kontaktem"],
        en: ["Services linked to the vets who lead them", "Six-step visit planner", "Gallery and patients page", "Mobile version with quick contact"],
      },
    },
    cover: { src: brzozoweHome, alt: { pl: "Brzozowe — strona główna przychodni weterynaryjnej", en: "Brzozowe — veterinary clinic homepage" } },
    screens: [
      { kind: "desktop", src: brzozoweHome, label: { pl: "Strona główna", en: "Homepage" }, alt: { pl: "Brzozowe — strona główna", en: "Brzozowe — homepage" } },
      {
        kind: "desktop",
        src: brzozoweBooking,
        label: { pl: "Kreator wizyty", en: "Visit planner" },
        alt: { pl: "Brzozowe — kreator umawiania wizyty w sześciu krokach", en: "Brzozowe — six-step visit planner" },
      },
      { kind: "desktop", src: brzozoweTeam, label: { pl: "Zespół", en: "Team" }, alt: { pl: "Brzozowe — strona zespołu", en: "Brzozowe — team page" } },
      { kind: "mobile", src: brzozoweMobileHome, label: { pl: "Telefon — start", en: "Mobile — home" }, alt: { pl: "Brzozowe — strona główna na telefonie", en: "Brzozowe — homepage on a phone" } },
      { kind: "mobile", src: brzozoweMobileContact, label: { pl: "Telefon — kontakt", en: "Mobile — contact" }, alt: { pl: "Brzozowe — kontakt na telefonie", en: "Brzozowe — contact on a phone" } },
    ],
    art: "atelier",
    theme: { tint: "rgba(36, 72, 61, 0.35)", accent: "#A7B99A" },
  },
  {
    slug: "atelier-auto",
    index: "03",
    name: "Atelier Auto",
    category: "Automotive Detailing",
    summary: {
      pl: "Detailing premium pokazany jak praca jubilera — światło na lakierze, spokój i precyzja.",
      en: "Premium detailing presented like fine jewellery — light on paintwork, calm and precision.",
    },
    concept: {
      pl: "Detailing to rzemiosło precyzji. Koncept traktuje lakier jak lustro: ciemne kadry, światło prowadzone po krawędziach karoserii i typografia, która łączy smukły grotesk z elegancką kursywą. Strona prowadzi od pierwszego wrażenia do konkretnej wyceny.",
      en: "Detailing is a craft of precision. The concept treats paint like a mirror: dark frames, light traced along the bodywork and typography pairing a slender grotesque with an elegant italic. The site leads from first impression to a concrete estimate.",
    },
    direction: [
      {
        title: { pl: "Światło jako narracja", en: "Light as narrative" },
        text: {
          pl: "Ciemne, nocne kadry i refleksy na karoserii budują nastrój premium bez zbędnych ozdobników.",
          en: "Dark, after-hours imagery and reflections on bodywork build a premium mood without decoration.",
        },
      },
      {
        title: { pl: "Wycena bez tajemnic", en: "Transparent pricing" },
        text: {
          pl: "Interaktywny kalkulator — rozmiar auta, stan lakieru i pakiety usług — pokazuje przedział ceny jeszcze przed kontaktem.",
          en: "An interactive estimator — vehicle size, paint condition and service packages — shows a price range before the first call.",
        },
      },
      {
        title: { pl: "Techniczny spokój", en: "Technical calm" },
        text: {
          pl: "Szerokie odstępy, wąska paleta i rozstrzelone kapitaliki. Usługi opisane jak specyfikacja, nie jak reklama.",
          en: "Generous spacing, a narrow palette and tracked capitals. Services read like a specification, not an advert.",
        },
      },
    ],
    palette: [
      { name: { pl: "Noc", en: "Night" }, hex: "#0B1116" },
      { name: { pl: "Grafit", en: "Graphite" }, hex: "#1A1D21" },
      { name: { pl: "Szampan", en: "Champagne" }, hex: "#CDB892" },
      { name: { pl: "Kość", en: "Bone" }, hex: "#ECEAE4" },
    ],
    typography: {
      pl: "Lekki, smukły grotesk w nagłówkach i szeryfowa kursywa jako akcent.",
      en: "A light, slender grotesque for headlines, with a serif italic as the accent.",
    },
    keywords: { pl: ["Precyzja", "Refleks", "Detal"], en: ["Precision", "Reflection", "Detail"] },
    scope: { pl: ["Projekt UI", "Kalkulator wyceny", "Development", "Motion"], en: ["UI design", "Price estimator", "Development", "Motion"] },
    brief: {
      task: {
        pl: "Pokazać detailing premium tak, żeby klient od razu poczuł jakość — i poznał orientacyjną cenę jeszcze przed telefonem.",
        en: "Present premium detailing so visitors feel the quality at once — and see an indicative price before they call.",
      },
      done: {
        pl: ["Ciemna, „nocna” identyfikacja z szampańskim akcentem", "Interaktywny kalkulator wyceny", "Usługi opisane jak specyfikacja", "Animacje i wersja mobilna"],
        en: ["A dark, after-hours identity with a champagne accent", "Interactive price estimator", "Services written like a spec sheet", "Motion and a mobile version"],
      },
    },
    liveUrl: "https://atelier-auto-premium.vercel.app",
    cover: { src: atelierHome, alt: { pl: "Atelier Auto — strona główna", en: "Atelier Auto — homepage" } },
    screens: [
      { kind: "desktop", src: atelierHome, label: { pl: "Strona główna", en: "Homepage" }, alt: { pl: "Atelier Auto — strona główna", en: "Atelier Auto — homepage" } },
      {
        kind: "desktop",
        src: atelierPricing,
        label: { pl: "Kalkulator wyceny", en: "Price estimator" },
        alt: { pl: "Atelier Auto — kalkulator wyceny usług", en: "Atelier Auto — service price estimator" },
      },
    ],
    art: "atelier",
    theme: { tint: "rgba(150, 170, 190, 0.2)", accent: "#CDB892" },
  },
  {
    slug: "brut",
    index: "04",
    name: "Brut",
    category: "Barbershop",
    summary: {
      pl: "Surowa, pewna siebie identyfikacja barbershopu — czerń, kość i jeden rdzawy akcent.",
      en: "A raw, confident barbershop identity — black, bone and a single rust accent.",
    },
    concept: {
      pl: "Konkretnie, bez ozdobników. BRUT to strona zbudowana na kontraście: ciemna fotografia, ciężka, wąska typografia i krótkie komunikaty — jak dobre cięcie. Najważniejsza ścieżka prowadzi prosto do rezerwacji.",
      en: "Direct, no frills. BRUT is built on contrast: dark photography, heavy condensed type and short statements — like a good cut. The key path leads straight to booking.",
    },
    direction: [
      {
        title: { pl: "Ciężka typografia", en: "Heavy type" },
        text: {
          pl: "Wąski, gruby krój w ogromnej skali i rdzawe kropki jako znak rozpoznawczy marki.",
          en: "A condensed, heavy typeface at huge scale, with rust full stops as the brand signature.",
        },
      },
      {
        title: { pl: "Rezerwacja w trzech krokach", en: "Booking in three steps" },
        text: {
          pl: "Usługa, barber, termin — prosty formularz z cenami i czasem trwania. W wersji demo nic nie jest wysyłane.",
          en: "Service, barber, time — a simple flow with prices and durations. In the demo, nothing is submitted.",
        },
      },
      {
        title: { pl: "Jeden akcent", en: "One accent" },
        text: {
          pl: "Rdzawy kolor pojawia się tylko tam, gdzie prowadzi wzrok albo decyzję.",
          en: "Rust appears only where it guides the eye or a decision.",
        },
      },
    ],
    palette: [
      { name: { pl: "Czerń", en: "Black" }, hex: "#181818" },
      { name: { pl: "Grafit", en: "Graphite" }, hex: "#2A2A27" },
      { name: { pl: "Rdza", en: "Rust" }, hex: "#B35D3E" },
      { name: { pl: "Kość", en: "Bone" }, hex: "#F0EFE9" },
    ],
    typography: {
      pl: "Wąski, ciężki grotesk w nagłówkach i monospace w detalach.",
      en: "A heavy condensed grotesque for headlines, monospace for details.",
    },
    keywords: { pl: ["Kontrast", "Rzemiosło", "Charakter"], en: ["Contrast", "Craft", "Character"] },
    scope: { pl: ["Identyfikacja", "Projekt UI", "Rezerwacja online", "Development"], en: ["Identity", "UI design", "Online booking", "Development"] },
    brief: {
      task: {
        pl: "Wyróżnić barbershop na tle typowych stron i skrócić drogę od wejścia na stronę do rezerwacji.",
        en: "Make a barbershop stand out from template sites and shorten the path from landing to booking.",
      },
      done: {
        pl: ["Surowa identyfikacja: czerń, kość i rdzawy akcent", "Rezerwacja w 3 krokach: usługa, barber, termin", "Cennik z czasem trwania usług", "Wersja mobilna"],
        en: ["A raw identity: black, bone and a rust accent", "Three-step booking: service, barber, time", "Price list with durations", "Mobile version"],
      },
    },
    liveUrl: "https://brut-barber-shop.vercel.app",
    cover: { src: brutHome, alt: { pl: "Brut — strona główna", en: "Brut — homepage" } },
    screens: [
      { kind: "desktop", src: brutHome, label: { pl: "Strona główna", en: "Homepage" }, alt: { pl: "Brut — strona główna", en: "Brut — homepage" } },
      {
        kind: "desktop",
        src: brutBooking,
        label: { pl: "Rezerwacja", en: "Booking" },
        alt: { pl: "Brut — formularz rezerwacji wizyty", en: "Brut — appointment booking form" },
      },
    ],
    art: "brut",
    theme: { tint: "rgba(179, 93, 62, 0.18)", accent: "#B35D3E" },
  },
  {
    slug: "coffee-bakery",
    index: "05",
    name: "Coffee & Bakery",
    category: "Hospitality",
    summary: {
      pl: "Ciepła, redakcyjna strona kawiarni z piekarnią — menu jak z gazety i poranne bułki.",
      en: "A warm, editorial site for a coffee shop and bakehouse — a newspaper-style menu and morning buns.",
    },
    concept: {
      pl: "Ninepence to fikcyjna kawiarnia z piekarnią na zapleczu. Koncept łączy ciepłą, kremową paletę z charakterną szeryfową typografią i prostym, codziennym językiem. Zamiast katalogu produktów — strona, która brzmi jak ludzie zza lady.",
      en: "Ninepence is a fictional coffee shop with a bakery in the back. The concept pairs a warm, creamy palette with characterful serif type and plain, everyday language. Instead of a product catalogue — a site that sounds like the people behind the counter.",
    },
    direction: [
      {
        title: { pl: "Menu jak gazeta", en: "A newspaper menu" },
        text: {
          pl: "Kropkowane linie prowadzące do cen, krótkie opisy i sezonowe pozycje oznaczone etykietą.",
          en: "Dotted leaders to prices, short descriptions and seasonal items flagged with a label.",
        },
      },
      {
        title: { pl: "Ciepła paleta", en: "Warm palette" },
        text: {
          pl: "Krem, papier pakowy i espresso — kolory, które od razu kojarzą się z miejscem.",
          en: "Cream, kraft paper and espresso — colours that instantly feel like the place.",
        },
      },
      {
        title: { pl: "Informacje pod ręką", en: "Essentials at hand" },
        text: {
          pl: "Status „otwarte teraz” w nawigacji i godziny otwarcia zawsze w zasięgu wzroku.",
          en: "An “open now” status in the navigation and opening hours always in view.",
        },
      },
    ],
    palette: [
      { name: { pl: "Krem", en: "Cream" }, hex: "#F0EBE1" },
      { name: { pl: "Papier", en: "Kraft" }, hex: "#C5AE92" },
      { name: { pl: "Rdza", en: "Rust" }, hex: "#B4502F" },
      { name: { pl: "Espresso", en: "Espresso" }, hex: "#1F1A17" },
    ],
    typography: {
      pl: "Wyrazisty szeryf w nagłówkach i przyjazny grotesk w treści.",
      en: "A characterful serif for headlines and a friendly grotesque for body text.",
    },
    keywords: { pl: ["Ciepło", "Rytuał", "Gościnność"], en: ["Warmth", "Ritual", "Hospitality"] },
    scope: { pl: ["Projekt UI", "Development"], en: ["UI design", "Development"] },
    brief: {
      task: {
        pl: "Strona lokalnej kawiarni, która brzmi jak ludzie zza lady — z menu i godzinami otwarcia zawsze pod ręką.",
        en: "A local coffee shop site that sounds like the people behind the counter — with the menu and hours always at hand.",
      },
      done: {
        pl: ["Menu w stylu gazety z cenami", "Status „otwarte teraz” w nawigacji", "Ciepła paleta i szeryfowa typografia", "Wersja mobilna"],
        en: ["Newspaper-style menu with prices", "“Open now” status in the navigation", "Warm palette and serif typography", "Mobile version"],
      },
    },
    liveUrl: "https://coffe-bakehouse.vercel.app",
    cover: { src: coffeeHome, alt: { pl: "Coffee & Bakery (Ninepence) — strona główna", en: "Coffee & Bakery (Ninepence) — homepage" } },
    screens: [
      {
        kind: "desktop",
        src: coffeeHome,
        label: { pl: "Strona główna", en: "Homepage" },
        alt: { pl: "Coffee & Bakery (Ninepence) — strona główna", en: "Coffee & Bakery (Ninepence) — homepage" },
      },
      { kind: "desktop", src: coffeeMenu, label: { pl: "Menu", en: "Menu" }, alt: { pl: "Coffee & Bakery (Ninepence) — menu", en: "Coffee & Bakery (Ninepence) — menu" } },
    ],
    art: "coffee",
    theme: { tint: "rgba(180, 80, 47, 0.18)", accent: "#B4502F" },
  },
  {
    slug: "beyond-earth",
    index: "06",
    name: "Beyond Earth",
    category: "Interactive Experience",
    summary: {
      pl: "Interaktywna podróż do sześciu planet poza Układem Słonecznym — mapa gwiazd, eksplorator 3D i prawdziwe dane NASA.",
      en: "An interactive journey to six planets beyond the Solar System — a star map, a 3D explorer and real NASA data.",
    },
    concept: {
      pl: "Beyond Earth to autorskie doświadczenie edukacyjne: od mapy gwiazd, przez kinową podróż, po trójwymiarową planetę i porównanie z Ziemią. Każda liczba pochodzi z NASA Exoplanet Archive i ma oznaczony status — zmierzona, wyliczona albo z modelu.",
      en: "Beyond Earth is a self-initiated educational experience: from a star map, through a cinematic journey, to a 3D planet and a comparison with Earth. Every figure comes from the NASA Exoplanet Archive and is labelled as measured, derived or modelled.",
    },
    direction: [
      {
        title: { pl: "Kino w przeglądarce", en: "Cinema in the browser" },
        text: {
          pl: "Jedna scena WebGL prowadzi od mapy gwiazd do planety — bez przeładowań strony.",
          en: "A single WebGL scene leads from the star map to the planet — with no page reloads.",
        },
      },
      {
        title: { pl: "Uczciwe dane", en: "Honest data" },
        text: {
          pl: "Sposób zapisu liczby mówi, czy wartość jest zmierzona, wyliczona czy szacowana.",
          en: "The way each number is drawn tells you whether it is measured, derived or estimated.",
        },
      },
      {
        title: { pl: "Przewodnik COSMO", en: "COSMO the guide" },
        text: {
          pl: "Mały astronauta podpowiada, co zrobić dalej, więc doświadczenie nie wymaga instrukcji.",
          en: "A small astronaut suggests what to do next, so the experience needs no manual.",
        },
      },
    ],
    palette: [
      { name: { pl: "Próżnia", en: "Void" }, hex: "#03040A" },
      { name: { pl: "Północ", en: "Midnight" }, hex: "#070B1A" },
      { name: { pl: "Gwiazda", en: "Starlight" }, hex: "#E9ECF5" },
      { name: { pl: "Poświata", en: "Glow" }, hex: "#8EA8FF" },
    ],
    typography: {
      pl: "Szeroki grotesk w tytułach, neutralny grotesk w tekście i monospace w danych.",
      en: "A wide grotesque for titles, a neutral grotesque for text and monospace for data.",
    },
    keywords: { pl: ["Odkrywanie", "Skala", "Ciekawość"], en: ["Discovery", "Scale", "Curiosity"] },
    scope: { pl: ["Koncept", "Projekt UI", "WebGL / 3D", "Development"], en: ["Concept", "UI design", "WebGL / 3D", "Development"] },
    brief: {
      task: {
        pl: "Pokazać złożone dane naukowe tak, żeby chciało się je odkrywać — zrozumiale dla każdego, bez upraszczania faktów.",
        en: "Present complex scientific data so people want to explore it — clear for anyone, without bending the facts.",
      },
      done: {
        pl: ["Mapa gwiazd i kinowa podróż w WebGL", "Eksplorator planet 3D i porównanie z Ziemią", "Dane z NASA z oznaczeniem pewności", "Wersja na telefon i tryb bez WebGL"],
        en: ["WebGL star map and cinematic journey", "3D planet explorer and Earth comparison", "NASA data with confidence labels", "Mobile version and a no-WebGL fallback"],
      },
    },
    cover: { src: beyondHome, alt: { pl: "Beyond Earth — ekran startowy", en: "Beyond Earth — start screen" } },
    screens: [
      { kind: "desktop", src: beyondHome, label: { pl: "Ekran startowy", en: "Start screen" }, alt: { pl: "Beyond Earth — ekran startowy z mapą gwiazd", en: "Beyond Earth — start screen over the star map" } },
    ],
    art: "aether",
    theme: { tint: "rgba(142, 168, 255, 0.18)", accent: "#8EA8FF" },
  },
  {
    slug: "aether-one",
    index: "07",
    name: "Aether One",
    category: "Premium Audio / Product Concept",
    summary: {
      pl: "Koncept premiery słuchawek premium — produkt pokazany scena po scenie.",
      en: "A launch concept for premium headphones — the product revealed scene by scene.",
    },
    concept: {
      pl: "Koncept strony premierowej dla słuchawek, prezentowanych jak obiekt w galerii. Głęboka czerń, miedziane światło i precyzyjne opisy techniczne. Strona prowadzi przez produkt scena po scenie — od pierwszego wrażenia po rozłożenie konstrukcji na części.",
      en: "A launch page concept for headphones presented like an object in a gallery. Deep black, copper light and precise technical captions. The site guides you through the product scene by scene — from first impression to the construction taken apart.",
    },
    direction: [
      {
        title: { pl: "Produkt jako bohater", en: "Product as hero" },
        text: {
          pl: "Każda sekcja to jedna scena i jedno ujęcie produktu, z nawigacją po rozdziałach przy krawędzi ekranu.",
          en: "Each section is one scene and one view of the product, with chapter navigation along the edge.",
        },
      },
      {
        title: { pl: "Konstrukcja na wierzchu", en: "Construction revealed" },
        text: {
          pl: "Przewijanie rozkłada słuchawki na opisane warstwy, a potem składa je z powrotem.",
          en: "Scrolling takes the headphones apart into labelled layers, then puts them back together.",
        },
      },
      {
        title: { pl: "Ciepło miedzi", en: "Copper warmth" },
        text: {
          pl: "Czerń i tytan ożywione miedzianymi akcentami — paleta, która brzmi cicho, ale wyraźnie.",
          en: "Black and titanium brought to life with copper accents — a palette that sounds quiet but clear.",
        },
      },
    ],
    palette: [
      { name: { pl: "Czerń", en: "Black" }, hex: "#090B0C" },
      { name: { pl: "Tytan", en: "Titanium" }, hex: "#8E949B" },
      { name: { pl: "Miedź", en: "Copper" }, hex: "#C8693E" },
      { name: { pl: "Mgła", en: "Mist" }, hex: "#DBDDDF" },
    ],
    typography: {
      pl: "Szeroki grotesk w nagłówkach i monospace w opisach technicznych.",
      en: "A wide grotesque for headlines and monospace for technical captions.",
    },
    keywords: { pl: ["Cisza", "Rezonans", "Obiekt"], en: ["Silence", "Resonance", "Object"] },
    scope: { pl: ["Koncept produktu", "Projekt UI", "Motion", "Development"], en: ["Product concept", "UI design", "Motion", "Development"] },
    brief: {
      task: {
        pl: "Zaprezentować produkt premium jak obiekt w galerii — scena po scenie, bez przeładowania informacjami.",
        en: "Present a premium product like an object in a gallery — scene by scene, without information overload.",
      },
      done: {
        pl: ["Narracja oparta na przewijaniu", "Model 3D rozkładany na warstwy", "Opisy techniczne i motion", "Dopracowana wydajność animacji"],
        en: ["Scroll-driven storytelling", "3D model taken apart into layers", "Technical captions and motion", "Tuned animation performance"],
      },
    },
    liveUrl: "https://aether-one-dusky.vercel.app",
    cover: { src: aetherHome, alt: { pl: "Aether One — strona premierowa słuchawek", en: "Aether One — headphone launch page" } },
    screens: [
      {
        kind: "desktop",
        src: aetherHome,
        label: { pl: "Premiera produktu", en: "Product launch" },
        alt: { pl: "Aether One — sekcja premierowa", en: "Aether One — launch section" },
      },
      {
        kind: "desktop",
        src: aetherExploded,
        label: { pl: "Widok rozłożony", en: "Exploded view" },
        alt: { pl: "Aether One — słuchawki rozłożone na części z opisami", en: "Aether One — exploded view of the headphones with captions" },
      },
    ],
    art: "aether",
    theme: { tint: "rgba(200, 105, 62, 0.18)", accent: "#C8693E" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
