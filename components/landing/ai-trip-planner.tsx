"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import QRCode from "qrcode";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bus,
  Check,
  CheckSquare,
  CloudRain,
  CloudSun,
  Compass,
  Copy,
  Download,
  MapPin,
  Minus,
  Navigation,
  Palette,
  PhoneCall,
  Plus,
  QrCode,
  RotateCcw,
  Route,
  Share2,
  ShieldCheck,
  Ship,
  Sparkles,
  Square,
  Sun,
  Trees,
  UserCheck,
  Users,
  Utensils,
  Wallet,
  Waves,
  Wand2,
  Wind,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type {
  TripPlanRequest,
  TripPlanResponse,
  WeatherDay,
} from "@/app/api/plan-trip/route";
import { BASILAN_PLACES, type BasilanPlace } from "@/lib/basilan-data";
import { BasilanMap } from "./basilan-map";
import { useLanding } from "./landing-context";

const quickPrompts = [
  "2-day Malamawi beach & Yakan weaving trip from Zamboanga",
  "1-day express island escape with pastil & white sand",
  "3-day slow cultural, mangrove & Lamitan food journey",
  "Family weekend with calm beaches and local markets",
];

const interestOptions = [
  { id: "beaches", label: "Beaches & Coves", icon: Waves },
  { id: "culture", label: "Yakan Weaving", icon: Palette },
  { id: "food", label: "Local Food", icon: Utensils },
  { id: "nature", label: "Mangroves", icon: Trees },
];

const allergyOptions = [
  "Seafood / Shellfish",
  "Peanuts / Nuts",
  "Dairy / Lactose",
  "Halal-Strict",
  "Vegetarian",
];

const loadingMessages = [
  "Checking Zamboanga–Isabela sea & weather conditions...",
  "Calculating km distances, ferry & tricycle fares...",
  "Applying your allergy guard & Yakan cultural stops...",
];

function encodeSharePayload(payload: TripPlanRequest): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(encoded: string): Partial<TripPlanRequest> | null {
  try {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as Partial<TripPlanRequest>;
  } catch {
    return null;
  }
}

export function AiTripPlanner({
  initialShareParam,
}: {
  initialShareParam?: string;
}) {
  const { focusPlaceOnMap } = useLanding();

  const [decodedInitial] = useState<Partial<TripPlanRequest> | null>(() =>
    initialShareParam ? decodeSharePayload(initialShareParam) : null
  );

  // View state: "stepper" | "loading" | "output"
  const [viewMode, setViewMode] = useState<"stepper" | "loading" | "output">(
    decodedInitial ? "loading" : "stepper"
  );
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  // Form state
  const [prompt, setPrompt] = useState(decodedInitial?.prompt ?? "");
  const [days, setDays] = useState<number>(decodedInitial?.days ?? 2);
  const [pax, setPax] = useState<number>(decodedInitial?.pax ?? 2);
  const [pace, setPace] = useState<TripPlanRequest["pace"]>(
    decodedInitial?.pace ?? "balanced"
  );
  const [budgetTier, setBudgetTier] = useState<TripPlanRequest["budgetTier"]>(
    decodedInitial?.budgetTier ?? "comfort"
  );
  const [budgetPhp, setBudgetPhp] = useState<number>(
    decodedInitial?.budgetPhp ?? 8000
  );
  const [allergies, setAllergies] = useState<string[]>(
    decodedInitial?.allergies ?? []
  );
  const [allergyNotes, setAllergyNotes] = useState(
    decodedInitial?.allergyNotes ?? ""
  );
  const [departureFrom, setDepartureFrom] = useState<
    NonNullable<TripPlanRequest["departureFrom"]>
  >(decodedInitial?.departureFrom ?? "zamboanga");
  const [wantsGuide, setWantsGuide] = useState<boolean>(
    decodedInitial?.wantsGuide ?? false
  );
  const [interests, setInterests] = useState<string[]>(
    decodedInitial?.interests ?? ["beaches", "culture"]
  );

  // Output state
  const [plan, setPlan] = useState<TripPlanResponse | null>(null);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedGuideMsg, setCopiedGuideMsg] = useState(false);

  // Modals
  const [selectedWeather, setSelectedWeather] = useState<WeatherDay | null>(
    null
  );
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [isLocalhost, setIsLocalhost] = useState(false);

  const getTravelersType = (count: number): TripPlanRequest["travelers"] => {
    if (count === 1) return "solo";
    if (count === 2) return "couple";
    if (count <= 5) return "family";
    return "friends";
  };

  const buildCurrentRequest = (
    overridePrompt?: string
  ): TripPlanRequest => ({
    prompt: overridePrompt ?? prompt,
    days,
    pax,
    travelers: getTravelersType(pax),
    pace,
    budgetPhp,
    budgetTier,
    allergies,
    allergyNotes,
    departureFrom,
    wantsGuide,
    interests,
  });

  // Rotate loading message while generating
  useEffect(() => {
    if (viewMode !== "loading") return;
    const timer = window.setInterval(() => {
      setLoadingMsgIdx((i) => (i + 1) % loadingMessages.length);
    }, 950);
    return () => window.clearInterval(timer);
  }, [viewMode]);

  // Hydrate shared itinerary on mount if ?share= is present
  useEffect(() => {
    if (!decodedInitial) return;

    const hydrated: TripPlanRequest = {
      prompt: decodedInitial.prompt ?? "",
      days: decodedInitial.days ?? 2,
      pax: decodedInitial.pax ?? 2,
      travelers: decodedInitial.travelers ?? "couple",
      pace: decodedInitial.pace ?? "balanced",
      budgetPhp: decodedInitial.budgetPhp ?? 8000,
      budgetTier: decodedInitial.budgetTier ?? "comfort",
      allergies: decodedInitial.allergies ?? [],
      allergyNotes: decodedInitial.allergyNotes ?? "",
      departureFrom: decodedInitial.departureFrom ?? "zamboanga",
      wantsGuide: decodedInitial.wantsGuide ?? false,
      interests: decodedInitial.interests ?? ["beaches", "culture"],
    };

    let active = true;
    fetch("/api/plan-trip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(hydrated),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: TripPlanResponse | null) => {
        if (active && data) {
          setPlan(data);
          setActiveDay(1);
          setViewMode("output");
        } else if (active) {
          setViewMode("stepper");
        }
      })
      .catch(() => {
        if (active) setViewMode("stepper");
      });

    return () => {
      active = false;
    };
  }, [decodedInitial]);

  const handleGenerate = async (customPrompt?: string) => {
    setViewMode("loading");
    setLoadingMsgIdx(0);
    const minDelay = new Promise((r) => setTimeout(r, 1100));

    try {
      const payload = buildCurrentRequest(customPrompt);
      const [res] = await Promise.all([
        fetch("/api/plan-trip", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        minDelay,
      ]);

      if (res.ok) {
        const data = (await res.json()) as TripPlanResponse;
        setPlan(data);
        setActiveDay(1);
        setCheckedItems({});
        setViewMode("output");
      } else {
        setViewMode("stepper");
      }
    } catch {
      setViewMode("stepper");
    }
  };

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const toggleAllergy = (item: string) => {
    setAllergies((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleBudgetTierChange = (tier: TripPlanRequest["budgetTier"]) => {
    setBudgetTier(tier);
    const perPax = tier === "local" ? 2000 : tier === "comfort" ? 4000 : 7500;
    setBudgetPhp(perPax * pax);
  };

  const openShareDialog = async () => {
    const encoded = encodeSharePayload(buildCurrentRequest());
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://taguima-app.vercel.app/";
    const localCheck =
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1");
    setIsLocalhost(localCheck);

    const fullUrl = `${origin}/plan?share=${encoded}`;
    setShareUrl(fullUrl);

    try {
      const dataUrl = await QRCode.toDataURL(fullUrl, {
        width: 260,
        margin: 2,
        color: {
          dark: "#0B2B5B",
          light: "#FFFFFF",
        },
      });
      setQrDataUrl(dataUrl);
    } catch {
      setQrDataUrl("");
    }
    setShareOpen(true);
  };

  const handleCopyShareUrl = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleCopyItineraryText = async () => {
    if (!plan) return;
    const text = [
      plan.title,
      plan.summary,
      `Per Person: ${plan.estimatedBudgetPhp.perPersonRange}`,
      `Group Total: ${plan.estimatedBudgetPhp.groupTotalRange}`,
      `Allergy Safety: ${plan.allergySafetyNote}`,
      "",
      ...plan.days.flatMap((day) => [
        `DAY ${day.dayNumber}: ${day.theme}`,
        ...day.stops.map(
          (stop) =>
            `  ${stop.stepNumber}. ${stop.time} — ${stop.place} (${stop.distanceKm} · ${stop.transportMode} · ${stop.estimatedFarePhp})\n     ${stop.activity}`
        ),
        "",
      ]),
      `Ferry Note: ${plan.ferryNote}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  };

  const currentDay =
    plan?.days.find((d) => d.dayNumber === activeDay) ?? plan?.days[0];

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {/* ============================================================
            1. GUIDED 3-STEP STEPPER (FEW SIMPLE CLICKS)
           ============================================================ */}
        {viewMode === "stepper" && (
          <motion.div
            key="stepper"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-3xl rounded-3xl border border-brand-border bg-white p-5 shadow-[0_24px_70px_-28px_rgba(11,43,91,0.28)] sm:p-8"
          >
            {/* Stepper Progress Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border pb-5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-navy text-white">
                  <Sparkles size={18} className="text-brand-orange" />
                </span>
                <div>
                  <p className="font-heading text-sm font-black text-brand-navy">
                    Step {wizardStep} of 3
                  </p>
                  <p className="text-[11px] font-medium text-brand-muted">
                    {wizardStep === 1
                      ? "Where are you coming from & how many pax?"
                      : wizardStep === 2
                      ? "Set your PHP budget & food allergies"
                      : "Pick your interests & generate your guide"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {([1, 2, 3] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setWizardStep(s)}
                    aria-label={`Go to step ${s}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      wizardStep === s
                        ? "w-8 bg-brand-orange"
                        : wizardStep > s
                        ? "w-4 bg-brand-blue"
                        : "w-4 bg-brand-border"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Step Body */}
            <AnimatePresence mode="wait">
              {wizardStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-6"
                >
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      <Ship size={14} className="text-brand-blue" />
                      1. Where are you starting from?
                    </p>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          {
                            id: "zamboanga",
                            title: "Zamboanga Port",
                            sub: "Includes boat/ferry guide to Isabela",
                          },
                          {
                            id: "flight-zamboanga",
                            title: "Zamboanga Airport",
                            sub: "Airport → Port → Isabela ferry",
                          },
                          {
                            id: "basilan",
                            title: "Already in Basilan",
                            sub: "Local island & Lamitan routes",
                          },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDepartureFrom(opt.id)}
                          className={`rounded-2xl border p-3.5 text-left transition-all ${
                            departureFrom === opt.id
                              ? "border-brand-blue bg-brand-blue-soft shadow-xs"
                              : "border-brand-border bg-white hover:border-brand-blue/30"
                          }`}
                        >
                          <p className="text-xs font-extrabold text-brand-navy">
                            {opt.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-brand-muted">
                            {opt.sub}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                        <Users size={14} className="text-brand-blue" />
                        2. How many Pax?
                      </p>
                      <div className="mt-2.5 flex items-center justify-between rounded-2xl border border-brand-border bg-brand-blue-soft/40 px-4 py-2.5">
                        <button
                          type="button"
                          onClick={() => setPax((p) => Math.max(1, p - 1))}
                          aria-label="Decrease pax"
                          className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-navy shadow-2xs transition-colors hover:bg-brand-blue hover:text-white"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="font-heading text-base font-black text-brand-navy">
                          {pax} {pax === 1 ? "Traveler" : "Pax"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPax((p) => Math.min(30, p + 1))}
                          aria-label="Increase pax"
                          className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-navy shadow-2xs transition-colors hover:bg-brand-blue hover:text-white"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                        3. How many days? (1–14)
                      </p>
                      <div className="mt-2.5 flex items-center justify-between rounded-2xl border border-brand-border bg-brand-blue-soft/40 px-4 py-2.5">
                        <button
                          type="button"
                          onClick={() => setDays((d) => Math.max(1, d - 1))}
                          aria-label="Decrease days"
                          className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-navy shadow-2xs transition-colors hover:bg-brand-blue hover:text-white"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="font-heading text-base font-black text-brand-navy">
                          {days} {days === 1 ? "Day" : "Days"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDays((d) => Math.min(14, d + 1))}
                          aria-label="Increase days"
                          className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-navy shadow-2xs transition-colors hover:bg-brand-blue hover:text-white"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[1, 2, 3, 5, 7].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setDays(preset)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                              days === preset
                                ? "bg-brand-navy text-white"
                                : "border border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                            }`}
                          >
                            {preset}d
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {wizardStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                        <Wallet size={14} className="text-brand-orange" />
                        Total Group Budget ({pax} Pax)
                      </p>
                      <span className="font-heading text-lg font-black text-brand-orange-dark">
                        ₱{budgetPhp.toLocaleString()}
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "local", label: "Local / Saver" },
                          { id: "comfort", label: "Comfort" },
                          { id: "curated", label: "Curated Private" },
                        ] as const
                      ).map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => handleBudgetTierChange(b.id)}
                          className={`rounded-xl py-2.5 text-xs font-bold transition-colors ${
                            budgetTier === b.id
                              ? "bg-brand-orange text-white shadow-xs"
                              : "border border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>

                    <input
                      type="range"
                      min={1500}
                      max={60000}
                      step={500}
                      value={budgetPhp}
                      onChange={(e) => setBudgetPhp(Number(e.target.value))}
                      aria-label="Total group budget in PHP"
                      className="mt-4 h-2 w-full cursor-pointer accent-brand-orange"
                    />
                    <div className="mt-1 flex justify-between text-[11px] font-semibold text-brand-muted">
                      <span>₱1,500</span>
                      <span>
                        ~₱{Math.round(budgetPhp / pax).toLocaleString()} / pax
                      </span>
                      <span>₱60,000</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-brand-border bg-brand-blue-soft/45 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      <AlertTriangle size={14} className="text-brand-orange" />
                      Food Allergies &amp; Dietary Guard
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {allergyOptions.map((item) => {
                        const active = allergies.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleAllergy(item)}
                            aria-pressed={active}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                              active
                                ? "border-brand-orange bg-brand-orange-light text-brand-orange-dark"
                                : "border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={allergyNotes}
                      onChange={(e) => setAllergyNotes(e.target.value)}
                      placeholder="Other allergies or dietary notes? (optional)"
                      className="mt-3 w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-xs text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                </motion.div>
              )}

              {wizardStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-6"
                >
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      What do you want to experience?
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {interestOptions.map((opt) => {
                        const Icon = opt.icon;
                        const selected = interests.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleInterest(opt.id)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                              selected
                                ? "border-brand-blue bg-brand-blue text-white shadow-xs"
                                : "border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                            }`}
                          >
                            <Icon size={14} />
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      Trip Pace
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "relaxed", label: "Relaxed" },
                          { id: "balanced", label: "Balanced" },
                          { id: "explorer", label: "Explorer" },
                        ] as const
                      ).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPace(p.id)}
                          className={`rounded-xl py-2.5 text-xs font-bold transition-colors ${
                            pace === p.id
                              ? "bg-brand-navy text-white shadow-xs"
                              : "border border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-trip-prompt"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-navy"
                    >
                      Custom request (Optional)
                    </label>
                    <textarea
                      id="ai-trip-prompt"
                      rows={2}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. Sunset at Malamawi, Yakan weaving in Lamitan, and budget-friendly rides..."
                      className="mt-2 w-full resize-none rounded-2xl border border-brand-border bg-brand-blue-soft/30 p-3.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none"
                    />

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {quickPrompts.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => {
                            setPrompt(chip);
                            void handleGenerate(chip);
                          }}
                          className="rounded-full border border-brand-border bg-white px-3 py-1 text-[11px] font-semibold text-brand-navy transition-colors hover:border-brand-blue/40 hover:bg-brand-blue-light/50"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Book a Local Travel Guide Toggle */}
                  <div className="rounded-2xl border border-brand-border bg-brand-blue-soft/50 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      <UserCheck size={14} className="text-brand-blue" />
                      Do you want to book a Local Travel Guide?
                    </p>
                    <p className="mt-1 text-[11px] text-brand-muted">
                      If yes, we&apos;ll include local tourism guide contacts, daily rates, and a ready-to-send booking message.
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setWantsGuide(true)}
                        aria-pressed={wantsGuide}
                        className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors ${
                          wantsGuide
                            ? "bg-brand-blue text-white shadow-xs"
                            : "border border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                        }`}
                      >
                        Yes, include guide details
                      </button>
                      <button
                        type="button"
                        onClick={() => setWantsGuide(false)}
                        aria-pressed={!wantsGuide}
                        className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors ${
                          !wantsGuide
                            ? "bg-brand-navy text-white shadow-xs"
                            : "border border-brand-border bg-white text-brand-muted hover:text-brand-navy"
                        }`}
                      >
                        No, self-guided
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stepper Navigation Footer */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-brand-border pt-5">
              {wizardStep > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setWizardStep((s) => (s === 3 ? 2 : 1) as 1 | 2 | 3)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:bg-brand-blue-soft"
                >
                  <ArrowLeft size={15} />
                  Back
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-brand-muted">
                  3 quick steps · Takes 15 seconds
                </span>
              )}

              {wizardStep < 3 ? (
                <button
                  type="button"
                  onClick={() =>
                    setWizardStep((s) => (s === 1 ? 2 : 3) as 1 | 2 | 3)
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-brand-blue-dark"
                >
                  Continue
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleGenerate()}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(255,138,0,0.85)] transition-all hover:-translate-y-0.5 hover:bg-brand-orange-dark"
                >
                  <Wand2 size={17} />
                  Generate My Basilan Plan
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* ============================================================
            2. ANIMATED LOADING SCREEN
           ============================================================ */}
        {viewMode === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-3xl border border-brand-border bg-white px-6 py-16 text-center shadow-[0_24px_70px_-28px_rgba(11,43,91,0.28)] sm:py-20"
          >
            <div className="relative flex size-24 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-blue/20" />
              <span className="absolute inset-2 animate-pulse rounded-full bg-brand-orange/20" />
              <span className="relative flex size-16 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-lg">
                <Compass size={30} className="animate-spin text-brand-orange" />
              </span>
            </div>

            <h2 className="mt-7 font-heading text-2xl font-black text-brand-navy">
              Building your Basilan Travel Guide
            </h2>

            <AnimatePresence mode="wait">
              <motion.p
                key={loadingMsgIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-2.5 text-sm font-semibold text-brand-blue"
              >
                {loadingMessages[loadingMsgIdx]}
              </motion.p>
            </AnimatePresence>

            <div className="mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-brand-blue-soft">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-brand-blue via-brand-orange to-brand-teal"
              />
            </div>
          </motion.div>
        )}

        {/* ============================================================
            3. OUTPUT-ONLY VIEW (CLEAN ITINERARY + WEATHER + MAP)
           ============================================================ */}
        {viewMode === "output" && plan && currentDay && (
          <motion.div
            key="output"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            {/* Top Action Bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  setWizardStep(1);
                  setViewMode("stepper");
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-xs font-extrabold text-brand-navy shadow-2xs transition-colors hover:border-brand-blue/40 hover:text-brand-blue sm:w-auto"
              >
                <RotateCcw size={14} />
                Edit Trip / Plan Another
              </button>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={openShareDialog}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-brand-blue"
                >
                  <QrCode size={15} className="text-brand-orange" />
                  Share / QR
                </button>

                <button
                  type="button"
                  onClick={handleCopyItineraryText}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:bg-brand-blue-soft"
                >
                  {copiedText ? <Check size={14} /> : <Copy size={14} />}
                  {copiedText ? "Copied" : "Copy text"}
                </button>
              </div>
            </div>

            {/* CLICKABLE BASILAN WEATHER FORECAST STRIP (OPENS MODAL) */}
            <div className="rounded-3xl border border-brand-border bg-white p-4 shadow-xs sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-brand-blue-light text-brand-blue">
                    <CloudSun size={17} />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-black uppercase tracking-wider text-brand-navy">
                      Basilan Weather Forecast (Tap any day for details)
                    </p>
                    <p className="text-[11px] text-brand-muted">
                      Live Isabela Channel &amp; Malamawi crossing outlook
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-light px-3 py-1 text-[10px] font-extrabold text-brand-teal">
                  <Wind size={12} />
                  {plan.weatherForecast[0]?.seaAdvisory}
                </span>
              </div>

              <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
                {plan.weatherForecast.map((w) => {
                  const isRainy = w.rainChance >= 50;
                  const WeatherIcon = isRainy
                    ? CloudRain
                    : w.condition.includes("Clear")
                    ? Sun
                    : CloudSun;
                  return (
                    <button
                      key={w.date}
                      type="button"
                      onClick={() => setSelectedWeather(w)}
                      className="flex min-w-[175px] flex-1 cursor-pointer items-center gap-3 rounded-2xl border border-brand-border bg-brand-blue-soft/45 px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:bg-white hover:shadow-sm"
                    >
                      <WeatherIcon
                        size={20}
                        className={
                          isRainy
                            ? "shrink-0 text-brand-blue"
                            : "shrink-0 text-brand-orange"
                        }
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold text-brand-navy">
                          {w.dayLabel} · {w.tempMax}°/{w.tempMin}°C
                        </p>
                        <p className="truncate text-[10px] font-semibold text-brand-muted">
                          {w.condition} · Rain {w.rainChance}%
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MAIN ITINERARY CARD */}
            <div className="rounded-3xl border border-brand-border bg-white p-5 shadow-[0_24px_60px_-28px_rgba(11,43,91,0.28)] sm:p-8">
              <div className="border-b border-brand-border pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange-light px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-orange-dark">
                    <Sparkles size={11} />
                    {plan.mode === "gemini-3.5-flash-lite"
                      ? "Gemini 3.5 Flash Lite"
                      : "TAGUIMA Travel Guide"}
                  </span>
                  <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-[10px] font-bold text-brand-blue">
                    {plan.estimatedBudgetPhp.groupTotalRange}
                  </span>
                  <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-[10px] font-bold text-brand-navy">
                    {plan.estimatedBudgetPhp.perPersonRange}
                  </span>
                </div>

                <h2 className="mt-3 font-heading text-2xl font-black text-brand-navy sm:text-3xl">
                  {plan.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-brand-muted">
                  {plan.summary}
                </p>
              </div>

              {/* Allergy Guard */}
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-brand-teal/20 bg-brand-teal-light/55 p-3.5 text-xs leading-5 text-brand-navy">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-teal"
                />
                <span>{plan.allergySafetyNote}</span>
              </div>

              {/* Day Tabs */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {plan.days.map((day) => (
                    <button
                      key={day.dayNumber}
                      type="button"
                      onClick={() => setActiveDay(day.dayNumber)}
                      className={`shrink-0 rounded-xl px-4 py-2 text-xs font-extrabold transition-all ${
                        currentDay.dayNumber === day.dayNumber
                          ? "bg-brand-blue text-white shadow-xs"
                          : "bg-brand-blue-soft text-brand-navy hover:bg-brand-blue-light"
                      }`}
                    >
                      Day {day.dayNumber}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    focusPlaceOnMap(
                      currentDay.stops[0]?.placeId ?? "isabela-city",
                      { showRoute: true }
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-orange-dark transition-colors hover:text-brand-blue"
                >
                  <Route size={14} />
                  Show all stops on map
                </button>
              </div>

              <div className="mt-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-brand-blue">
                  Day {currentDay.dayNumber}: {currentDay.theme}
                </p>
                {currentDay.weatherSummary && (
                  <p className="mt-0.5 text-[11px] font-semibold text-brand-muted">
                    {currentDay.weatherSummary}
                  </p>
                )}
              </div>

              {/* Step-by-Step 1, 2, 3, 4 Travel Guide with KM, Ride & Fare */}
              <ol className="mt-4 space-y-4">
                {currentDay.stops.map((stop, idx) => (
                  <li
                    key={`${currentDay.dayNumber}-${stop.time}-${stop.place}`}
                    className="rounded-2xl border border-brand-border bg-brand-blue-soft/35 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-navy font-heading text-xs font-black text-white">
                          0{stop.stepNumber ?? idx + 1}
                        </span>
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-orange-dark">
                            {stop.time}
                          </span>
                          <h3 className="font-heading text-base font-extrabold text-brand-navy sm:text-lg">
                            {stop.place}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          focusPlaceOnMap(stop.placeId, { showRoute: true })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3 py-1.5 text-xs font-bold text-brand-blue shadow-2xs transition-colors hover:bg-brand-blue hover:text-white"
                      >
                        <Compass size={13} />
                        Show on map
                      </button>
                    </div>

                    {/* KM + What to Ride + Estimated Fare Badges */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-brand-navy ring-1 ring-brand-border">
                        <Navigation size={12} className="text-brand-blue" />
                        {stop.distanceKm}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-brand-navy ring-1 ring-brand-border">
                        <Bus size={12} className="text-brand-teal" />
                        {stop.transportMode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-orange-light px-2.5 py-1 text-[11px] font-extrabold text-brand-orange-dark">
                        <Wallet size={12} />
                        {stop.estimatedFarePhp}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                      {stop.activity}
                    </p>

                    {stop.allergyNote && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-brand-orange-light/75 px-2.5 py-1 text-[11px] font-bold text-brand-orange-dark">
                        <AlertTriangle size={12} />
                        {stop.allergyNote}
                      </p>
                    )}

                    <p className="mt-2.5 flex items-start gap-1.5 text-[11px] font-semibold text-brand-teal">
                      <MapPin size={12} className="mt-0.5 shrink-0" />
                      <span>{stop.culturalTip}</span>
                    </p>
                  </li>
                ))}
              </ol>

              {/* Budget & Checklist */}
              <div className="mt-6 grid gap-4 border-t border-brand-border pt-6 sm:grid-cols-2">
                <div className="rounded-2xl bg-brand-blue-soft/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-navy">
                      <Wallet size={13} className="text-brand-orange" />
                      Estimated Cost ({plan.estimatedBudgetPhp.pax} Pax)
                    </p>
                    <span className="text-[10px] font-bold text-brand-blue">
                      {plan.estimatedBudgetPhp.perPersonRange}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {plan.estimatedBudgetPhp.breakdown.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-brand-muted">{item.label}</span>
                        <span className="font-bold text-brand-navy">
                          {item.amount}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-brand-orange-light/45 p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-navy">
                    <Ship size={13} className="text-brand-blue" />
                    Smart Packing Checklist
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {plan.packingChecklist.map((item) => {
                      const checked = Boolean(checkedItems[item]);
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() =>
                              setCheckedItems((prev) => ({
                                ...prev,
                                [item]: !prev[item],
                              }))
                            }
                            className="flex w-full items-start gap-2 text-left text-[11px] leading-5 text-brand-navy"
                          >
                            {checked ? (
                              <CheckSquare
                                size={14}
                                className="mt-0.5 shrink-0 text-brand-teal"
                              />
                            ) : (
                              <Square
                                size={14}
                                className="mt-0.5 shrink-0 text-brand-muted"
                              />
                            )}
                            <span
                              className={checked ? "line-through opacity-60" : ""}
                            >
                              {item}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Local Travel Guide Booking Card (if requested) */}
              {plan.localGuideBooking && (
                <div className="mt-6 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft/65 p-5">
                  <div className="flex flex-col gap-2 border-b border-brand-border pb-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-brand-blue text-white">
                        <UserCheck size={17} />
                      </span>
                      <div>
                        <p className="font-heading text-sm font-black text-brand-navy">
                          Local Basilan Travel Guide Booking
                        </p>
                        <p className="text-[11px] font-semibold text-brand-blue">
                          {plan.localGuideBooking.dailyRatePhp}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        if (!plan.localGuideBooking) return;
                        try {
                          await navigator.clipboard.writeText(
                            plan.localGuideBooking.bookingMessage
                          );
                          setCopiedGuideMsg(true);
                          setTimeout(() => setCopiedGuideMsg(false), 2200);
                        } catch {
                          // Ignore clipboard errors
                        }
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-brand-navy shadow-2xs ring-1 ring-brand-border transition-colors hover:bg-brand-navy hover:text-white"
                    >
                      {copiedGuideMsg ? <Check size={13} /> : <Copy size={13} />}
                      {copiedGuideMsg ? "Message Copied" : "Copy Booking Message"}
                    </button>
                  </div>

                  <ul className="mt-3 grid gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
                    {plan.localGuideBooking.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-brand-teal"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {plan.localGuideBooking.recommendedHubs.map((hub) => (
                      <div
                        key={hub.name}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-brand-border bg-white p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-brand-navy">
                            {hub.name}
                          </p>
                          <p className="text-[11px] text-brand-muted">
                            {hub.coverage}
                          </p>
                          <p className="mt-0.5 text-xs font-black text-brand-blue">
                            {hub.contactNumber}
                          </p>
                        </div>

                        <a
                          href={hub.tel}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-orange px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-brand-orange-dark"
                        >
                          <PhoneCall size={13} />
                          Call Desk
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-4 flex items-center gap-2 text-[11px] font-medium text-brand-muted">
                <Ship size={13} className="shrink-0 text-brand-blue" />
                {plan.ferryNote}
              </p>
            </div>

            {/* EMBEDDED INTERACTIVE DAY-AWARE MAP */}
            <div id="map" className="scroll-mt-24">
              <BasilanMap
                dayPlaces={currentDay.stops
                  .map((s) => BASILAN_PLACES.find((p) => p.id === s.placeId))
                  .filter((p): p is BasilanPlace => Boolean(p))}
                activeDayNumber={currentDay.dayNumber}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WEATHER DETAILS MODAL */}
      <Dialog
        open={Boolean(selectedWeather)}
        onOpenChange={(open) => {
          if (!open) setSelectedWeather(null);
        }}
      >
        <DialogContent className="max-w-md rounded-3xl border border-brand-border bg-white p-6">
          {selectedWeather && (
            <div>
              <DialogHeader>
                <DialogTitle className="font-heading text-xl font-black text-brand-navy">
                  Basilan Weather · {selectedWeather.dayLabel}
                </DialogTitle>
                <DialogDescription className="text-xs text-brand-muted">
                  Isabela Channel &amp; Malamawi Island forecast
                </DialogDescription>
              </DialogHeader>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-brand-blue-soft p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-muted">
                    Condition
                  </p>
                  <p className="mt-1 font-heading text-base font-black text-brand-navy">
                    {selectedWeather.condition}
                  </p>
                </div>
                <div className="rounded-2xl bg-brand-orange-light/70 p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-orange-dark">
                    Temperature
                  </p>
                  <p className="mt-1 font-heading text-base font-black text-brand-navy">
                    {selectedWeather.tempMin}°C – {selectedWeather.tempMax}°C
                  </p>
                </div>
                <div className="rounded-2xl bg-brand-blue-soft p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-muted">
                    Rain Chance
                  </p>
                  <p className="mt-1 font-heading text-base font-black text-brand-blue">
                    {selectedWeather.rainChance}%
                  </p>
                </div>
                <div className="rounded-2xl bg-brand-blue-soft p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-muted">
                    Wind Speed
                  </p>
                  <p className="mt-1 font-heading text-base font-black text-brand-navy">
                    {selectedWeather.windKmh} km/h
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-brand-teal/20 bg-brand-teal-light/60 p-4 text-xs leading-relaxed text-brand-navy">
                <p className="font-extrabold text-brand-teal">
                  Sea &amp; Bangka Crossing Advisory
                </p>
                <p className="mt-1">{selectedWeather.seaAdvisory}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* SHAREABLE LINK + QR CODE MODAL */}
      <Dialog open={shareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="max-w-md rounded-3xl border border-brand-border bg-white p-6">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-black text-brand-navy">
              Share your Basilan itinerary
            </DialogTitle>
            <DialogDescription className="text-xs leading-5 text-brand-muted">
              Friends can scan this QR code or open the link to load your exact
              pax, budget, allergy-safe stops, and step-by-step guide.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 flex flex-col items-center rounded-2xl border border-brand-border bg-brand-blue-soft/60 p-5">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt="QR code for shared Basilan itinerary"
                width={210}
                height={210}
                className="rounded-xl border border-brand-border bg-white p-2 shadow-sm"
              />
            ) : (
              <div className="flex size-[210px] items-center justify-center rounded-xl bg-white text-xs text-brand-muted">
                Generating QR...
              </div>
            )}

            {plan && (
              <p className="mt-3 text-center text-[11px] font-bold text-brand-navy">
                {plan.title}
              </p>
            )}
          </div>

          {isLocalhost && (
            <p className="mt-2 rounded-xl bg-brand-orange-light/70 px-3 py-2 text-[11px] font-semibold text-brand-orange-dark">
              Running on localhost: this link automatically switches to your
              live domain once deployed online.
            </p>
          )}

          <div className="mt-2 flex items-center gap-2 rounded-xl border border-brand-border bg-brand-blue-soft/40 p-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Shareable itinerary link"
              className="min-w-0 flex-1 bg-transparent px-2 text-xs text-brand-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyShareUrl}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-blue px-3 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-blue-dark"
            >
              {copiedLink ? <Check size={13} /> : <Copy size={13} />}
              {copiedLink ? "Copied" : "Copy link"}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap justify-end gap-2">
            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="taguima-basilan-itinerary-qr.png"
                className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border px-4 py-2 text-xs font-bold text-brand-navy transition-colors hover:bg-brand-blue-soft"
              >
                <Download size={14} />
                Save QR PNG
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.share && plan) {
                  void navigator.share({
                    title: plan.title,
                    text: plan.summary,
                    url: shareUrl,
                  });
                } else {
                  void handleCopyShareUrl();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-orange px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-brand-orange-dark"
            >
              <Share2 size={14} />
              Share with friends
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
