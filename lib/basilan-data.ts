export type MapCategory = "all" | "beach" | "food" | "stay" | "culture";

export type BasilanPlace = {
  id: string;
  name: string;
  area: string;
  category: Exclude<MapCategory, "all">;
  longitude: number;
  latitude: number;
  badge: string;
  image: string;
  travelTime: string;
  bestTime: string;
  description: string;
  culturalNote: string;
};

/**
 * Coordinates come from OpenStreetMap (Nominatim) so every pin points at a
 * real, verifiable place in Basilan instead of a decorative location.
 */
export const BASILAN_PLACES: BasilanPlace[] = [
  {
    id: "zamboanga-port",
    name: "Zamboanga City Port",
    area: "Zamboanga Peninsula (Origin)",
    category: "stay",
    longitude: 122.074,
    latitude: 6.9027,
    badge: "1 · Ferry Origin",
    image: "/photos/port.jpg",
    travelTime: "Starting point · 1–1.5 hr ferry to Isabela",
    bestTime: "6:30 AM – 8:00 AM morning fast craft / RoRo",
    description:
      "The main sea gateway to Basilan. Daily Aleson, Montenegro, and fast craft ferries cross the Basilan Strait to Isabela City Port.",
    culturalNote:
      "Arrive 45 minutes early with a valid government ID; RoRo fares start around ₱90–₱210.",
  },
  {
    id: "isabela-city",
    name: "Isabela City & Port",
    area: "City Center · Basilan",
    category: "stay",
    longitude: 121.9710604,
    latitude: 6.7053597,
    badge: "2 · Basilan Arrival",
    image: "/photos/isabela-city-plaza.jpg",
    travelTime: "~28 km sea crossing from Zamboanga Port",
    bestTime: "Year-round arrival hub; lively morning markets",
    description:
      "Your arrival port in Basilan—home to welcoming city guesthouses, bustling harbor markets, pastil stalls, and bangkas to Malamawi.",
    culturalNote:
      "Start your morning with local coffee and warm pastil near the plaza before catching a boat to Malamawi.",
  },
  {
    id: "malamawi-white-beach",
    name: "Malamawi White Beach",
    area: "Isabela City",
    category: "beach",
    longitude: 121.9652181,
    latitude: 6.745932,
    badge: "Beach",
    image: "/photos/malamawi-island.jpg",
    travelTime: "15 min bangka from Isabela Port",
    bestTime: "Early morning & golden hour (6 AM – 9 AM, 4 PM – 6 PM)",
    description:
      "Powder-soft white sand and calm turquoise shallows looking out toward the Zamboanga peninsula—Basilan's signature coastal escape.",
    culturalNote:
      "Local boatmen from Barangay Carbon and Isabela Port run daily crossings; support community cottages along the shore.",
  },
  {
    id: "malamawi-island",
    name: "Malamawi Island",
    area: "Isabela City",
    category: "beach",
    longitude: 121.9612988,
    latitude: 6.7321295,
    badge: "Island",
    image: "/photos/malamawi-mangroves.jpg",
    travelTime: "10–15 min boat ride across Isabela Channel",
    bestTime: "Mid-morning for mangrove & stilt-village paddles",
    description:
      "Beyond the main white beach lie quiet mangrove channels, Sama-Bajau stilt communities, and a slower rhythm of island life.",
    culturalNote:
      "Respect local fisherfolk workspaces and ask before photographing families along the stilt walkways.",
  },
  {
    id: "lampinigan-island",
    name: "Lampinigan Island",
    area: "West Coast · Isabela",
    category: "beach",
    longitude: 121.8786,
    latitude: 6.6884,
    badge: "Island Gem",
    image: "/photos/basilan-strait.jpg",
    travelTime: "35–45 min boat ride from Isabela Port",
    bestTime: "Calm morning & midday tides",
    description:
      "An uncrowded coral-fringed island west of Isabela City known for clear snorkeling reefs, quiet beaches, and warm island hospitality.",
    culturalNote:
      "Coordinate with Isabela City boatmen for a combined Malamawi + Lampinigan island-hopping loop.",
  },
  {
    id: "panigayan",
    name: "Panigayan Coast",
    area: "West Coast · Isabela",
    category: "beach",
    longitude: 121.9450446,
    latitude: 6.7112789,
    badge: "Coast",
    image: "/photos/panigayan-beach.jpg",
    travelTime: "20 min by boat or coastal road from Isabela",
    bestTime: "Late afternoon for Basilan Strait sunsets",
    description:
      "A peaceful western shoreline dotted with fishing bangkas, coconut palms, and uninterrupted views across the Basilan Strait.",
    culturalNote:
      "Known for afternoon fish landings where visitors can buy fresh catch straight from returning boats.",
  },
  {
    id: "lamitan-city",
    name: "Lamitan City",
    area: "East Basilan",
    category: "food",
    longitude: 122.1449694,
    latitude: 6.6575615,
    badge: "Food & Heritage",
    image: "/photos/lamitan-poblacion.jpg",
    travelTime: "45–55 min scenic drive from Isabela City",
    bestTime: "Morning market hours & Lami-Lamihan season (June)",
    description:
      "Basilan's vibrant eastern city—famous for roadside delicacies, bustling public markets, and the gateway to Yakan weaving communities.",
    culturalNote:
      "Home to the annual Lami-Lamihan Festival celebrating Yakan music, kulintang ensembles, and traditional attire.",
  },
  {
    id: "bulingan-falls",
    name: "Bulingan Falls",
    area: "Lamitan City Highlands",
    category: "beach",
    longitude: 122.1041,
    latitude: 6.58905,
    badge: "Waterfall",
    image: "/photos/basilan-highlands.jpg",
    travelTime: "20 min from Lamitan Poblacion",
    bestTime: "8:00 AM – 2:00 PM for cool emerald pools",
    description:
      "Basilan's signature multi-tiered basalt waterfall—cool freshwater cascades framed by lush forest rock formations near Lamitan.",
    culturalNote:
      "Pair Bulingan Falls with a visit to nearby Boheyakan weaving houses on the same Lamitan loop.",
  },
  {
    id: "boheyakan",
    name: "Boheyakan Weaving Village",
    area: "Lamitan",
    category: "culture",
    longitude: 122.1036386,
    latitude: 6.5854379,
    badge: "Culture",
    image: "/photos/yakan-weaving.jpg",
    travelTime: "15–20 min inland from Lamitan Poblacion",
    bestTime: "9 AM – 3 PM when master weavers are at the loom",
    description:
      "A living Yakan community where master artisans weave intricate Tennun textiles on traditional backstrap looms, thread by thread.",
    culturalNote:
      "Every geometric motif carries meaning—from diamond fish scales to floral diamond patterns passed down across generations.",
  },
];

export const ZAMBOANGA_TO_ISABELA_ROUTE: [number, number][] = [
  [122.074, 6.9027], // Port of Zamboanga City
  [122.025, 6.805], // Basilan Strait midpoint
  [121.9710604, 6.7053597], // Isabela City Port
];

/**
 * Curated island heritage loop connecting the verified Basilan waypoints.
 */
export const ISLAND_HERITAGE_ROUTE: [number, number][] = [
  [121.9710604, 6.7053597], // Isabela City & Port
  [121.9612988, 6.7321295], // Malamawi Island
  [121.9652181, 6.745932], // Malamawi White Beach
  [121.8786, 6.6884], // Lampinigan Island
  [121.9450446, 6.7112789], // Panigayan Coast
  [121.9710604, 6.7053597], // Back to Isabela City
  [122.1449694, 6.6575615], // Lamitan City
  [122.1041, 6.58905], // Bulingan Falls
  [122.1036386, 6.5854379], // Boheyakan Weaving Village
];

export type DestinationCard = {
  id: string;
  placeId: string;
  name: string;
  location: string;
  image: string;
  category: string;
  summary: string;
  highlights: string[];
  travelTip: string;
};

export const DESTINATIONS: DestinationCard[] = [
  {
    id: "dest-malamawi",
    placeId: "malamawi-white-beach",
    name: "Malamawi White Beach",
    location: "Isabela City",
    image: "/photos/malamawi-island.jpg",
    category: "Island Escape",
    summary:
      "Powdery white coral sand, gentle turquoise shallows, and a 15-minute bangka crossing from Isabela harbor.",
    highlights: [
      "Calm swimming waters ideal for families",
      "Open-air bamboo cottages run by locals",
      "Clear views across the Basilan Strait",
    ],
    travelTip:
      "Arrive before 8:30 AM for glassy water and quiet stretches of sand before day-trippers arrive.",
  },
  {
    id: "dest-panigayan",
    placeId: "panigayan",
    name: "Panigayan Coastline",
    location: "West Coast, Basilan",
    image: "/photos/panigayan-beach.jpg",
    category: "Coastal Beauty",
    summary:
      "A serene western shore where colorful outrigger bangkas rest under coconut palms and golden-hour light.",
    highlights: [
      "Authentic coastal fishing village atmosphere",
      "Unspoiled sunset vantage point",
      "Easy boat hop from Isabela Channel",
    ],
    travelTip:
      "Pair Panigayan with a late-afternoon boat loop along the Isabela Channel.",
  },
  {
    id: "dest-lighthouse",
    placeId: "isabela-city",
    name: "Marang-Marang Lighthouse",
    location: "Isabela Channel",
    image: "/photos/marang-marang-lighthouse.jpg",
    category: "Coastal Landmark",
    summary:
      "Standing guard over the channel waters, this coastal beacon marks the maritime heartbeat of Isabela City.",
    highlights: [
      "Iconic maritime view along the strait",
      "Close to mangrove boardwalks & stilt villages",
      "Photogenic golden-hour silhouette",
    ],
    travelTip:
      "Ask a local boatman at Isabela Port to include a slow pass by the lighthouse on your Malamawi return.",
  },
];

export type TennunMotif = {
  id: string;
  name: string;
  origin: string;
  meaning: string;
  detail: string;
  palette: string[];
  image: string;
};

export const TENNUN_MOTIFS: TennunMotif[] = [
  {
    id: "bunga-sama",
    name: "Bunga Sama",
    origin: "Royal & Ceremonial Weave",
    meaning: "Unity, status, and nature's symmetry",
    detail:
      "Inspired by the scales of the python and diamond blossoms, Bunga Sama is one of the most intricate Yakan weaves—often taking weeks on a backstrap loom.",
    palette: ["#0A56D4", "#FF8A00", "#0B2B5B", "#0F766E"],
    image: "/photos/yakan-textile.jpg",
  },
  {
    id: "sinaluan",
    name: "Sinaluan",
    origin: "Everyday & Festive Attire",
    meaning: "Flowing water and resilience",
    detail:
      "Recognizable by its crisp striped geometry, Sinaluan mirrors the bamboo groves and coastal currents of Basilan, tailored into traditional trousers and wraps.",
    palette: ["#0B2B5B", "#FF8A00", "#EAF2FF", "#0A56D4"],
    image: "/photos/yakan-weaving.jpg",
  },
  {
    id: "seputangan",
    name: "Seputangan",
    origin: "Heirloom Headpiece & Sash",
    meaning: "Identity, grace, and protection",
    detail:
      "A square handwoven cloth folded as a headpiece or worn as a sash during weddings and Lami-Lamihan gatherings—prized for its dense, jewel-toned borders.",
    palette: ["#FF8A00", "#0F766E", "#0B2B5B", "#FFF1DF"],
    image: "/photos/lamitan-poblacion.jpg",
  },
];

export type CulinaryItem = {
  id: string;
  name: string;
  subtitle: string;
  origin: string;
  description: string;
  pairing: string;
  image: string;
};

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: "pastil",
    name: "Basilan Pastil",
    subtitle: "Steamed rice & spiced shredded fish or chicken in banana leaf",
    origin: "Isabela & Lamitan morning stalls",
    description:
      "Warm, fragrant, and wrapped to travel—Basilan's beloved everyday staple pairs savory flaked tuna or chicken with turmeric-kissed rice.",
    pairing: "Best enjoyed at dawn with hot native coffee before boarding a bangka.",
    image: "/photos/basilan-pastil.jpg",
  },
  {
    id: "harbor-seafood",
    name: "Isabela Harbor Catch",
    subtitle: "Charcoal-grilled reef fish, squid & sea urchin straight from the strait",
    origin: "Isabela City Port & Malamawi",
    description:
      "Because boats land minutes from the kitchen, Basilan seafood needs little more than calamansi, sea salt, and glowing coconut-husk embers.",
    pairing: "Serve with freshly grated cassava (putli mandi) or chilled coconut water.",
    image: "/photos/malamawi-fisherman.jpg",
  },
  {
    id: "lamitan-market",
    name: "Lamitan Market Sweets",
    subtitle: "Lokot-lokot, ja, and traditional Yakan delicacies",
    origin: "Lamitan City Poblacion",
    description:
      "Crisp golden threads of fried rice-flour lace (lokot-lokot) and honeyed pastries crafted for family gatherings and community feasts.",
    pairing: "Pick up a woven basket of local treats after visiting Boheyakan's looms.",
    image: "/photos/basilan-stilt-village.jpg",
  },
];

export type KisahStory = {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  placeId: string;
  paragraphs: string[];
  takeaway: string;
};

export const KISAH_STORIES: KisahStory[] = [
  {
    id: "tennun-weaving",
    title: "The Art of Tennun Weaving",
    category: "Cultural Heritage",
    readTime: "3 min read",
    excerpt:
      "How Yakan master weavers in Lamitan turn silk and cotton threads into living geometry.",
    image: "/photos/yakan-textile.jpg",
    placeId: "boheyakan",
    paragraphs: [
      "Inside the open-air weaving houses of Boheyakan and Lamitan, the rhythmic clack of wooden battens sets the pace of the morning. Using a traditional backstrap loom, Yakan artisans tension hundreds of fine threads with their own posture—literally anchoring the craft to their bodies.",
      "Unlike printed fabric, Tennun patterns are counted and inlaid thread by thread. Diamonds, zigzags, and serrated borders echo Basilan's coastal waves, mountain ridges, and ancestral stories passed from mother to daughter.",
      "When you visit with TAGUIMA, you don't just buy a souvenir—you sit beside the weaver, learn the name of the motif, and support a livelihood that keeps centuries of Mindanao heritage alive.",
    ],
    takeaway:
      "Ask weavers about the meaning behind Bunga Sama or Sinaluan motifs—each piece is signed by its maker's patience.",
  },
  {
    id: "life-along-coast",
    title: "Life Along the Coast",
    category: "Local Stories",
    readTime: "3 min read",
    excerpt:
      "Morning tides, stilt villages, and the quiet maritime bond between Isabela and Malamawi.",
    image: "/photos/stilt-house.jpg",
    placeId: "malamawi-island",
    paragraphs: [
      "Along the sheltered waters of Isabela Channel and Malamawi Island, homes rise gracefully on timber stilts above the tide. Before sunrise, small wooden bangkas glide silently past mangrove roots as fisherfolk check their nets.",
      "The sea here is both highway and pantry. Children learn to balance on outriggers before they ride bicycles, and neighbors trade fresh catch across verandas.",
      "Exploring these coastlines slowly—by local boat and on foot—reveals a Basilan defined by warmth, hospitality, and deep respect for the water.",
    ],
    takeaway:
      "Take the early-morning channel crossing from Isabela Port to witness the coast waking up in golden light.",
  },
  {
    id: "basilan-landscapes",
    title: "Discovering Basilan's Landscapes",
    category: "Nature & Highlands",
    readTime: "4 min read",
    excerpt:
      "From volcanic green ridges and forest parks to coral coves—an island of surprising contrasts.",
    image: "/photos/basilan-highlands.jpg",
    placeId: "lamitan-city",
    paragraphs: [
      "Many travelers arrive in Basilan for Malamawi's white sand, only to be stunned by what lies twenty minutes inland: mist-kissed highlands, lush rubber and coconut groves, and cool forest trails.",
      "The road between Isabela City and Lamitan City threads through rolling green terrain where roadside fruit stalls sell sweet lanzones, durian, and rambutan in season.",
      "In a single day, you can swim in clear strait waters at dawn, share lunch in a highland breeze, and end the afternoon watching weavers in Lamitan.",
    ],
    takeaway:
      "Combine a morning beach swim with an afternoon overland loop to Lamitan to experience both sea and highlands.",
  },
];

export type BasilanStay = {
  id: string;
  name: string;
  area: string;
  type: string;
  priceRangePhp: string;
  highlights: string[];
  bookingTip: string;
  image: string;
  placeId: string;
};

export const BASILAN_STAYS: BasilanStay[] = [
  {
    id: "pahali-malamawi",
    name: "Pahali Malamawi White Beach Resort",
    area: "Malamawi Island, Isabela",
    type: "Beachfront Eco-Resort",
    priceRangePhp: "₱4,999 – ₱6,999 / night (Day tour ₱600)",
    highlights: [
      "Air-conditioned beachfront villas with breakfast",
      "Direct access to Malamawi white-sand shore",
      "Wi-Fi available; advance booking required",
    ],
    bookingTip:
      "Reserve ahead via their official social page; daily guest slots are capped to protect the beach.",
    image: "/photos/malamawi-island.jpg",
    placeId: "malamawi-white-beach",
  },
  {
    id: "basilan-business-hotel",
    name: "Basilan Business Hotel",
    area: "Isabela City Center",
    type: "City Hotel",
    priceRangePhp: "From ₱1,800 / night",
    highlights: [
      "Near Isabela City Port & town plaza",
      "Air-conditioned rooms, Wi-Fi & breakfast",
      "On-site Kahapan Cafe & Restaurant",
    ],
    bookingTip:
      "Great mainland base if you want easy access to tricycles, Lamitan vans, and morning ferries.",
    image: "/photos/isabela-city-plaza.jpg",
    placeId: "isabela-city",
  },
  {
    id: "isabela-local-inns",
    name: "Isabela City Inns & Transient Lodges",
    area: "Isabela City Proper",
    type: "Budget Lodging",
    priceRangePhp: "₱800 – ₱1,500 / night",
    highlights: [
      "Walking distance to harbor & markets",
      "Practical for backpackers & small groups",
      "Quick tricycle access to Malamawi wharf",
    ],
    bookingTip:
      "Ideal for travelers saving budget for island-hopping bangkas and local food.",
    image: "/photos/port.jpg",
    placeId: "isabela-city",
  },
  {
    id: "lamitan-city-hostel",
    name: "Lamitan City Hostel",
    area: "Near Oval Site, Lamitan City",
    type: "Community Hostel",
    priceRangePhp: "₱1,000 – ₱1,500 / night",
    highlights: [
      "Close to Lamitan markets & cultural hubs",
      "Convenient overnight base for Boheyakan & Bulingan Falls",
      "Budget-friendly community lodging",
    ],
    bookingTip:
      "Coordinate ahead with Lamitan City Tourism / CDRRMO before arriving.",
    image: "/photos/lamitan-poblacion.jpg",
    placeId: "lamitan-city",
  },
];
