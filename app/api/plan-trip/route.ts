import { NextResponse } from "next/server";

export type TripPlanRequest = {
  prompt?: string;
  days: number;
  pax: number;
  travelers: "solo" | "couple" | "family" | "friends";
  pace: "relaxed" | "balanced" | "explorer";
  budgetPhp: number;
  budgetTier: "local" | "comfort" | "curated";
  allergies: string[];
  allergyNotes?: string;
  departureFrom?: "zamboanga" | "basilan" | "flight-zamboanga";
  wantsGuide?: boolean;
  interests: string[];
};

export type WeatherDay = {
  date: string;
  dayLabel: string;
  condition: string;
  tempMax: number;
  tempMin: number;
  rainChance: number;
  windKmh: number;
  seaAdvisory: string;
};

export type TripStop = {
  stepNumber: number;
  time: string;
  place: string;
  placeId: string;
  category: "beach" | "culture" | "food" | "stay";
  distanceKm: string;
  transportMode: string;
  estimatedFarePhp: string;
  activity: string;
  culturalTip: string;
  allergyNote?: string;
};

export type TripDay = {
  dayNumber: number;
  theme: string;
  weatherSummary?: string;
  stops: TripStop[];
};

export type LocalGuideBooking = {
  requested: boolean;
  dailyRatePhp: string;
  recommendedHubs: {
    name: string;
    coverage: string;
    contactNumber: string;
    tel: string;
  }[];
  includes: string[];
  bookingMessage: string;
};

export type TripPlanResponse = {
  mode: "gemini-3.5-flash-lite" | "taguima-engine";
  title: string;
  summary: string;
  ferryNote: string;
  allergySafetyNote: string;
  weatherForecast: WeatherDay[];
  estimatedBudgetPhp: {
    perPersonRange: string;
    groupTotalRange: string;
    pax: number;
    targetBudgetPhp: number;
    breakdown: { label: string; amount: string }[];
  };
  localGuideBooking?: LocalGuideBooking;
  packingChecklist: string[];
  days: TripDay[];
};

function mapWmoCode(code: number): string {
  if (code === 0) return "Clear Sky";
  if (code <= 3) return "Partly Cloudy";
  if (code <= 48) return "Coastal Mist";
  if (code <= 67) return "Light Rain";
  if (code <= 82) return "Passing Showers";
  return "Tropical Squalls";
}

async function fetchBasilanWeather(): Promise<WeatherDay[]> {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=6.7054&longitude=121.9711&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FManila&forecast_days=5",
      { next: { revalidate: 1800 } }
    );
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();
    const daily = data?.daily;
    if (!daily?.time?.length) throw new Error("Missing daily weather");

    return (daily.time as string[]).map((dateStr, i) => {
      const dateObj = new Date(`${dateStr}T00:00:00+08:00`);
      const dayLabel =
        i === 0
          ? "Today"
          : dateObj.toLocaleDateString("en-PH", {
            weekday: "short",
            month: "short",
            day: "numeric",
          });
      const wind = Math.round(daily.wind_speed_10m_max?.[i] ?? 14);
      const rain = Math.round(daily.precipitation_probability_max?.[i] ?? 20);
      const seaAdvisory =
        wind > 28 || rain > 70
          ? "Choppy channel possible — prefer morning ferry crossings"
          : wind > 18
            ? "Light breeze — good for bangka crossings"
            : "Calm strait conditions — ideal for Malamawi";

      return {
        date: dateStr,
        dayLabel,
        condition: mapWmoCode(daily.weathercode?.[i] ?? 1),
        tempMax: Math.round(daily.temperature_2m_max?.[i] ?? 31),
        tempMin: Math.round(daily.temperature_2m_min?.[i] ?? 24),
        rainChance: rain,
        windKmh: wind,
        seaAdvisory,
      };
    });
  } catch {
    return [
      {
        date: "Day 1",
        dayLabel: "Today",
        condition: "Partly Cloudy",
        tempMax: 31,
        tempMin: 25,
        rainChance: 20,
        windKmh: 14,
        seaAdvisory: "Calm strait conditions — ideal for Malamawi",
      },
      {
        date: "Day 2",
        dayLabel: "Tomorrow",
        condition: "Clear Sky",
        tempMax: 32,
        tempMin: 25,
        rainChance: 15,
        windKmh: 12,
        seaAdvisory: "Calm strait conditions — ideal for Malamawi",
      },
      {
        date: "Day 3",
        dayLabel: "Day 3",
        condition: "Passing Showers",
        tempMax: 30,
        tempMin: 24,
        rainChance: 40,
        windKmh: 18,
        seaAdvisory: "Light breeze — good for morning bangka crossings",
      },
    ];
  }
}

function buildLocalIntelligentPlan(
  req: TripPlanRequest,
  weatherForecast: WeatherDay[]
): TripPlanResponse {
  const daysCount = Math.min(Math.max(req.days || 2, 1), 14);
  const pax = Math.min(Math.max(req.pax || 2, 1), 30);

  const combinedAllergies = [
    ...(req.allergies ?? []),
    ...(req.allergyNotes?.trim() ? [req.allergyNotes.trim()] : []),
  ];
  const hasSeafoodAllergy = combinedAllergies.some((a) =>
    /seafood|shellfish|fish|shrimp|crab/i.test(a)
  );
  const hasNutAllergy = combinedAllergies.some((a) => /peanut|nut/i.test(a));

  const allergySafetyNote =
    combinedAllergies.length > 0
      ? `Allergy Guard Active (${combinedAllergies.join(", ")}): ${hasSeafoodAllergy
        ? "Seafood stops swapped for chicken/beef pastil, tiyula itum (braised beef), and fresh tropical fruits."
        : "Local kitchen stops include ingredient checks before ordering."
      }`
      : "No food allergies specified. Enjoy Basilan's fresh harbor seafood, chicken/fish pastil, and Lamitan market sweets.";

  const targetBudget = Math.max(req.budgetPhp || 4000 * pax, 1500);
  const perPersonTarget = Math.round(targetBudget / pax);
  const perPersonLow = Math.max(
    Math.round((perPersonTarget * 0.8) / 100) * 100,
    1000
  );
  const perPersonHigh = Math.max(
    Math.round((perPersonTarget * 1.05) / 100) * 100,
    perPersonLow + 400
  );

  const groupLow = perPersonLow * pax;
  const groupHigh = perPersonHigh * pax;

  const isFromZamboanga = req.departureFrom !== "basilan";
  const ferryCost = isFromZamboanga ? 300 * pax : 0;
  const bangkaAndTrikeCost =
    Math.round((350 * daysCount * Math.ceil(pax / 4)) / 50) * 50;
  const foodCost = 500 * daysCount * pax;
  const stayCost =
    daysCount > 1
      ? Math.round((1300 * (daysCount - 1) * Math.ceil(pax / 2)) / 100) * 100
      : 350 * Math.ceil(pax / 4);
  const guideCost = req.wantsGuide ? 1000 * daysCount : 0;

  const getWeatherSummary = (idx: number) => {
    const w = weatherForecast[idx % weatherForecast.length];
    return w
      ? `${w.condition} · ${w.tempMin}–${w.tempMax}°C · ${w.seaAdvisory}`
      : undefined;
  };

  // Day 1: Zamboanga Port -> Isabela -> Malamawi
  const day1: TripDay = {
    dayNumber: 1,
    theme: isFromZamboanga
      ? "Zamboanga Ferry Crossing → Malamawi White Beach"
      : "Isabela Harbor → Malamawi White Beach",
    weatherSummary: getWeatherSummary(0),
    stops: [
      {
        stepNumber: 1,
        time: "06:45 AM",
        place: isFromZamboanga
          ? "Zamboanga Port → Isabela City Port"
          : "Isabela City Plaza & Port",
        placeId: isFromZamboanga ? "zamboanga-port" : "isabela-city",
        category: "stay",
        distanceKm: isFromZamboanga ? "~28 km sea crossing" : "~1.5 km town ride",
        transportMode: isFromZamboanga
          ? "Aleson / Montenegro Ferry or Fast Craft (1–1.5 hrs)"
          : "Shared Tricycle",
        estimatedFarePhp: isFromZamboanga
          ? "₱90 – ₱297 / pax (RoRo ₱90–₱210 · Fast Craft ₱198–₱297)"
          : "₱15 – ₱30 / pax",
        activity: isFromZamboanga
          ? "Board the morning ferry from Zamboanga City Port to Isabela City Port. Upon docking, grab warm Basilan pastil and native coffee near the plaza."
          : "Meet near Isabela City Plaza for warm Basilan pastil and native coffee before heading to the wharf.",
        culturalTip:
          "Bring a valid government ID for port manifest check-in at Zamboanga Port.",
        allergyNote: hasSeafoodAllergy
          ? "Request chicken or beef pastil instead of tuna/fish pastil."
          : undefined,
      },
      {
        stepNumber: 2,
        time: "08:30 AM",
        place: "Isabela Wharf → Malamawi Island",
        placeId: "malamawi-island",
        category: "beach",
        distanceKm: "~1.5 km channel crossing",
        transportMode: "Public Outrigger Bangka (5–10 mins)",
        estimatedFarePhp:
          pax >= 4
            ? "₱5–₱10 / pax public boat (or ₱320–₱500 chartered RT)"
            : "₱5 – ₱10 / pax one-way",
        activity:
          "Cross Isabela Channel from the boulevard wharf to Malamawi Island's landing dock.",
        culturalTip:
          "Confirm return boat timing with local boatmen if you plan to stay past sunset.",
      },
      {
        stepNumber: 3,
        time: "08:50 AM",
        place: "Malamawi White Beach",
        placeId: "malamawi-white-beach",
        category: "beach",
        distanceKm: "~4.5 km across Malamawi Island",
        transportMode: "Island Tricycle / Habal-habal",
        estimatedFarePhp: "₱200 – ₱350 round-trip hire (negotiated)",
        activity: `Ride across coconut-lined paths to Malamawi White Beach for calm swimming and white-sand relaxation (${pax} pax).`,
        culturalTip:
          "Rent a community-run bamboo cottage (₱300–₱500) to support Malamawi families.",
      },
      {
        stepNumber: 4,
        time: "03:30 PM",
        place: "Panigayan Coast",
        placeId: "panigayan",
        category: "beach",
        distanceKm: "~5 km west coast",
        transportMode: "Outrigger Bangka / Tricycle",
        estimatedFarePhp: "₱150 – ₱300 / group",
        activity:
          "Take a golden-hour coastal loop toward Panigayan overlooking the Basilan Strait.",
        culturalTip:
          "Ask permission warmly before photographing families along stilt walkways.",
      },
    ],
  };

  // Day 2: Lamitan Markets, Bulingan Falls & Boheyakan
  const day2: TripDay = {
    dayNumber: 2,
    theme: "Lamitan Markets, Bulingan Falls & Yakan Weaving",
    weatherSummary: getWeatherSummary(1),
    stops: [
      {
        stepNumber: 1,
        time: "07:45 AM",
        place: "Isabela City → Lamitan City",
        placeId: "lamitan-city",
        category: "food",
        distanceKm: "~26 km overland (45–60 mins)",
        transportMode: "Public Van / Multicab",
        estimatedFarePhp: "₱100 – ₱300 / pax",
        activity:
          "Take a scenic morning van ride east to Lamitan City. Explore market stalls for crispy lokot-lokot, pastil, and fresh highland fruits.",
        culturalTip: "Morning market hours (7 AM–10 AM) have the freshest delicacies.",
        allergyNote: hasNutAllergy
          ? "Check with stall owners that pastries are peanut-free."
          : undefined,
      },
      {
        stepNumber: 2,
        time: "10:00 AM",
        place: "Bulingan Falls",
        placeId: "bulingan-falls",
        category: "beach",
        distanceKm: "~8 km from Lamitan Poblacion",
        transportMode: "Tricycle / Habal-habal",
        estimatedFarePhp: "₱100 – ₱200 round-trip",
        activity:
          "Cool off at Basilan's iconic basalt waterfall surrounded by lush highland forest.",
        culturalTip: "Wear grippy sandals for the basalt rock steps.",
      },
      {
        stepNumber: 3,
        time: "01:30 PM",
        place: "Boheyakan Weaving Village",
        placeId: "boheyakan",
        category: "culture",
        distanceKm: "~2 km from Bulingan / ~8.5 km from Lamitan",
        transportMode: "Tricycle / Habal-habal",
        estimatedFarePhp: "₱50 – ₱150 / ride",
        activity:
          "Meet Yakan master weavers at their backstrap looms and learn the meanings behind Bunga Sama and Sinaluan motifs.",
        culturalTip:
          "Buy woven pieces directly from the artisans—each textile takes days to weeks.",
      },
      {
        stepNumber: 4,
        time: "04:30 PM",
        place: "Lamitan → Isabela City Harbor",
        placeId: "isabela-city",
        category: "food",
        distanceKm: "~26 km return + ~1 km city trike",
        transportMode: "Public Van + City Tricycle (₱15–₱50)",
        estimatedFarePhp: "₱120 – ₱300 / pax",
        activity: hasSeafoodAllergy
          ? "Return to Isabela for Tiyula Itum (braised beef), grilled chicken, and sunset views by the channel."
          : "Return to Isabela for freshly grilled harbor seafood and sunset views along the channel.",
        culturalTip: "Support family-run harbor eateries along the boulevard.",
        allergyNote: hasSeafoodAllergy
          ? "Seafood-free dinner selected for your allergy profile."
          : undefined,
      },
    ],
  };

  // Day 3: Lampinigan Island Hopping
  const day3: TripDay = {
    dayNumber: 3,
    theme: "Lampinigan Island Coral Reefs & Coastal Living",
    weatherSummary: getWeatherSummary(2),
    stops: [
      {
        stepNumber: 1,
        time: "07:30 AM",
        place: "Isabela Port → Lampinigan Island",
        placeId: "lampinigan-island",
        category: "beach",
        distanceKm: "~11 km west across channel",
        transportMode: "Chartered Outrigger Bangka (35–45 mins)",
        estimatedFarePhp: "₱800 – ₱1,500 boat charter (shared by group)",
        activity:
          "Sail west to uncrowded Lampinigan Island for snorkeling over clear coral reefs and quiet beach time.",
        culturalTip: "Bring reef-safe sunscreen and pack out all trash.",
      },
      {
        stepNumber: 2,
        time: "12:00 PM",
        place: "Malamawi Island Mangroves",
        placeId: "malamawi-island",
        category: "beach",
        distanceKm: "~9 km return stop",
        transportMode: "Outrigger Bangka",
        estimatedFarePhp: "Included in island-hopping charter",
        activity:
          "Pause near Malamawi's mangrove channels and stilt villages for a peaceful afternoon paddle.",
        culturalTip: "Keep boat wake slow near stilt homes.",
      },
      {
        stepNumber: 3,
        time: "04:00 PM",
        place: "Isabela City Plaza",
        placeId: "isabela-city",
        category: "food",
        distanceKm: "~1.5 km town ride",
        transportMode: "City Tricycle",
        estimatedFarePhp: "₱15 – ₱30 / pax",
        activity:
          "Unwind with evening street food, native coffee, and local delicacies around Isabela Plaza.",
        culturalTip: "Great time to chat with locals and pick up snacks.",
      },
    ],
  };

  // Build flexible days 1..N (up to 14 days!)
  const extraThemes = [
    {
      theme: "Slow Mangrove Morning & Stilt-Village Photography",
      place: "Malamawi Island",
      placeId: "malamawi-island",
      distanceKm: "~1.5 km channel",
      transportMode: "Public Bangka + Paddle Boat",
      estimatedFarePhp: "₱10 – ₱150 / pax",
      activity:
        "Spend an unhurried morning exploring mangrove ecosystems and coastal life at low-key island pace.",
    },
    {
      theme: "Yakan Textile Immersion & Lamitan Culinary Trail",
      place: "Boheyakan Weaving Village",
      placeId: "boheyakan",
      distanceKm: "~26 km van + ~8.5 km trike",
      transportMode: "Public Van + Tricycle",
      estimatedFarePhp: "₱150 – ₱400 / pax",
      activity:
        "Revisit Lamitan's artisans for hands-on weaving appreciation and sample regional specialties.",
    },
    {
      theme: "West Coast Sunset & Panigayan Fisherfolk Walk",
      place: "Panigayan Coast",
      placeId: "panigayan",
      distanceKm: "~4 km from Isabela center",
      transportMode: "City Tricycle",
      estimatedFarePhp: "₱30 – ₱50 / pax",
      activity:
        "Walk the quiet Panigayan shore, watch bangkas return, and enjoy golden-hour strait views.",
    },
  ];

  const days: TripDay[] = [];
  for (let d = 1; d <= daysCount; d++) {
    if (d === 1) {
      days.push(day1);
    } else if (d === 2) {
      days.push(day2);
    } else if (d === 3 && daysCount >= 3) {
      days.push(day3);
    } else {
      const template = extraThemes[(d - 4) % extraThemes.length];
      days.push({
        dayNumber: d,
        theme:
          d === daysCount && isFromZamboanga
            ? "Morning Market & Ferry Return to Zamboanga"
            : template.theme,
        weatherSummary: getWeatherSummary(d - 1),
        stops: [
          {
            stepNumber: 1,
            time: "08:00 AM",
            place: template.place,
            placeId: template.placeId,
            category: "culture",
            distanceKm: template.distanceKm,
            transportMode: template.transportMode,
            estimatedFarePhp: template.estimatedFarePhp,
            activity: template.activity,
            culturalTip: "Take your time and support neighborhood vendors.",
          },
          {
            stepNumber: 2,
            time: d === daysCount && isFromZamboanga ? "01:30 PM" : "03:30 PM",
            place:
              d === daysCount && isFromZamboanga
                ? "Isabela Port → Zamboanga City Port"
                : "Isabela City Harbor",
            placeId: "isabela-city",
            category: "stay",
            distanceKm:
              d === daysCount && isFromZamboanga
                ? "~28 km sea crossing"
                : "~2 km town ride",
            transportMode:
              d === daysCount && isFromZamboanga
                ? "Aleson / Montenegro Ferry or Fast Craft"
                : "Shared Tricycle",
            estimatedFarePhp:
              d === daysCount && isFromZamboanga
                ? "₱90 – ₱297 / pax"
                : "₱15 – ₱30 / pax",
            activity:
              d === daysCount && isFromZamboanga
                ? "Check in 45 minutes early at Isabela Port for your return ferry crossing to Zamboanga City."
                : "Return to Isabela harbor for sunset drinks and dinner.",
            culturalTip: "Keep valid ID and ferry tickets accessible.",
          },
        ],
      });
    }
  }

  // Ensure final day of a 2 or 3 day trip mentions return ferry if from Zamboanga
  if (daysCount >= 2 && daysCount <= 3 && isFromZamboanga) {
    const lastDay = days[days.length - 1];
    lastDay.stops.push({
      stepNumber: lastDay.stops.length + 1,
      time: "04:45 PM",
      place: "Isabela Port → Zamboanga City Port",
      placeId: "zamboanga-port",
      category: "stay",
      distanceKm: "~28 km sea crossing",
      transportMode: "Aleson / Montenegro Ferry or Fast Craft",
      estimatedFarePhp: "₱90 – ₱297 / pax",
      activity:
        "Board the late-afternoon ferry from Isabela City Port back to Zamboanga City Port.",
      culturalTip: "Arrive at Isabela Port 45 minutes before departure.",
    });
  }

  const customNote = req.prompt?.trim()
    ? ` Customized for: "${req.prompt.trim()}".`
    : "";

  const localGuideBooking: LocalGuideBooking | undefined = req.wantsGuide
    ? {
      requested: true,
      dailyRatePhp: "₱800 – ₱1,500 / day (per group, depending on itinerary)",
      recommendedHubs: [
        {
          name: "Isabela City Tourism & CDRRMO Desk",
          coverage: "Isabela Port meetup, Malamawi & Lampinigan coordination",
          contactNumber: "0997-778-8881",
          tel: "tel:+639977788881",
        },
        {
          name: "Lamitan City Tourism & CDRRMO Desk",
          coverage: "Lamitan Markets, Bulingan Falls & Boheyakan Yakan weavers",
          contactNumber: "0966-403-6127",
          tel: "tel:+639664036127",
        },
      ],
      includes: [
        "Port arrival meetup in Isabela City",
        "Bangka, tricycle & Lamitan van fare coordination",
        "Introductions to Yakan master weavers in Boheyakan",
        "Local dialect translation (Chavacano, Yakan, Tausug, Bisaya)",
      ],
      bookingMessage: `Hi! We are ${pax} pax visiting Basilan for ${daysCount} day(s) (${isFromZamboanga ? "arriving via Zamboanga Port" : "starting in Basilan"
        }).${combinedAllergies.length > 0
          ? ` Dietary/Allergy notes: ${combinedAllergies.join(", ")}.`
          : ""
        } We would like to book a local Basilan tour guide.`,
    }
    : undefined;

  return {
    mode: "taguima-engine",
    title: `${daysCount}-Day Basilan Travel Guide (${pax} Pax)`,
    summary: `Step-by-step ${daysCount}-day Basilan itinerary with km distances, local rides, and verified fares for ${pax} ${pax === 1 ? "traveler" : "travelers"
      }.${customNote}`,
    ferryNote:
      "Zamboanga ↔ Isabela ferries run daily (Aleson RoRo ~₱90–₱120, Montenegro ~₱145–₱210, Fast Craft ~₱198–₱297; 1–1.5 hrs).",
    allergySafetyNote,
    weatherForecast,
    estimatedBudgetPhp: {
      perPersonRange: `₱${perPersonLow.toLocaleString()} – ₱${perPersonHigh.toLocaleString()} / pax`,
      groupTotalRange: `₱${groupLow.toLocaleString()} – ₱${groupHigh.toLocaleString()} total (${pax} pax)`,
      pax,
      targetBudgetPhp: targetBudget,
      breakdown: [
        ...(ferryCost > 0
          ? [
            {
              label: `Zamboanga–Isabela Ferry (${pax} pax RT est.)`,
              amount: `₱${ferryCost.toLocaleString()}`,
            },
          ]
          : []),
        {
          label: "Bangka, Tricycle & Lamitan Van",
          amount: `₱${bangkaAndTrikeCost.toLocaleString()}`,
        },
        {
          label: `Local Meals & Pastil (${pax} pax)`,
          amount: `₱${foodCost.toLocaleString()}`,
        },
        {
          label: daysCount > 1 ? "Island Stay / Guesthouse" : "Beach Cottage",
          amount: `₱${stayCost.toLocaleString()}`,
        },
        ...(guideCost > 0
          ? [
            {
              label: `Local Travel Guide (${daysCount} days est.)`,
              amount: `₱${guideCost.toLocaleString()}`,
            },
          ]
          : []),
      ],
    },
    localGuideBooking,
    packingChecklist: [
      "Valid government ID (required at Zamboanga & Isabela ferry terminals)",
      "Small PHP cash bills (₱20, ₱50, ₱100) for tricycles, bangkas & cottages",
      ...(combinedAllergies.length > 0
        ? [`Allergy meds / card for: ${combinedAllergies.join(", ")}`]
        : []),
      "Reef-safe sunscreen, dry bag & modest cover-up for village visits",
    ],
    days,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TripPlanRequest;
    const weatherForecast = await fetchBasilanWeather();
    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey) {
      const modelsToTry = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
      for (const modelName of modelsToTry) {
        try {
          const systemInstruction = `You are TAGUIMA AI, an expert Basilan, Philippines travel planner.
Only use these verified placeId values: "zamboanga-port", "isabela-city", "malamawi-white-beach", "malamawi-island", "lampinigan-island", "panigayan", "lamitan-city", "bulingan-falls", "boheyakan".
Generate exactly ${body.days} days (1 to 14 days supported).
Use realistic Basilan transport & fares: Zamboanga-Isabela Ferry (~28 km, ₱90-₱297), Isabela-Malamawi public bangka (~1.5 km, ₱5-₱10/pax or ₱320-₱500 charter), Malamawi tricycle (~4.5 km, ₱200-₱350 RT), Isabela city tricycle (₱15-₱50), Isabela-Lamitan van (~26 km, ₱100-₱300), Lamitan-Boheyakan/Bulingan tricycle (~8.5 km, ₱50-₱200).
Respect pax (${body.pax}), total budget (₱${body.budgetPhp}), allergies (${JSON.stringify(body.allergies)} ${body.allergyNotes ?? ""}), and weather: ${JSON.stringify(weatherForecast.slice(0, Math.min(body.days, 5)))}.
Return valid JSON matching:
{
  "title": string,
  "summary": string,
  "ferryNote": string,
  "allergySafetyNote": string,
  "estimatedBudgetPhp": { "perPersonRange": string, "groupTotalRange": string, "pax": number, "targetBudgetPhp": number, "breakdown": [{ "label": string, "amount": string }] },
  "packingChecklist": string[],
  "days": [{ "dayNumber": number, "theme": string, "weatherSummary": string, "stops": [{ "stepNumber": number, "time": string, "place": string, "placeId": string, "category": "beach"|"culture"|"food"|"stay", "distanceKm": string, "transportMode": string, "estimatedFarePhp": string, "activity": string, "culturalTip": string, "allergyNote": string }] }]
}`;

          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${geminiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [
                  {
                    role: "user",
                    parts: [
                      {
                        text: `${systemInstruction}\n\nTraveler preferences: ${JSON.stringify(
                          body
                        )}`,
                      },
                    ],
                  },
                ],
                generationConfig: {
                  responseMimeType: "application/json",
                  temperature: 0.7,
                },
              }),
            }
          );

          if (geminiRes.ok) {
            const data = await geminiRes.json();
            const rawText =
              data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
            if (rawText) {
              const parsed = JSON.parse(rawText);
              const localTemplate = buildLocalIntelligentPlan(
                body,
                weatherForecast
              );
              return NextResponse.json({
                mode: "gemini-3.5-flash-lite",
                weatherForecast,
                localGuideBooking: localTemplate.localGuideBooking,
                ...parsed,
              } satisfies TripPlanResponse);
            }
          }
        } catch {
          // Try next model or fall back to local engine
        }
      }
    }

    const fallbackPlan = buildLocalIntelligentPlan(body, weatherForecast);
    return NextResponse.json(fallbackPlan);
  } catch {
    return NextResponse.json(
      { error: "Unable to generate trip plan." },
      { status: 400 }
    );
  }
}
