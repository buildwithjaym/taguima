"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BedDouble,
  BookOpen,
  CheckCircle2,
  Compass,
  MapPin,
  Mountain,
  Palette,
  Ship,
  Sparkles,
  Utensils,
  Waves,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  BASILAN_STAYS,
  CULINARY_ITEMS,
  DESTINATIONS,
  KISAH_STORIES,
  TENNUN_MOTIFS,
  type DestinationCard,
  type KisahStory,
  type MapCategory,
} from "@/lib/basilan-data";
import { BasilanMap } from "./basilan-map";
import { useLanding } from "./landing-context";
import { Reveal, StaggerGrid, StaggerItem } from "./motion-primitives";

const experiences = [
  {
    title: "Island Adventures",
    description:
      "Cross Isabela Channel by outrigger bangka to swim Malamawi's powdery sandbar and explore quiet western coves.",
    image: "/photos/parawan-beach.jpg",
    icon: Waves,
    number: "01",
    placeId: "malamawi-white-beach",
  },
  {
    title: "Mangroves & Coastlines",
    description:
      "Paddle through sheltered mangrove corridors, spot coastal birdlife, and experience the unhurried rhythm of stilt villages.",
    image: "/photos/malamawi-mangroves.jpg",
    icon: Mountain,
    number: "02",
    placeId: "malamawi-island",
  },
  {
    title: "Yakan Cultural Encounters",
    description:
      "Visit Lamitan and Boheyakan weaving houses to watch master artisans craft intricate Tennun textiles by hand.",
    image: "/photos/yakan-weaving.jpg",
    icon: Palette,
    number: "03",
    placeId: "boheyakan",
  },
];

const localPlaces = [
  {
    name: "Isabela Port & Channel",
    image: "/photos/port.jpg",
    label: "Island Gateway",
    placeId: "isabela-city",
    detail: "Fast-craft arrivals from Zamboanga, harbor markets, and bangka docks.",
  },
  {
    name: "Malamawi Island",
    image: "/photos/malamawi-fisherman.jpg",
    label: "Coastal Living",
    placeId: "malamawi-island",
    detail: "White-sand shores, mangrove waterways, and welcoming island communities.",
  },
  {
    name: "Lamitan Poblacion",
    image: "/photos/lamitan-poblacion.jpg",
    label: "Heritage Hub",
    placeId: "lamitan-city",
    detail: "Vibrant eastern city center and gateway to Yakan weaving villages.",
  },
];

const containerClass =
  "mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-12 xl:px-16";

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mb-10 flex max-w-2xl flex-col gap-4 sm:mb-14 ${
        align === "center"
          ? "mx-auto items-center text-center"
          : "items-start text-left"
      }`}
    >
      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2.5px] text-brand-blue">
        <span className="h-[2px] w-6 rounded-full bg-brand-orange" />
        {eyebrow}
      </span>

      <h2 className="font-heading text-balance text-3xl font-black leading-[1.08] tracking-[-0.025em] text-brand-navy sm:text-4xl lg:text-[46px]">
        {title}
      </h2>

      <p className="max-w-xl text-pretty text-[14px] leading-7 text-brand-muted sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function HomeSections() {
  const { focusPlaceOnMap, setActiveFilter, activeFilter } = useLanding();

  const [selectedDestination, setSelectedDestination] =
    useState<DestinationCard | null>(null);
  const [activeMotifId, setActiveMotifId] = useState<string>(
    TENNUN_MOTIFS[0].id
  );
  const [activeDishId, setActiveDishId] = useState<string>(CULINARY_ITEMS[0].id);
  const [selectedStory, setSelectedStory] = useState<KisahStory | null>(null);

  const activeMotif =
    TENNUN_MOTIFS.find((m) => m.id === activeMotifId) ?? TENNUN_MOTIFS[0];
  const activeDish =
    CULINARY_ITEMS.find((d) => d.id === activeDishId) ?? CULINARY_ITEMS[0];

  const handleLegendClick = (category: MapCategory, placeId: string) => {
    setActiveFilter(category);
    focusPlaceOnMap(placeId);
  };

  return (
    <>
      {/* 01. DESTINATIONS */}
      <section
        id="destinations"
        className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="PLACES TO DISCOVER"
              title="Find your next island escape."
              description="Tap any destination to open its field guide—travel times, local tips, and one-click navigation on the live Basilan map."
            />

            <Link
              href="#map"
              className="mb-10 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange sm:mb-14"
            >
              View all on live map
              <ArrowRight size={17} />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((place) => (
              <StaggerItem key={place.id}>
                <article className="group relative isolate flex min-h-[410px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-blue-light shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(11,43,91,0.35)] sm:min-h-[460px]">
                  <Image
                    src={place.image}
                    alt={`${place.name} in ${place.location}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/25 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/95 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy shadow-xs">
                    {place.category}
                  </span>

                  <div className="relative z-10 p-6 sm:p-7">
                    <span className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-white/85">
                      <MapPin size={14} className="text-brand-orange" />
                      {place.location}
                    </span>

                    <h3 className="font-heading text-2xl font-extrabold leading-tight text-white sm:text-[26px]">
                      {place.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/80">
                      {place.summary}
                    </p>

                    <div className="mt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedDestination(place)}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-brand-navy transition-colors hover:bg-brand-orange hover:text-white"
                      >
                        Field guide
                        <ArrowRight size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => focusPlaceOnMap(place.placeId)}
                        aria-label={`Locate ${place.name} on map`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                      >
                        <Compass size={13} />
                        Map
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 02. EXPERIENCES */}
      <section
        id="experiences"
        className="scroll-mt-24 bg-brand-blue-soft py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="MAKE IT MEMORABLE"
              title="Experiences beyond the ordinary."
              description="Every Basilan journey balances sea, nature, and living culture. Pick a thread and follow it onto the island map."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <StaggerItem key={experience.title}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(11,43,91,0.1)] motion-reduce:transform-none">
                    <div className="relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={experience.image}
                        alt={experience.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />

                      <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-extrabold tracking-wider text-brand-navy shadow-xs">
                        EXPERIENCE {experience.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-light text-brand-blue transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <h3 className="font-heading text-xl font-extrabold text-brand-navy">
                        {experience.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-7 text-brand-muted">
                        {experience.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => focusPlaceOnMap(experience.placeId)}
                        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange"
                      >
                        See where this happens
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 03. CULTURE & HERITAGE (INTERACTIVE TENNUN EXPLORER) */}
      <section
        id="kisah"
        className="scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      >
        <div
          className={`${containerClass} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}
        >
          <Reveal className="group relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-blue-soft shadow-lg sm:aspect-[5/4] lg:aspect-[4/5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMotif.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMotif.image}
                    alt={`${activeMotif.name} — Yakan Tennun weaving in Basilan`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/15 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                    <Palette size={14} className="text-brand-orange" />
                    {activeMotif.origin}
                  </span>
                  <p className="mt-2 font-heading text-2xl font-black text-white">
                    {activeMotif.name}
                  </p>
                </div>

                {/* Motif thread palette */}
                <div className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-md">
                  {activeMotif.palette.map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="size-3.5 rounded-full ring-1 ring-black/10"
                      title={`Thread tone ${hex}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 hidden w-44 rounded-2xl border border-brand-border bg-white p-4 shadow-xl sm:block lg:-right-6">
              <p className="font-heading text-2xl font-black text-brand-blue">
                TENNUN
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                Living Yakan Heritage
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col">
            <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2.5px] text-brand-blue">
              <span className="h-[2px] w-6 bg-brand-orange" />
              CULTURE THAT TELLS A STORY
            </span>

            <h2 className="font-heading text-3xl font-black leading-[1.1] tracking-tight text-brand-navy sm:text-4xl lg:text-[48px]">
              More than a destination.
              <span className="mt-1.5 block text-brand-blue">
                A living heritage.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-brand-muted sm:text-base">
              In Lamitan and Boheyakan, Yakan master weavers preserve centuries
              of geometry on backstrap looms. Select a traditional motif below
              to explore what each pattern means.
            </p>

            {/* Interactive Motif Tabs */}
            <div
              role="tablist"
              aria-label="Yakan Tennun weaving motifs"
              className="mt-6 flex flex-wrap gap-2"
            >
              {TENNUN_MOTIFS.map((motif) => {
                const isSelected = motif.id === activeMotif.id;
                return (
                  <button
                    key={motif.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMotifId(motif.id)}
                    className={`rounded-xl border px-4 py-2 text-xs font-extrabold transition-all duration-200 ${
                      isSelected
                        ? "border-brand-blue bg-brand-blue text-white shadow-sm"
                        : "border-brand-border bg-brand-blue-soft/60 text-brand-navy hover:border-brand-blue/40"
                    }`}
                  >
                    {motif.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMotif.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="my-6 rounded-2xl border border-brand-border bg-brand-blue-soft/50 p-5"
              >
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-brand-orange-dark">
                  Symbolism · {activeMotif.meaning}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {activeMotif.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => focusPlaceOnMap("boheyakan")}
                className="group inline-flex items-center gap-3 rounded-xl bg-brand-navy px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-blue"
              >
                Locate Boheyakan on map
                <MapPin size={16} className="text-brand-orange" />
              </button>

              <Link
                href="#stories"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border px-5 py-3.5 text-sm font-bold text-brand-blue transition-colors hover:bg-brand-blue-soft"
              >
                Read Kisah stories
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04. REAL INTERACTIVE BASILAN MAP */}
      <section
        id="map"
        className="scroll-mt-24 overflow-x-clip bg-brand-blue-soft py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <div className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
            <Reveal className="min-w-0">
              <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2.5px] text-brand-blue">
                <span className="h-[2px] w-6 rounded-full bg-brand-orange" />
                FIND YOUR WAY AROUND
              </span>

              <h2 className="font-heading text-balance text-3xl font-black leading-[1.08] tracking-[-0.025em] text-brand-navy sm:text-4xl lg:text-[44px]">
                A small island. A lot to find.
              </h2>

              <p className="mt-4 max-w-md text-pretty text-sm leading-7 text-brand-muted sm:text-base">
                Tap any category below or click a pin on the live OpenStreetMap
                explorer to fly between white-sand coves, ferry ports, and Yakan
                weaving villages.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    category: "beach" as const,
                    placeId: "malamawi-white-beach",
                    icon: Waves,
                    bg: "bg-brand-blue-light text-brand-blue",
                    title: "Beaches and coves",
                    text: "Malamawi White Beach, Panigayan, and quiet shoreline stops.",
                  },
                  {
                    category: "food" as const,
                    placeId: "lamitan-city",
                    icon: Utensils,
                    bg: "bg-brand-orange-light text-brand-orange-dark",
                    title: "Local kitchens & markets",
                    text: "Lamitan stalls, roadside delicacies, and hometown flavors.",
                  },
                  {
                    category: "stay" as const,
                    placeId: "isabela-city",
                    icon: BedDouble,
                    bg: "bg-brand-blue-soft text-brand-navy",
                    title: "Port & city stays",
                    text: "Isabela City ferry gateway and island-run guesthouses.",
                  },
                  {
                    category: "culture" as const,
                    placeId: "boheyakan",
                    icon: Palette,
                    bg: "bg-brand-teal-light text-brand-teal",
                    title: "Yakan weaving culture",
                    text: "Boheyakan weaving studios and living Tennun traditions.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeFilter === item.category;

                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() =>
                          handleLegendClick(item.category, item.placeId)
                        }
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                          isActive
                            ? "border-brand-blue bg-white shadow-md"
                            : "border-white bg-white/75 hover:border-brand-blue/30 hover:bg-white"
                        }`}
                      >
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.bg}`}
                        >
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-brand-navy">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-5 text-brand-muted">
                            {item.text}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/plan"
                className="group mt-7 inline-flex min-h-[49px] items-center justify-center gap-3 rounded-xl bg-brand-orange px-6 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-lg"
              >
                Plan a trip on this route
                <ArrowRight size={16} className="text-white transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0">
              <BasilanMap />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. LOCAL PLACES */}
      <section
        id="accommodations"
        className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="LOCAL PLACES"
              title="Get to know the communities around you."
              description="From Isabela's bustling harbor to Lamitan's heritage streets, every town offers a distinct welcome."
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localPlaces.map((place) => (
              <StaggerItem key={place.name}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="relative aspect-[5/4] overflow-hidden bg-brand-blue-soft">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10px] font-extrabold uppercase tracking-[1.8px] text-brand-blue">
                      {place.label}
                    </span>

                    <h3 className="mt-2 font-heading text-xl font-extrabold text-brand-navy">
                      {place.name}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">
                      {place.detail}
                    </p>

                    <button
                      type="button"
                      onClick={() => focusPlaceOnMap(place.placeId)}
                      className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange"
                    >
                      Locate on map
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Verified Hotels & Resorts in Basilan */}
          <Reveal className="mt-16 border-t border-brand-border pt-14">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2.2px] text-brand-orange-dark">
                  <BedDouble size={14} />
                  WHERE TO STAY IN BASILAN
                </span>
                <h3 className="mt-2 font-heading text-2xl font-black text-brand-navy sm:text-3xl">
                  Verified hotels, beachfront villas &amp; hostels.
                </h3>
              </div>
              <Link
                href="/plan"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange"
              >
                Include stays in AI Trip Plan
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {BASILAN_STAYS.map((stay) => (
                <article
                  key={stay.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-blue-soft/35 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-brand-blue-light">
                    <Image
                      src={stay.image}
                      alt={stay.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-brand-navy shadow-xs">
                      {stay.type}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-bold text-brand-blue">
                      {stay.area}
                    </p>
                    <h4 className="mt-1 font-heading text-base font-extrabold text-brand-navy">
                      {stay.name}
                    </h4>
                    <p className="mt-1.5 inline-block w-fit rounded-lg bg-brand-orange-light px-2.5 py-1 text-[11px] font-extrabold text-brand-orange-dark">
                      {stay.priceRangePhp}
                    </p>

                    <ul className="mt-3 flex-1 space-y-1.5 text-[11px] leading-5 text-slate-600">
                      {stay.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-1.5">
                          <CheckCircle2
                            size={13}
                            className="mt-0.5 shrink-0 text-brand-teal"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => focusPlaceOnMap(stay.placeId)}
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-extrabold text-brand-blue transition-colors hover:text-brand-orange"
                    >
                      Show area on map
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06. FOOD & LOCAL FLAVORS (INTERACTIVE DISH SHOWCASE) */}
      <section
        id="food"
        className="scroll-mt-24 overflow-hidden bg-brand-navy py-20 sm:py-24 lg:py-28"
      >
        <div
          className={`${containerClass} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >
          <Reveal className="group relative order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDish.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeDish.image}
                    alt={activeDish.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />

              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-brand-navy shadow-md">
                <Utensils size={14} className="text-brand-orange" />
                {activeDish.origin}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2.5px] text-[#FFB14D]">
              <span className="h-[2px] w-6 bg-brand-orange" />
              A TASTE OF BASILAN
            </span>

            <h2 className="font-heading text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[46px]">
              Every journey has a flavor.
            </h2>

            {/* Dish selector pills */}
            <div
              role="tablist"
              aria-label="Basilan culinary highlights"
              className="mt-6 flex flex-wrap gap-2"
            >
              {CULINARY_ITEMS.map((dish) => {
                const isActive = dish.id === activeDish.id;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDishId(dish.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? "border-brand-orange bg-brand-orange text-white shadow-md"
                        : "border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {dish.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm"
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFB14D]">
                  {activeDish.subtitle}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
                  {activeDish.description}
                </p>
                <p className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-xs font-semibold text-white/70">
                  <Sparkles size={14} className="shrink-0 text-brand-orange" />
                  {activeDish.pairing}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => focusPlaceOnMap("lamitan-city")}
              className="group mt-7 inline-flex items-center gap-2.5 text-sm font-bold text-white transition-colors hover:text-[#FFB14D]"
            >
              Find food spots on the map
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </Reveal>
        </div>
      </section>

      {/* 07. PLAN YOUR BASILAN JOURNEY (PROMOTIONAL GATEWAY TO /plan) */}
      <section
        id="visit"
        className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <Reveal className="overflow-hidden rounded-3xl border border-brand-border bg-brand-blue-soft shadow-sm lg:grid lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14 xl:p-16">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[2px] text-brand-blue">
                <Sparkles size={15} className="text-brand-orange" />
                TAGUIMA AI TRIP PLANNER
              </span>

              <h2 className="mt-4 font-heading text-3xl font-black leading-[1.1] tracking-tight text-brand-navy sm:text-4xl lg:text-[43px]">
                Make your Basilan journey effortless.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-brand-muted sm:text-base">
                Ready to cross the strait? Set your group size (pax), PHP
                budget, and food allergies—our AI Trip Studio checks live Basilan
                weather, maps your route, and creates a QR-shareable itinerary
                for your friends.
              </p>

              <ul className="mt-6 grid gap-2.5 text-xs font-bold text-brand-navy sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-brand-teal" />
                  Pax &amp; PHP budget breakdown
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-brand-teal" />
                  Allergy-safe local food stops
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-brand-teal" />
                  Live Basilan weather &amp; sea outlook
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-brand-teal" />
                  Shareable link &amp; QR code
                </li>
              </ul>

              <Link
                href="/plan"
                className="group mt-8 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-brand-orange px-7 text-sm font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(255,138,0,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-lg"
              >
                Open AI Trip Planner
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="group relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
              <Image
                src="/photos/parawan-beach.jpg"
                alt="Parawan coastal destination in Basilan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/95 p-4 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white">
                    <Ship size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-brand-navy">
                      Zamboanga → Isabela Fast Craft
                    </p>
                    <p className="text-[11px] text-brand-muted">
                      Daily crossings · ~1.5 hours · Live weather-checked
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08. KISAH STORIES */}
      <section
        id="stories"
        className="scroll-mt-24 bg-brand-blue-soft py-20 sm:py-24 lg:py-28"
      >
        <div className={containerClass}>
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="KISAH · STORIES OF BASILAN"
              title="Every place has a story."
              description="Read the lived stories behind Basilan's looms, coastal villages, and emerald highlands."
            />

            <Link
              href="#kisah"
              className="mb-10 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange sm:mb-14"
            >
              Explore Tennun motifs
              <ArrowRight size={17} />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {KISAH_STORIES.map((story) => (
              <StaggerItem key={story.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="relative aspect-[5/4] overflow-hidden bg-brand-blue-light">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />

                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-navy">
                      {story.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-brand-blue">
                      <BookOpen size={14} />
                      {story.readTime}
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-brand-navy">
                      {story.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-7 text-brand-muted">
                      {story.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedStory(story)}
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-blue transition-colors hover:text-brand-orange"
                    >
                      Read the story
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 09. FINAL CALL TO ACTION */}
      <section
        id="about"
        className="relative isolate overflow-hidden bg-brand-navy py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="tennun-weave-bar absolute inset-x-0 top-0 h-2"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 size-[420px] rounded-full bg-brand-blue/40 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 size-[380px] rounded-full bg-brand-orange/25 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_15%,transparent_72%)]" />
        </div>

        <div className={containerClass}>
          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[2.5px] text-white backdrop-blur-sm">
                <Sparkles size={14} className="text-brand-orange" />
                Start here
              </span>

              <h2 className="mt-6 max-w-xl font-heading text-balance text-[clamp(2.3rem,6vw,3.9rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-white">
                Don&apos;t just visit Basilan.
                <span className="block text-[#FFC16F]">Travel it well.</span>
              </h2>

              <p className="mt-6 max-w-lg text-pretty text-sm leading-8 text-white/75 sm:text-base">
                Pick a coast, meet the weavers, and eat where the island eats.
                Build a trip that honors the heritage and supports the people who
                call Basilan home.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/plan"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-brand-orange px-7 text-sm font-extrabold text-white shadow-[0_18px_40px_-14px_rgba(255,138,0,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-dark"
                >
                  Build your itinerary
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="#map"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-bold text-white transition-colors duration-200 hover:border-white/35 hover:bg-white/10"
                >
                  Open live map
                </Link>
              </div>

              <p className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-white/60">
                <MapPin size={13} className="text-brand-orange" />
                Isabela City · Lamitan · Malamawi · Panigayan · Boheyakan
              </p>
            </Reveal>

            <Reveal delay={0.12} className="relative">
              <div className="absolute inset-x-6 -bottom-3 h-full rounded-3xl bg-white/5" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-orange">
                      A simple way in
                    </p>
                    <p className="mt-1.5 font-heading text-lg font-extrabold text-white">
                      Three steps to a better trip
                    </p>
                  </div>

                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-white shadow-lg">
                    <Ship size={20} />
                  </span>
                </div>

                <ol className="mt-5 space-y-5">
                  {[
                    {
                      icon: Waves,
                      title: "Choose your coast",
                      text: "Start with Malamawi or Panigayan, then plan the rest around the tides.",
                    },
                    {
                      icon: Palette,
                      title: "Meet the makers",
                      text: "Spend time with Yakan weavers in Lamitan and learn what each pattern means.",
                    },
                    {
                      icon: Utensils,
                      title: "Eat like a local",
                      text: "Follow the harbor in Isabela City for seafood that never saw a freezer.",
                    },
                  ].map((step, index) => {
                    const Icon = step.icon;

                    return (
                      <li key={step.title} className="flex items-start gap-3.5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFC16F]">
                          <Icon size={17} />
                        </span>

                        <div className="min-w-0">
                          <p className="flex items-baseline gap-2 text-sm font-bold text-white">
                            <span className="text-[10px] font-extrabold tracking-wider text-white/40">
                              0{index + 1}
                            </span>
                            {step.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-5 text-white/65 sm:text-xs">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 bg-brand-navy/40 px-3.5 py-3">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#5BE3B1]" />
                  <p className="text-[10px] font-semibold text-white/70">
                    Coordinates verified against OpenStreetMap. Updated as the
                    island changes.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DESTINATION FIELD GUIDE MODAL */}
      <Dialog
        open={Boolean(selectedDestination)}
        onOpenChange={(open) => {
          if (!open) setSelectedDestination(null);
        }}
      >
        <DialogContent className="max-w-lg overflow-hidden rounded-3xl border border-brand-border bg-white p-0 sm:max-w-xl">
          {selectedDestination && (
            <div>
              <div className="relative h-56 w-full bg-brand-blue-light">
                <Image
                  src={selectedDestination.image}
                  alt={selectedDestination.name}
                  fill
                  sizes="600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy">
                  {selectedDestination.category}
                </span>
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="flex items-center gap-1 text-xs font-semibold text-white/85">
                    <MapPin size={13} className="text-brand-orange" />
                    {selectedDestination.location}
                  </p>
                  <h3 className="font-heading text-2xl font-black text-white">
                    {selectedDestination.name}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <DialogHeader className="sr-only">
                  <DialogTitle>{selectedDestination.name}</DialogTitle>
                  <DialogDescription>
                    {selectedDestination.summary}
                  </DialogDescription>
                </DialogHeader>

                <p className="text-sm leading-7 text-slate-600">
                  {selectedDestination.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {selectedDestination.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-semibold text-brand-navy"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-brand-teal"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl bg-brand-orange-light/70 p-3.5 text-xs leading-relaxed text-brand-navy">
                  <span className="font-extrabold text-brand-orange-dark">
                    Local tip:{" "}
                  </span>
                  {selectedDestination.travelTip}
                </div>

                <div className="mt-6 flex flex-wrap justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = selectedDestination.placeId;
                      setSelectedDestination(null);
                      focusPlaceOnMap(targetId);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-blue-dark"
                  >
                    <Compass size={15} />
                    Fly to location on map
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* KISAH STORY READER MODAL */}
      <Dialog
        open={Boolean(selectedStory)}
        onOpenChange={(open) => {
          if (!open) setSelectedStory(null);
        }}
      >
        <DialogContent className="max-w-lg overflow-hidden rounded-3xl border border-brand-border bg-white p-0 sm:max-w-2xl">
          {selectedStory && (
            <div className="max-h-[85vh] overflow-y-auto">
              <div className="relative h-56 w-full bg-brand-blue-light sm:h-64">
                <Image
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  fill
                  sizes="700px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-block rounded-full bg-brand-orange px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {selectedStory.category} · {selectedStory.readTime}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-black text-white sm:text-3xl">
                    {selectedStory.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <DialogHeader className="sr-only">
                  <DialogTitle>{selectedStory.title}</DialogTitle>
                  <DialogDescription>{selectedStory.excerpt}</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  {selectedStory.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-brand-border bg-brand-blue-soft/70 p-4 text-xs leading-relaxed text-brand-navy">
                  <span className="font-extrabold text-brand-blue">
                    Cultural takeaway:{" "}
                  </span>
                  {selectedStory.takeaway}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = selectedStory.placeId;
                      setSelectedStory(null);
                      focusPlaceOnMap(targetId);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-blue"
                  >
                    <MapPin size={14} className="text-brand-orange" />
                    See this place on the Basilan map
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
