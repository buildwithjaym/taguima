
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Compass,
  MapPin,
  Palette,
  Ship,
  Sparkles,
  UsersRound,
  Utensils,
  Waves,
} from "lucide-react";

import { HeroTraveler } from "./hero-traveler";
import { useLanding } from "./landing-context";

const highlights = [
  {
    label: "Malamawi White Beach",
    placeId: "malamawi-white-beach",
    icon: MapPin,
    position: "left-[1%] top-[24%]",
    delay: 0.25,
  },
  {
    label: "Tennun Weaving",
    placeId: "boheyakan",
    icon: Sparkles,
    position: "right-[0%] top-[16%]",
    delay: 0.4,
  },
  {
    label: "Lamitan & Local Food",
    placeId: "lamitan-city",
    icon: UsersRound,
    position: "bottom-[18%] left-[0%]",
    delay: 0.55,
  },
];

const quickMoods = [
  { label: "Explore Map", href: "#map", icon: Compass },
  { label: "Island Escapes", href: "#destinations", icon: Waves },
  { label: "Yakan Heritage", href: "#kisah", icon: Palette },
  { label: "Local Flavors", href: "#food", icon: Utensils },
];

const stats = [
  { value: "13", label: "Towns & cities" },
  { value: "6", label: "Mapped stops" },
  { value: "1.5h", label: "Ferry from Zamboanga" },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroSection() {
  const { focusPlaceOnMap } = useLanding();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-8 size-[440px] rounded-full bg-brand-blue-light/80 blur-3xl" />

        <div className="absolute -right-40 bottom-0 size-[440px] rounded-full bg-brand-orange-light/80 blur-3xl" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pb-20 lg:pt-16 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="relative z-10"
          >
            
<div className="inline-flex items-center gap-3 rounded-full border border-brand-border bg-brand-blue-soft px-4 py-2">
  <span className="h-[3px] w-7 rounded-full bg-brand-orange" />
  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-navy">
    The Island Has More to Show You
  </span>
</div>

<h1 className="mt-7 max-w-[720px] font-heading text-[clamp(3rem,6vw,5rem)] font-black leading-[0.98] tracking-[-0.055em] text-brand-navy">
  Discover Basilan.
  <span className="block text-brand-blue">
    Experience its stories.
  </span>
</h1>

<p className="mt-6 max-w-[540px] text-base leading-8 text-brand-muted">
  Explore beautiful island destinations, find meaningful local
  experiences, discover Yakan cultural heritage, and plan your
  journey through Basilan. Everything you need to explore the
  island, all in one place.
</p>



           

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {quickMoods.map((mood) => {
                const Icon = mood.icon;

                return (
                  <Link
                    key={mood.label}
                    href={mood.href}
                    className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3.5 py-2 text-[11px] font-bold text-brand-navy shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/40 hover:bg-brand-blue-soft hover:text-brand-blue sm:text-xs"
                  >
                    <Icon
                      size={14}
                      strokeWidth={2}
                      className="text-brand-orange"
                    />
                    {mood.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#destinations"
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-brand-orange px-7 text-sm font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(255,138,0,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-[0_18px_35px_-12px_rgba(255,138,0,0.8)] motion-reduce:transform-none sm:w-auto"
              >
                Explore Basilan

                <ArrowRight
                  size={19}
                  className="shrink-0 text-white transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/plan"
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-6 text-sm font-bold text-brand-blue transition-all duration-200 hover:border-brand-blue/40 hover:bg-brand-blue-soft sm:w-auto"
              >
                Plan Your Journey

                <ArrowRight
                  size={17}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-brand-muted">
              <Ship
                size={17}
                className="shrink-0 text-brand-blue"
              />
              <span>
                Ferry access via Zamboanga City · Explore Basilan
              </span>
            </div>

            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 border-t border-brand-border pt-6 sm:gap-5">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-xl font-black leading-none tracking-tight text-brand-navy sm:text-2xl">
                      {stat.value}
                    </span>

                    <span className="mt-2 block text-[9px] font-bold uppercase tracking-wider text-brand-muted sm:text-[11px]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative isolate mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center lg:aspect-auto lg:min-h-[600px] lg:max-w-[620px]"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 hidden aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full bg-brand-blue-light/85 lg:block"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#1769e8] to-[#0647b7] shadow-[0_32px_85px_-22px_rgba(10,86,212,0.55)]"
            />

            <div
              aria-hidden="true"
              className="absolute left-[16%] top-[22%] hidden h-[180px] w-[260px] [background-image:radial-gradient(rgba(255,255,255,0.65)_1.4px,transparent_1.4px)] [background-size:9px_9px] [mask-image:linear-gradient(135deg,#000_0%,transparent_85%)] lg:block"
            />

            <div
              aria-hidden="true"
              className="absolute hidden h-[55%] w-[96%] -rotate-[18deg] rounded-[50%] border border-dashed border-brand-blue/25 lg:block"
            />

            <div
              aria-hidden="true"
              className="absolute right-[25%] top-[7%] z-20 flex rotate-[-15deg] gap-2"
            >
              <span className="block h-5 w-[7px] translate-y-1.5 -rotate-[25deg] rounded-full bg-brand-orange" />
              <span className="block h-5 w-[7px] -translate-y-1 rounded-full bg-brand-orange" />
              <span className="block h-5 w-[7px] translate-y-1.5 rotate-[25deg] rounded-full bg-brand-orange" />
            </div>

            <div className="absolute inset-0 z-10">
              <HeroTraveler />
            </div>

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => focusPlaceOnMap(item.placeId)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: item.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label={`Find ${item.label} on the map`}
                  className={`absolute z-20 hidden cursor-pointer items-center gap-2.5 rounded-xl border border-white/85 bg-white/95 px-3.5 py-3 text-[11px] font-bold text-brand-navy shadow-[0_14px_35px_-14px_rgba(20,42,73,0.45)] backdrop-blur transition-colors hover:border-brand-orange/40 lg:flex xl:text-xs ${item.position}`}
                >
                  <span className="flex text-brand-orange">
                    <Icon size={18} strokeWidth={2.2} />
                  </span>

                  <span>{item.label}</span>
                </motion.button>
              );
            })}

            <motion.button
              type="button"
              onClick={() => focusPlaceOnMap("isabela-city")}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7 }}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Find Isabela Ferry Port on the map"
              className="absolute bottom-[9%] right-0 z-20 hidden cursor-pointer items-center gap-2.5 rounded-xl border border-white/85 bg-white/95 px-3.5 py-2.5 text-[11px] font-bold text-brand-navy shadow-[0_12px_30px_-14px_rgba(20,42,73,0.45)] backdrop-blur transition-colors hover:border-brand-orange/40 sm:flex"
            >
              <Ship
                size={20}
                strokeWidth={1.9}
                className="text-brand-orange"
              />

              <span>Isabela Ferry Port</span>
            </motion.button>

            <div
              aria-hidden="true"
              className="absolute bottom-[4%] left-1/2 z-20 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-brand-blue shadow-lg backdrop-blur lg:hidden"
            >
              <Waves size={20} />
            </div>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="tennun-weave-bar h-2 w-full opacity-90"
      />
    </section>
  );
}
