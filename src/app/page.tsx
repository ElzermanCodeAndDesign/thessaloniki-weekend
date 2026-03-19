"use client";

import { useState, useEffect } from "react";

/* ───────────────────── DATA ───────────────────── */

type Category = "food" | "culture" | "active" | "nightlife" | "coffee";

interface Activity {
  time: string;
  title: string;
  emoji: string;
  category: Category;
  description: string;
  links: { label: string; url: string }[];
  note?: string;
  price?: string;
}

interface DayData {
  id: string;
  label: string;
  date: string;
  subtitle: string;
  emoji: string;
  activities: Activity[];
}

const CATEGORY_COLORS: Record<Category, { border: string; bg: string; text: string }> = {
  food: { border: "border-l-accent", bg: "bg-accent/10", text: "text-accent" },
  culture: { border: "border-l-purple", bg: "bg-purple/10", text: "text-purple" },
  active: { border: "border-l-teal", bg: "bg-teal/10", text: "text-teal" },
  nightlife: { border: "border-l-navy", bg: "bg-navy/10", text: "text-navy" },
  coffee: { border: "border-l-accent", bg: "bg-accent/10", text: "text-accent" },
};

const CATEGORY_LABELS: Record<Category, string> = {
  food: "Food",
  culture: "Culture",
  active: "Active",
  nightlife: "Nightlife",
  coffee: "Coffee",
};

const days: DayData[] = [
  {
    id: "vrijdag",
    label: "Vrijdag",
    date: "27 maart",
    subtitle: "Aankomst",
    emoji: "🛬",
    activities: [
      {
        time: "13:00",
        title: "Lunch: Kapani Market / Lola",
        emoji: "🍽️",
        category: "food",
        description:
          "Duik meteen de lokale markt in. Verse koulouri, olijven, kaas van de kramen. Of ga zitten bij Lola — kleine traditionele ouzeri, seafood, ouzo. Geen toeristen.",
        links: [
          { label: "Kapani Market", url: "https://www.google.com/maps/search/Kapani+Market+Thessaloniki" },
        ],
      },
      {
        time: "14:30",
        title: "White Tower → Arch of Galerius → Rotunda",
        emoji: "🏛️",
        category: "culture",
        description:
          "Wandel langs de Thermaic Gulf. White Tower €4 (off-season). Dan te voet naar het Arch of Galerius en de Rotunda — Romeins en Byzantijns in 1km.",
        links: [
          { label: "White Tower", url: "https://www.google.com/maps/search/White+Tower+Thessaloniki" },
          { label: "Arch of Galerius", url: "https://www.google.com/maps/search/Arch+of+Galerius+Thessaloniki" },
        ],
      },
      {
        time: "16:30",
        title: "Aristotelous Square",
        emoji: "☕",
        category: "coffee",
        description:
          "Koffie op het plein. Loop naar beneden richting waterfront. Het hart van de stad. Uitstekend voor mensen-kijken.",
        links: [
          { label: "Aristotelous Square", url: "https://www.google.com/maps/search/Aristotelous+Square+Thessaloniki" },
        ],
      },
      {
        time: "19:00",
        title: "Diner: Mourga",
        emoji: "🍽️",
        category: "food",
        description:
          "Hét lokale adres dat iedereen noemt. Dagelijks wisselend menu — alleen seizoensgroenten en seafood. Creatieve Griekse keuken zonder opsmuk.",
        links: [
          { label: "Maps", url: "https://www.google.com/maps/search/Mourga+restaurant+Thessaloniki" },
          { label: "Website", url: "https://www.mourga.gr" },
        ],
        note: "Reserveer vooraf",
        price: "~€35-45pp",
      },
      {
        time: "21:30",
        title: "Valaoritou: bar hoppen",
        emoji: "🍸",
        category: "nightlife",
        description:
          "Start bij Gorilas (Ano Ladadika, world-class bartender, funky decor). Dan Vogatsikou 3 (pionier cocktailscene) of Les Amis (levendig terras, locals + studenten). Valaoritou is de creatieve hartslag.",
        links: [
          { label: "Gorilas", url: "https://www.google.com/maps/search/Gorilas+bar+Thessaloniki" },
        ],
      },
      {
        time: "00:00",
        title: "Club: Eightball of Mylos",
        emoji: "🎵",
        category: "nightlife",
        description:
          "Eightball Club (Valaoritou, rock/indie/electronic, underground local crowd) of Mylos (industrieel complex, live music, art). Beide populair bij locals 25-35.",
        links: [
          { label: "Eightball", url: "https://www.google.com/maps/search/Eightball+Club+Thessaloniki" },
          { label: "Mylos", url: "https://www.google.com/maps/search/Mylos+Thessaloniki" },
        ],
      },
    ],
  },
  {
    id: "zaterdag",
    label: "Zaterdag",
    date: "28 maart",
    subtitle: "Ano Poli & Seih Sou",
    emoji: "🌲",
    activities: [
      {
        time: "09:30",
        title: "Ontbijt: bougatsa",
        emoji: "☕",
        category: "food",
        description:
          "Bougatsa (warme filodeeg met room of kaas) is hét Thessaloniki-ontbijt. Vraag je hotel naar de dichtstbijzijnde bakker. Eet op een bankje bij het water.",
        links: [],
      },
      {
        time: "10:30",
        title: "Seih Sou Forest hike",
        emoji: "🏃",
        category: "active",
        description:
          "Stadsboswandeling 15 min van centrum, met panoramisch uitzicht. Start: Perraivou Street, Ano Toumpa. Meerdere trails, ca. 2 uur. Perfect voor de CrossFitters onder ons.",
        links: [
          { label: "Startpunt", url: "https://www.google.com/maps/search/Seih+Sou+Forest+Thessaloniki" },
        ],
      },
      {
        time: "13:00",
        title: "Lunch: Ouzeri in Ano Poli",
        emoji: "🍽️",
        category: "food",
        description:
          "Na de hike loop je omhoog Ano Poli in. Zoek een kleine ouzeri in de Tsinari-buurt (rond Trigoniou Tower) — seafood meze met tsipouro. Verdwaal de steegjes in.",
        links: [
          { label: "Trigoniou Tower", url: "https://www.google.com/maps/search/Trigoniou+Tower+Thessaloniki" },
        ],
      },
      {
        time: "15:00",
        title: "Byzantijnse muren + Heptapyrgion",
        emoji: "🏛️",
        category: "culture",
        description:
          "Loop langs de Byzantijnse stadsmuren (4e eeuw) naar het Heptapyrgion. Het beste stadspanorama van Thessaloniki. Ottomaanse steegjes, traditionele architectuur. Geen bus — gewoon lopen en dwalen.",
        links: [
          { label: "Heptapyrgion", url: "https://www.google.com/maps/search/Heptapyrgion+Thessaloniki" },
        ],
      },
      {
        time: "17:00",
        title: "Museum of Contemporary Art + Modiano Market",
        emoji: "🏛️",
        category: "culture",
        description:
          "State Museum of Contemporary Art (lokale scène). Daarna Modiano Market — spices, kazen, verse vis. 's Avonds barsfeer. Een glas wijn ter plekke.",
        links: [
          { label: "Modiano Market", url: "https://www.google.com/maps/search/Modiano+Market+Thessaloniki" },
          { label: "Museum", url: "https://www.google.com/maps/search/State+Museum+Contemporary+Art+Thessaloniki" },
        ],
      },
      {
        time: "19:30",
        title: "Diner: Mezen",
        emoji: "🍽️",
        category: "food",
        description:
          "Volos-stijl tsipouradiko dat meze cultuur in Thessaloniki herdefinieerde. Kleine gerechten blijven komen: octopus, rode mul, tarama, zeevruchten — tot je stopt. Casual, communaal, lokaal geliefd.",
        links: [
          { label: "Maps", url: "https://www.google.com/maps/search/Mezen+Thessaloniki" },
        ],
        note: "Reserveer vooraf",
        price: "~€35-45pp incl. tsipouro",
      },
      {
        time: "22:00",
        title: "Ladadika: rebetiko + club",
        emoji: "🎵",
        category: "nightlife",
        description:
          "Start in Ladadika voor cobblestone sfeer. Cafe Balkan (rebetiko — traditionele Griekse stadsmuziek, ouzo, zeer lokaal) of Barbarossa Bar (speakeasy, vinyl nights, live blues). Later naar Markiz (house/electronic) als de energie er nog is.",
        links: [
          { label: "Cafe Balkan", url: "https://www.google.com/maps/search/Cafe+Balkan+Thessaloniki" },
          { label: "Ladadika", url: "https://www.google.com/maps/search/Ladadika+Thessaloniki" },
        ],
      },
    ],
  },
  {
    id: "zondag",
    label: "Zondag",
    date: "29 maart",
    subtitle: "Waterfront & Kalamaria",
    emoji: "🌊",
    activities: [
      {
        time: "10:00",
        title: "Waterfront fietsen of lopen",
        emoji: "🏃",
        category: "active",
        description:
          "Huur fietsen of loop. De promenade is 3+ km vlak langs de Thermaic Gulf. White Tower richting Kalamaria. Lokale zondagssfeer, zeelucht, Griekse koffie onderweg.",
        links: [
          { label: "White Tower", url: "https://www.google.com/maps/search/White+Tower+Thessaloniki" },
        ],
      },
      {
        time: "12:00",
        title: "Late lunch: Halaro (Kalamaria)",
        emoji: "🍽️",
        category: "food",
        description:
          "Familietaverna ver van toeristen, klassieke Griekse keuken. Kies je eigen vis bij de toog — grillé op bestelling. Mosselen saganaki verplicht proberen.",
        links: [
          { label: "Maps", url: "https://www.google.com/maps/search/Halaro+restaurant+Kalamaria+Thessaloniki" },
        ],
        price: "~€30-40pp",
      },
      {
        time: "14:30",
        title: "Archeologisch Museum of Jewish Museum",
        emoji: "🏛️",
        category: "culture",
        description:
          "Archeologisch Museum (2-3 uur, €8 — Macedonisch goud, Alexanderperiode — indrukwekkend) of het kleinere Jewish Museum (Sefardische gemeenschap Thessaloniki). Kies op basis van energie.",
        links: [
          { label: "Archeologisch", url: "https://www.google.com/maps/search/Archaeological+Museum+Thessaloniki" },
          { label: "Jewish Museum", url: "https://www.google.com/maps/search/Jewish+Museum+Thessaloniki" },
        ],
      },
      {
        time: "17:00",
        title: "Afsluiter: Charoupi",
        emoji: "🍽️",
        category: "food",
        description:
          "Kretenzische keuken in Ladadika. MasterChef-jury chef. Dakos, varkensvlees met honing en rozemarijn, Kretenzische wijnen. Perfect afsluiter.",
        links: [
          { label: "Maps", url: "https://www.google.com/maps/search/Charoupi+restaurant+Thessaloniki" },
        ],
        note: "Reserveer vooraf",
        price: "~€40-55pp",
      },
    ],
  },
];

interface TipSection {
  title: string;
  emoji: string;
  content: string;
}

const tips: TipSection[] = [
  {
    title: "Taxi & Transport",
    emoji: "🚕",
    content:
      "FREE NOW is de #1 taxi-app in Thessaloniki (vroeger: Beat). Download voor vertrek. Werkt zoals Uber — real-time tracking, betalen via app. Uber werkt ook maar FREE NOW heeft meer drivers lokaal. Bolt werkt NIET in Griekenland.\n\n• Taxi op de meter — zeg altijd \"on the meter\"\n• Ronden af naar boven, geen percentage nodig\n• Ladadika ↔ Ano Poli: ca. €5-7\n• Nachttarief geldt vanaf middernacht",
  },
  {
    title: "Geld & Betalen",
    emoji: "💶",
    content:
      "Meeste restaurants en bars accepteren pin, maar neem altijd wat cash mee. Kleine tavernas en marktkramen: cash preferred.\n\n• Fooi: niet verplicht, maar gewaardeerd. Rond af of laat 5-10% achter\n• Zeg \"keep the change\" — dat is helemaal prima\n• ATM's overal beschikbaar in het centrum",
  },
  {
    title: "Drinken als een local",
    emoji: "🥂",
    content:
      "Tsipouro: de lokale sterkedrank (destillaat van druiven, als grappa maar sterker). Altijd met ijs, nooit puur. Wordt standaard met meze geserveerd.\n\nOuzo: nationale trots, anijssmaak. Wordt troebel wit met water — dat hoort zo.\n\nYiamas! (Γεια μας) = Proost. Altijd oogcontact bij het klinken.\n\nJe krijgt bijna altijd iets gratis aan het einde — een shotje, een dessertje. Dat is Griekse gastvrijheid (philoxenia). Accepteer altijd.\n\nGriekenland eet laat. Restaurants kalm voor 21:00, vol na 22:00.",
  },
  {
    title: "Weer & Kleding",
    emoji: "🌡️",
    content:
      "Eind maart: 10-15°C overdag, 's avonds 7-10°C. Overdag aangenaam voor wandelen en fietsen. 's Avonds een lichte jas meenemen voor het waterfront — het kan waaien.\n\nKleding: smart casual werkt overal. De clubscene is niet te formeel — jeans en een goed shirt is prima.",
  },
  {
    title: "Handige apps",
    emoji: "📱",
    content:
      "• FREE NOW — taxi (download voor vertrek)\n• Google Maps — werkt perfect, ook offline te downloaden\n• Google Translate — camera-functie voor Griekse menus\n• Uber — als backup voor FREE NOW",
  },
  {
    title: "Paar woorden Grieks",
    emoji: "🗣️",
    content:
      "• Γεια σου (Yia sou) — Hoi / Dag\n• Ευχαριστώ (Efharistó) — Dank je\n• Παρακαλώ (Parakaló) — Graag gedaan / Alsjeblieft\n• Μία μπύρα παρακαλώ (Mia bira parakaló) — Eén bier graag\n• Τον λογαριασμό παρακαλώ (Ton logariasmó parakaló) — De rekening graag\n\nLocals vinden het geweldig als je het probeert, zelfs als het fout gaat.",
  },
  {
    title: "Reserveringen — doe dit nu",
    emoji: "⚠️",
    content:
      "Drie restaurants MOETEN van tevoren gereserveerd worden:\n\n1. Mourga — vrijdagavond (dagmenu, weinig tafels)\n2. Mezen — zaterdagavond (populairste tsipouradiko in de stad)\n3. Charoupi — zondagavond (kleine zaak, vol in het weekend)",
  },
  {
    title: "Fun facts over Thessaloniki",
    emoji: "💡",
    content:
      "• Thessaloniki is de food capital van Griekenland — Atheners komen hier speciaal voor eten\n• De stad heeft meer dan 2.300 jaar geschiedenis — opgericht in 315 v.Chr. door Kassander van Macedonië\n• Bougatsa bestaat alleen écht goed in Thessaloniki\n• De metro is zo recent (2023) dat er bij het graven Byzantijnse vondsten opdoken — te zien in Venizelos metrostation\n• Griekenland heeft meer dan 250 zonnige dagen per jaar\n• De palmopenhandgebaar (open hand richting iemand duwen) is een zwaar beledigend gebaar in Griekenland. Vermijd dit.",
  },
];

const checklistItems = [
  "Vluchten gecheckt en ingecheckt (check-in opent 24u voor vertrek)",
  "FREE NOW app gedownload en account aangemaakt",
  "Google Maps offline kaart Thessaloniki gedownload",
  "Reservering Mourga (vrijdag 19:00)",
  "Reservering Mezen (zaterdag 19:30)",
  "Reservering Charoupi (zondag 17:00)",
  "Euro's cash opgenomen (min. €50pp voor markten, taxi's, tips)",
  "Google Translate app gedownload (camera-modus voor Griekse menus)",
  "Weer-app gecheckt voor het weekend",
  "Lichte jas ingepakt (waterfront kan waaien, 's avonds 7-10°C)",
];

interface Restaurant {
  rank: number;
  name: string;
  description: string;
  tag: string;
  tagEmoji: string;
  price: string;
}

const topRestaurants: Restaurant[] = [
  {
    rank: 1,
    name: "Mourga",
    description:
      "Het meest geprezen lokale adres van de stad. Dagelijks wisselend menu, alleen seizoensproducten. Geen toeristen, wel wachtrij als je niet reserveert. De benchmark voor creatieve Griekse keuken in Thessaloniki.",
    tag: "Seafood & groenten",
    tagEmoji: "🍽️",
    price: "~€35-45pp",
  },
  {
    rank: 2,
    name: "Mezen",
    description:
      "Volos-stijl tsipouradiko dat meze cultuur in de stad herdefinieerde. Gerechten blijven komen tot je stopt — octopus, mul, tarama. Communaal, lawaaierig, geliefd door locals.",
    tag: "Meze & tsipouro",
    tagEmoji: "🦑",
    price: "~€35-45pp",
  },
  {
    rank: 3,
    name: "Charoupi",
    description:
      "Kretenzische keuken van een MasterChef-jurylid. Rustieke elegantie in Ladadika. Dakos, varkensvlees met honing, uitsluitend Kretenzische wijnen. Perfecte afsluiter van het weekend.",
    tag: "Cretan",
    tagEmoji: "🫒",
    price: "~€40-55pp",
  },
  {
    rank: 4,
    name: "Halaro",
    description:
      "Familietaverna in Kalamaria, ver van de toeristen. Kies je eigen vis bij de toog, grillé op bestelling. Zo lokaal als het maar kan.",
    tag: "Seafood",
    tagEmoji: "🐟",
    price: "~€30-40pp",
  },
  {
    rank: 5,
    name: "Lola",
    description:
      "Kleine traditionele ouzeri voor aankomstlunch. Verse seafood, ouzo, vriendelijk lokaal publiek. Geen reservering nodig, geen franje. Pure Thessaloniki-sfeer op je eerste uur in de stad.",
    tag: "Ouzeri",
    tagEmoji: "🐚",
    price: "~€20-30pp",
  },
];

/* ───────────────────── COMPONENTS ───────────────────── */

function PillBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-sm font-medium shadow-sm border border-muted/20">
      {children}
    </span>
  );
}

function CategoryPill({ category }: { category: Category }) {
  const c = CATEGORY_COLORS[category];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${c.bg} ${c.text}`}>
      {CATEGORY_LABELS[category]}
    </span>
  );
}

function ActivityCard({ activity, isLast }: { activity: Activity; isLast: boolean }) {
  const c = CATEGORY_COLORS[activity.category];
  return (
    <div className="relative pl-8 pb-8">
      {/* timeline */}
      {!isLast && (
        <div className="absolute left-[11px] top-8 bottom-0 w-px bg-muted/30" />
      )}
      <div className="absolute left-0 top-1 h-6 w-6 rounded-full bg-card border-2 border-muted/40 flex items-center justify-center text-xs">
        {activity.emoji}
      </div>

      <div className={`bg-card rounded-xl shadow-sm border border-muted/10 border-l-4 ${c.border} overflow-hidden`}>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="font-mono text-xs font-medium text-muted bg-bg px-2 py-0.5 rounded">
              {activity.time}
            </span>
            <CategoryPill category={activity.category} />
            {activity.price && (
              <span className="text-xs text-muted">{activity.price}</span>
            )}
          </div>

          <h3 className="font-serif text-lg font-semibold mb-2">
            {activity.emoji} {activity.title}
          </h3>

          <p className="text-sm text-muted leading-relaxed mb-3">
            {activity.description}
          </p>

          {activity.note && (
            <div className="flex items-center gap-1.5 mb-3 text-sm font-medium text-accent">
              <span>⚠️</span> {activity.note}
            </div>
          )}

          {activity.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activity.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-teal hover:text-teal/80 transition-colors bg-teal/5 rounded-full px-2.5 py-1"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DaySection({ day }: { day: DayData }) {
  return (
    <section id={day.id} className="scroll-mt-16 mb-12">
      <div className="mb-6">
        <span className="font-mono text-xs font-medium text-muted uppercase tracking-wider">
          {day.date}
        </span>
        <h2 className="font-serif text-3xl font-bold mt-1">
          {day.label}
        </h2>
        <p className="text-muted text-sm mt-1">
          {day.emoji} {day.subtitle}
        </p>
      </div>

      <div>
        {day.activities.map((activity, i) => (
          <ActivityCard
            key={activity.time + activity.title}
            activity={activity}
            isLast={i === day.activities.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

function Accordion({ tip }: { tip: TipSection }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-muted/15 rounded-xl overflow-hidden bg-card">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-bg/50 transition-colors"
      >
        <span className="font-medium text-sm">
          {tip.emoji} {tip.title}
        </span>
        <svg
          className={`w-4 h-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-200 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 text-sm text-muted leading-relaxed whitespace-pre-line">
            {tip.content}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChecklistSection() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return new Array(checklistItems.length).fill(false);
    try {
      const saved = localStorage.getItem("thess-checklist");
      if (saved) return JSON.parse(saved);
    } catch {}
    return new Array(checklistItems.length).fill(false);
  });

  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
    try { localStorage.setItem("thess-checklist", JSON.stringify(next)); } catch {}
  };

  const done = checked.filter(Boolean).length;

  return (
    <div className="border border-muted/15 rounded-xl overflow-hidden bg-card">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-bg/50 transition-colors"
      >
        <span className="font-medium text-sm">
          ✅ To-Do voor vertrek
          <span className="ml-2 text-xs text-muted font-normal">
            {done}/{checklistItems.length}
          </span>
        </span>
        <svg
          className={`w-4 h-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-200 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 space-y-2">
            {/* progress bar */}
            <div className="h-1.5 rounded-full bg-muted/15 overflow-hidden mb-3">
              <div
                className="h-full bg-teal rounded-full transition-all duration-300"
                style={{ width: `${(done / checklistItems.length) * 100}%` }}
              />
            </div>
            {checklistItems.map((item, i) => (
              <label
                key={i}
                className="flex items-start gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() => toggle(i)}
                  className="mt-0.5 h-4 w-4 rounded border-muted/40 text-teal accent-teal cursor-pointer shrink-0"
                />
                <span
                  className={`text-sm leading-relaxed transition-colors ${
                    checked[i] ? "text-muted line-through" : "text-text"
                  }`}
                >
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopRestaurantsSection() {
  return (
    <section className="mb-12">
      <h2 className="font-serif text-2xl font-bold mb-4">🏆 Top 5 Restaurants</h2>
      <div className="space-y-3">
        {topRestaurants.map((r) => (
          <div
            key={r.rank}
            className="bg-card rounded-xl shadow-sm border border-muted/10 overflow-hidden flex"
          >
            <div className="flex items-center justify-center w-14 shrink-0 bg-accent/5">
              <span className="font-serif text-2xl font-bold text-accent">
                {r.rank}
              </span>
            </div>
            <div className="p-4 flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="font-serif text-base font-semibold">{r.name}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 text-accent text-xs font-medium px-2 py-0.5">
                  {r.tagEmoji} {r.tag}
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-2">
                {r.description}
              </p>
              <span className="text-xs font-medium text-muted">{r.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HistoryModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const sections = [
    {
      emoji: "🏛️",
      title: "Stichting & Macedonisch tijdperk (315 v.Chr.)",
      items: [
        "Opgericht in 315 v.Chr. door Kassander van Macedonië",
        "Vernoemd naar zijn vrouw Thessaloniki — halfzus van Alexander de Grote",
        "Groeide snel uit tot de belangrijkste havenstad van Macedonië",
        "Alexander de Grote zelf was hier nooit — hij stierf in 323 v.Chr., vóór de stichting",
      ],
    },
    {
      emoji: "⚔️",
      title: "Romeins tijdperk (168 v.Chr. – 395 n.Chr.)",
      items: [
        "Rome veroverde Macedonië in 168 v.Chr.",
        "Thessaloniki werd hoofdstad van de Romeinse provincie Macedonia",
        "De Via Egnatia — de belangrijkste Romeinse weg — liep dwars door de stad (nog zichtbaar als Egnatia Street)",
        "Keizer Galerius maakte de stad zijn residentie (~300 n.Chr.) — hij bouwde het Arch of Galerius en de Rotunda",
        "Apostel Paulus bezocht de stad twee keer (~50 n.Chr.) en schreef zijn brieven aan de Thessalonicenzen",
      ],
    },
    {
      emoji: "✝️",
      title: "Byzantijns tijdperk (395 – 1430)",
      items: [
        "Op-één-na belangrijkste stad van het Byzantijnse Rijk, direct na Constantinopel",
        "Bijnaam: \"Symbasileuousa\" — mede-regerende stad",
        "De Byzantijnse muren (nog intact in Ano Poli) stammen uit deze periode",
        "Meerdere malen belegerd: door Goten, Arabieren, Bulgaren en Noormannen",
        "Geboorteplaats van Cyrillus (~826 n.Chr.) — ontwikkelde het Cyrillisch alfabet, gebruikt door 250 miljoen mensen",
      ],
    },
    {
      emoji: "🕌",
      title: "Ottomaans tijdperk (1430 – 1912)",
      items: [
        "In 1430 veroverd door het Ottomaanse Rijk onder Sultan Murad II",
        "Kosmopolitische stad: Grieken, Turken, Joden en Bulgaren leefden naast elkaar",
        "In 1492 kwamen tienduizenden Sefardische Joden aan, uitgewezen uit Spanje",
        "Begin 20e eeuw was meer dan 50% van de bevolking Joods",
        "Mustafa Kemal Atatürk — stichter van modern Turkije — werd geboren in Thessaloniki in 1881",
      ],
    },
    {
      emoji: "🇬🇷",
      title: "Modern Grieks tijdperk (1912 – heden)",
      items: [
        "In 1912 bevrijd en toegevoegd aan Griekenland tijdens de Eerste Balkanoorlog",
        "De grote brand van 1917 verwoestte de binnenstad — de brede boulevards zijn het resultaat",
        "WOII: de Joodse gemeenschap van ~50.000 mensen werd bijna volledig gedeporteerd naar Auschwitz (1943)",
        "Vandaag: ~1 miljoen inwoners, tweede stad van Griekenland",
      ],
    },
  ];

  const quickFacts = [
    { emoji: "👥", text: "Bevolking: ~325.000 stad / ~1 miljoen regio" },
    { emoji: "🎓", text: "~100.000 studenten — Aristoteles Universiteit is de grootste van de Balkans" },
    { emoji: "✈️", text: "Makedonia Airport (SKG) — 20 min van centrum" },
    { emoji: "🚇", text: "Metro geopend in 2023 na 16 jaar — Byzantijnse vondsten in Venizelos station" },
    { emoji: "🌡️", text: "Warmer dan Amsterdam, koeler dan Athene" },
    { emoji: "🏆", text: "Gastronomische hoofdstad van Griekenland" },
    { emoji: "📽️", text: "Thessaloniki International Film Festival — grootste van de Balkans" },
    { emoji: "⚽", text: "PAOK FC — fanatiekste supporters van Griekenland" },
  ];

  const nearby = [
    { name: "Halkidiki", distance: "45 min", desc: "Schiereiland met kristalhelder water" },
    { name: "Mount Olympus", distance: "90 min", desc: "Hoogste berg van Griekenland (2.918m), thuisbasis van de goden" },
    { name: "Meteora", distance: "2,5 uur", desc: "Kloosters op rotspilaren, UNESCO Werelderfgoed" },
    { name: "Pella", distance: "40 min", desc: "Geboorteplek van Alexander de Grote" },
    { name: "Vergina", distance: "70 min", desc: "Koninklijke graven van de Macedonische koningen" },
    { name: "Pozar Thermal Baths", distance: "1,5 uur", desc: "Natuurlijke warmwaterbronnen in de bergen" },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      {/* sheet */}
      <div className="relative bg-bg rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up">
        {/* header */}
        <div className="sticky top-0 bg-bg/95 backdrop-blur-md z-10 flex items-center justify-between px-5 py-4 border-b border-muted/15">
          <h2 className="font-serif text-xl font-bold">🏛️ Geschiedenis</h2>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-muted/10 hover:bg-muted/20 transition-colors text-muted"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-5 py-5 space-y-6">
          {/* timeline sections */}
          {sections.map((s) => (
            <div key={s.title}>
              <h3 className="font-serif text-base font-semibold mb-2">
                {s.emoji} {s.title}
              </h3>
              <ul className="space-y-1.5">
                {s.items.map((item, i) => (
                  <li key={i} className="text-sm text-muted leading-relaxed flex gap-2">
                    <span className="text-muted/40 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* divider */}
          <hr className="border-muted/15" />

          {/* quick facts */}
          <div>
            <h3 className="font-serif text-base font-semibold mb-3">
              📊 Thessaloniki nu — snelle feiten
            </h3>
            <div className="space-y-2">
              {quickFacts.map((f, i) => (
                <div key={i} className="flex gap-2 text-sm text-muted leading-relaxed">
                  <span className="shrink-0">{f.emoji}</span>
                  {f.text}
                </div>
              ))}
            </div>
          </div>

          {/* divider */}
          <hr className="border-muted/15" />

          {/* nearby */}
          <div>
            <h3 className="font-serif text-base font-semibold mb-3">
              🗺️ Omgeving — wat er dichtbij is
            </h3>
            <div className="space-y-2.5">
              {nearby.map((n) => (
                <div key={n.name} className="flex gap-3 items-start">
                  <span className="font-mono text-xs text-accent bg-accent/10 rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                    {n.distance}
                  </span>
                  <div>
                    <span className="text-sm font-medium">{n.name}</span>
                    <p className="text-sm text-muted leading-relaxed">{n.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* bottom padding for safe area */}
          <div className="h-4" />
        </div>
      </div>
    </div>
  );
}

function OlympusModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const locations = [
    {
      emoji: "🏘️",
      name: "Litochoro",
      height: "293m",
      description: "Pittoresk bergdorp, basis voor alle hikkers. Smalle straatjes, tavernas, uitzicht op de Thermaic Gulf én de besneeuwde toppen.",
      myth: "De naam betekent letterlijk \"Plaats van de Goden\" (lito van theos = god, choro = plaats). Vermoedelijk lag hier in de oudheid een heiligdom voor reizigers die de berg wilden beklimmen.",
    },
    {
      emoji: "🌊",
      name: "Enipeas Gorge",
      height: "vanaf 400m",
      description: "Diepe kloof met de Enipeas rivier, zeven houten bruggen, watervallen, steile rotswanden. In maart extra spectaculair met sneeuw op de randen.",
      myth: "Poseidon werd verliefd op de nimf Tyro, die zelf verliefd was op de riviergod Enipeas. Om haar te verleiden nam Poseidon de gedaante van Enipeas aan — hun ontmoeting in deze gorge resulteerde in de tweelingen Pelias en Neleus. Het verhaal staat in Homerus' Odyssee, Boek XI.",
    },
    {
      emoji: "⛪",
      name: "Agios Dionysios Klooster",
      height: "900m",
      description: "Gebouwd in 1542 in de rotswand — een van de mooiste kloosterlocaties van Griekenland. Verwoest door de Nazi's in 1943, herbouwd. Open april–oktober (in maart mogelijk gesloten).",
      myth: "Vernoemd naar de heilige Dionysios, maar Dionysus — god van wijn en extase — had sterke banden met deze bergstreek. Zijn volgelingen, de Maenaden, hielden rituele ceremonies op precies dit soort beboste berghellingen.",
    },
    {
      emoji: "🅿️",
      name: "Prionia",
      height: "1100m",
      description: "Hoogste punt bereikbaar met de auto. Hier begint de echte berg. Gratis parkeerplaats, café-restaurant open het hele jaar, bronwater. In maart: eerste sneeuw.",
      myth: "De oude Grieken geloofden dat de goden de berg bewust in wolken hulden om menselijke blikken te weren — Prionia is het punt waar die wolken beginnen.",
    },
    {
      emoji: "🏠",
      name: "Spilios Agapitos Refuge",
      height: "2100m",
      description: "Drie uur lopen vanaf Prionia. Boomgrens voorbij. Rotsige alpiene omgeving, panoramisch uitzicht over de Egeïsche Zee en Thessaloniki. In maart gesloten als slaapplaats, maar het pad is beloopbaar.",
      myth: "Het Museon Plateau vlakbij is vernoemd naar de negen Muzen — godinnen van kunst, poëzie en wetenschap, dochters van Zeus en Mnemosyne (Geheugen). Hesiodus roept ze aan aan het begin van de Theogonia.",
    },
    {
      emoji: "👑",
      name: "Stefani",
      height: "2902m",
      subtitle: "Troon van Zeus",
      description: "De op-één-na hoogste top. De brede, vlakke rotskam heeft de vorm van een troon. Technisch en gevaarlijk — niet zonder gids.",
      myth: "Zetel van waaruit Zeus zijn oordelen velde. Hesiodus beschrijft in de Theogonia hoe Zeus hier de Titanen versloeg in de Titanomachy — de kosmische oorlog van tien jaar die bepaalde wie de wereld zou regeren.",
    },
    {
      emoji: "⚡",
      name: "Mytikas",
      height: "2918m",
      subtitle: "Top van Griekenland",
      description: "De hoogste top, thuisbasis van Zeus. Technisch scrambling, sneeuw en ijs tot juni. Alleen voor ervaren bergwandelaars met de juiste uitrusting.",
      myth: "De naam betekent \"neus\". Dit was de letterlijke troon van Zeus en woonplaats van de twaalf Olympische goden. Homerus beschrijft in de Ilias hoe Zeus vanaf hier de Trojaanse oorlog observeerde. De goden leefden in gouden paleizen boven de wolken, aten ambrosia en dronken nectar. Anders dan Troje of Delphi is er nooit een tempel of opgraving geweest — de berg zelf ís het heiligdom.",
    },
  ];

  const schedule = [
    { time: "06:30", emoji: "🚗", title: "Vertrek Thessaloniki", desc: "Huurwagen, 90 min via A1 snelweg richting Litochoro." },
    { time: "08:00", emoji: "☕", title: "Litochoro — ontbijt", desc: "Koffie en bougatsa in het dorp. Bakkers zijn vroeg open." },
    { time: "08:30", emoji: "🏔️", title: "Doorrijden naar Prionia", desc: "18 km bergopwaarts, 30 min rijden door spectaculair bos. Gratis parkeren." },
    { time: "09:00", emoji: "🥾", title: "Hike — kies je niveau", desc: "" },
    { time: "12:00", emoji: "🍽️", title: "Lunch bij Prionia restaurant", desc: "Open het hele jaar. Grieks eten op 1100m hoogte." },
    { time: "12:30", emoji: "🚗", title: "Terug naar beneden", desc: "Litochoro → A1 snelweg." },
    { time: "14:30", emoji: "🏙️", title: "Terug in Thessaloniki", desc: "Museum + Charoupi om 17:00 blijft haalbaar." },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-bg rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up">
        {/* header */}
        <div className="sticky top-0 bg-bg/95 backdrop-blur-md z-10 flex items-center justify-between px-5 py-4 border-b border-muted/15">
          <h2 className="font-serif text-xl font-bold">🏔️ Mount Olympus</h2>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-muted/10 hover:bg-muted/20 transition-colors text-muted"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-5 py-5 space-y-0">
          {/* SECTION 1 — vertical height timeline */}
          <h3 className="font-serif text-lg font-bold mb-5">Berg van de Goden</h3>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[23px] top-4 bottom-4 w-px bg-gradient-to-b from-teal via-accent to-accent/60" />

            {locations.map((loc, i) => (
              <div key={loc.name} className="relative pl-14 pb-6">
                {/* height badge on the line */}
                <div className="absolute left-0 top-0 w-12 flex flex-col items-center">
                  <span className="text-base z-10 bg-bg">{loc.emoji}</span>
                  <span className="font-mono text-[10px] text-accent font-medium bg-bg px-1 z-10">
                    {loc.height}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif text-base font-semibold leading-tight">
                    {loc.name}
                  </h4>
                  {loc.subtitle && (
                    <span className="text-xs font-medium text-accent">{loc.subtitle}</span>
                  )}
                  <p className="text-sm text-muted leading-relaxed mt-1">
                    {loc.description}
                  </p>
                  <p className="text-sm text-teal/80 leading-relaxed mt-1.5 italic">
                    {loc.myth}
                  </p>
                </div>

                {i < locations.length - 1 && <div className="h-2" />}
              </div>
            ))}
          </div>

          {/* divider between sections */}
          <div className="py-4">
            <hr className="border-muted/15" />
          </div>

          {/* SECTION 2 — day schedule */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-2">Potentieel dagschema</h3>
            <p className="text-xs text-muted italic mb-1">Zondagochtend optie</p>

            <div className="bg-accent/5 border border-accent/15 rounded-lg px-3 py-2.5 mb-5">
              <p className="text-sm text-accent leading-relaxed">
                ⚠️ Dit schema is een optie als jullie vroeg willen vertrekken op zondag. Het vervangt de ochtend in Thessaloniki. Charoupi om 17:00 is nog haalbaar.
              </p>
            </div>

            <div className="space-y-3">
              {schedule.map((s) => (
                <div key={s.time} className="flex gap-3">
                  <span className="font-mono text-xs text-muted bg-bg border border-muted/15 rounded px-1.5 py-0.5 shrink-0 h-fit mt-0.5">
                    {s.time}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{s.emoji} {s.title}</p>
                    {s.time === "09:00" ? (
                      <div className="mt-2 space-y-2">
                        <div className="bg-teal/5 border border-teal/15 rounded-lg px-3 py-2">
                          <p className="text-xs font-medium text-teal mb-1">Optie A — Relaxed (2-3 uur)</p>
                          <p className="text-sm text-muted leading-relaxed">Enipeas Gorge in — kloof, watervallen, zeven houten bruggen. Geen technische uitrusting nodig. Keer om wanneer je wil.</p>
                        </div>
                        <div className="bg-accent/5 border border-accent/15 rounded-lg px-3 py-2">
                          <p className="text-xs font-medium text-accent mb-1">Optie B — Steviger (3-4 uur)</p>
                          <p className="text-sm text-muted leading-relaxed">Prionia → richting Spilios Agapitos Refuge (2100m). Bos, sneeuwranden, uitzichten. Goede wandelschoenen vereist, laagjes kleding.</p>
                        </div>
                      </div>
                    ) : s.desc ? (
                      <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            {/* practical notes */}
            <div className="mt-5 bg-muted/5 border border-muted/15 rounded-lg px-3 py-3">
              <p className="text-xs font-medium text-muted mb-2">⚠️ Praktisch voor maart:</p>
              <ul className="space-y-1">
                {[
                  "Boven 1500m: sneeuw aanwezig, temperatuur 5-10°C",
                  "Prionia zelf: droog en beloopbaar, ~10°C",
                  "Goede wandelschoenen sterk aanbevolen (geen sneakers)",
                  "Controleer weersvoorspelling daags voor vertrek",
                  "Summit (Mytikas) is in maart niet toegankelijk zonder technische uitrusting",
                ].map((note, i) => (
                  <li key={i} className="text-xs text-muted leading-relaxed flex gap-1.5">
                    <span className="text-muted/40 shrink-0">•</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-4" />
        </div>
      </div>
    </div>
  );
}

function StickyNav() {
  const [active, setActive] = useState("vrijdag");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [olympusOpen, setOlympusOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );

    for (const day of days) {
      const el = document.getElementById(day.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-muted/15">
        <div className="max-w-lg mx-auto flex items-center">
          {days.map((day) => (
            <a
              key={day.id}
              href={`#${day.id}`}
              className={`flex-1 text-center py-3 text-sm font-medium transition-colors relative ${
                active === day.id
                  ? "text-accent"
                  : "text-muted hover:text-text"
              }`}
            >
              {day.label}
              {active === day.id && (
                <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-accent rounded-full" />
              )}
            </a>
          ))}
          <button
            onClick={() => setHistoryOpen(true)}
            className="shrink-0 w-8 h-9 flex items-center justify-center text-muted hover:text-accent transition-colors"
            title="Geschiedenis van Thessaloniki"
          >
            <span className="text-sm">🏛️</span>
          </button>
          <button
            onClick={() => setOlympusOpen(true)}
            className="shrink-0 w-8 h-9 flex items-center justify-center text-muted hover:text-accent transition-colors mr-1"
            title="Mount Olympus"
          >
            <span className="text-sm">🏔️</span>
          </button>
        </div>
      </nav>
      {historyOpen && <HistoryModal onClose={() => setHistoryOpen(false)} />}
      {olympusOpen && <OlympusModal onClose={() => setOlympusOpen(false)} />}
    </>
  );
}

/* ───────────────────── PAGE ───────────────────── */

export default function Home() {
  return (
    <>
      <StickyNav />

      <main className="max-w-lg mx-auto px-5 py-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="font-serif text-4xl font-bold leading-tight mb-2">
            Thessaloniki
          </h1>
          <p className="text-muted text-sm mb-5">
            Weekend trip — 5 vrienden — maart 2026
          </p>

          {/* Practical info pills */}
          <div className="flex flex-wrap justify-center gap-2">
            <PillBadge>📅 27–29 maart 2026</PillBadge>
            <PillBadge>👥 5 vrienden</PillBadge>
            <PillBadge>🌡️ ~12°C</PillBadge>
            <PillBadge>✈️ SKG Airport</PillBadge>
            <PillBadge>💶 ~€250-350pp</PillBadge>
          </div>
        </header>

        {/* Day sections */}
        {days.map((day) => (
          <DaySection key={day.id} day={day} />
        ))}

        {/* Top 5 Restaurants */}
        <TopRestaurantsSection />

        {/* Tips & Info */}
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">Tips & Info</h2>
          <div className="space-y-2">
            <ChecklistSection />
            {tips.map((tip) => (
              <Accordion key={tip.title} tip={tip} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-muted py-8 border-t border-muted/15">
          <p>Gemaakt met ❤️ voor het weekend in Thessaloniki</p>
          <p className="mt-1">Γεια μας! 🇬🇷</p>
        </footer>
      </main>
    </>
  );
}
