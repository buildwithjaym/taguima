import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Compass,
  LifeBuoy,
  PhoneCall,
  ShieldAlert,
  Siren,
} from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Basilan Emergency Hotlines — One-Tap Call",
  description:
    "Verified emergency hotlines for Basilan, Isabela City, and Lamitan City. Tap to call CDRRMO, PDRRMO, PNP, or 911 immediately while traveling.",
  alternates: {
    canonical: "/emergency",
  },
};

const hotlineGroups = [
  {
    area: "Isabela City, Basilan",
    badge: "Ferry Gateway & Malamawi",
    items: [
      {
        name: "CDRRMO Isabela City",
        role: "Disaster Response, Rescue & Medical",
        display: "0997-778-8881",
        tel: "tel:+639977788881",
        icon: LifeBuoy,
      },
      {
        name: "Isabela City Police Station (ICPS)",
        role: "PNP Assistance & Tourist Safety",
        display: "0917-701-3250",
        tel: "tel:+639177013250",
        icon: ShieldAlert,
      },
    ],
  },
  {
    area: "Lamitan City, Basilan",
    badge: "East Basilan & Yakan Heritage",
    items: [
      {
        name: "CDRRMO Lamitan City (Primary)",
        role: "Emergency Rescue & Operations",
        display: "0966-403-6127",
        tel: "tel:+639664036127",
        icon: LifeBuoy,
      },
      {
        name: "CDRRMO Lamitan City (Backup)",
        role: "24/7 Emergency Dispatch",
        display: "0995-582-8020",
        tel: "tel:+639955828020",
        icon: Siren,
      },
      {
        name: "Lamitan City Police Station",
        role: "PNP Assistance & Local Security",
        display: "0998-967-4689",
        tel: "tel:+639989674689",
        icon: ShieldAlert,
      },
    ],
  },
  {
    area: "Basilan Provincial Command",
    badge: "Island-Wide Coverage",
    items: [
      {
        name: "Basilan PDRRMO Command Center",
        role: "Provincial Disaster & Emergency Ops",
        display: "0966-755-4000",
        tel: "tel:+639667554000",
        icon: AlertCircle,
      },
      {
        name: "Basilan Police Provincial Office",
        role: "Provincial PNP Desk",
        display: "0997-664-3779",
        tel: "tel:+639976643779",
        icon: ShieldAlert,
      },
    ],
  },
];

export default function EmergencyPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-brand-blue-soft/35">
      <SiteHeader />

      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue transition-colors hover:text-brand-orange"
        >
          <ArrowLeft size={14} />
          Back to Discover Basilan
        </Link>

        {/* Hero Banner */}
        <div className="mt-5 overflow-hidden rounded-3xl bg-brand-navy p-6 text-white shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FFB14D]">
                <Siren size={13} className="text-brand-orange" />
                One-Tap Emergency Assistance
              </span>

              <h1 className="mt-4 font-heading text-3xl font-black tracking-tight sm:text-4xl">
                Basilan Emergency Hotlines
              </h1>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Tap any number below to immediately place a phone call on your
                mobile device. Save or bookmark this page before crossing to
                Malamawi or traveling to Lamitan.
              </p>
            </div>

            <a
              href="tel:911"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-red-600 px-7 py-4 text-base font-black text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-red-700"
            >
              <PhoneCall size={22} className="animate-pulse" />
              <span>Call 911 Now</span>
            </a>
          </div>
        </div>

        {/* Hotline Cards */}
        <div className="mt-8 space-y-8">
          {hotlineGroups.map((group) => (
            <section
              key={group.area}
              className="rounded-3xl border border-brand-border bg-white p-5 shadow-xs sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-4">
                <h2 className="font-heading text-xl font-black text-brand-navy">
                  {group.area}
                </h2>
                <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-blue">
                  {group.badge}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-border bg-brand-blue-soft/35 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-navy shadow-2xs">
                          <Icon size={19} className="text-brand-orange" />
                        </span>
                        <div>
                          <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                            {item.name}
                          </h3>
                          <p className="text-xs text-brand-muted">{item.role}</p>
                          <p className="mt-1 font-heading text-sm font-black text-brand-blue">
                            {item.display}
                          </p>
                        </div>
                      </div>

                      <a
                        href={item.tel}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-brand-orange-dark"
                      >
                        <PhoneCall size={14} />
                        Call Now
                      </a>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Helpful Return CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-border bg-white p-6">
          <div>
            <p className="font-heading text-base font-extrabold text-brand-navy">
              Planning your Basilan trip?
            </p>
            <p className="text-xs text-brand-muted">
              Check live ferry weather and build a step-by-step itinerary.
            </p>
          </div>
          <Link
            href="/plan"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-xs font-extrabold text-white transition-colors hover:bg-brand-blue-dark"
          >
            <Compass size={15} />
            Open AI Trip Planner
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
