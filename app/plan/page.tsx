import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { PlanPageClient } from "@/components/landing/plan-page-client";

export const metadata: Metadata = {
  title: "AI Basilan Trip Planner",
  description:
    "Plan your Basilan trip with TAGUIMA AI (Gemini 3.5 Flash Lite). Set group size (pax), PHP budget, food allergies, check live Basilan weather, and share your itinerary via link or QR code.",
  alternates: {
    canonical: "/plan",
  },
};

export default function PlanPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-brand-blue-soft/35">
      <SiteHeader />

      <section className="mx-auto w-full max-w-[1400px] px-4 pb-20 pt-8 sm:px-8 sm:pt-12 lg:px-12 xl:px-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue transition-colors hover:text-brand-orange"
            >
              <ArrowLeft size={14} />
              Back to Discover Basilan
            </Link>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-navy">
              <Sparkles size={12} className="text-brand-orange" />
              TAGUIMA AI Trip Studio · Gemini 3.5 Flash Lite
            </div>

            <h1 className="mt-3 font-heading text-3xl font-black tracking-tight text-brand-navy sm:text-4xl lg:text-[44px]">
              Plan your Basilan journey.
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-7 text-brand-muted sm:text-base">
              Enter your group size (pax), PHP budget, and any food allergies.
              Get a weather-aware Basilan itinerary with live MapLibre routes,
              then share it with friends via link or QR code.
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-brand-border bg-white p-10 text-center text-sm font-semibold text-brand-muted">
              Loading TAGUIMA AI Trip Planner...
            </div>
          }
        >
          <PlanPageClient />
        </Suspense>
      </section>

      <SiteFooter />
    </main>
  );
}
