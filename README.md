 <div align="center">

<a href="https://taguima.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=Archivo&weight=900&size=34&duration=2800&pause=1000&color=0A56D4&center=true&vCenter=true&width=760&height=70&lines=TAGUIMA+%E2%80%94+Discover+Basilan;Experience+the+Beauty+of+Basilan;Discover+Places.+Experience+Stories." alt="TAGUIMA Animated Header" />
</a>

### Discover Basilan. Experience its stories.

**An interactive tourism, travel planning, and cultural heritage platform for Basilan, Philippines.**

[Visit TAGUIMA](https://taguima.vercel.app) · [Explore Destinations](https://taguima.vercel.app/#destinations) · [Plan Your Trip](https://taguima.vercel.app/plan)

![Next.js](https://img.shields.io/badge/Next.js-16-0B2B5B?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-0A56D4?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre-Interactive_Maps-0F766E?style=for-the-badge&logo=openstreetmap&logoColor=white)

</div>

---

## About TAGUIMA

**TAGUIMA** is a digital tourism and cultural discovery platform dedicated to showcasing the destinations, natural attractions, local experiences, people, and cultural heritage of Basilan, Philippines.

The platform helps visitors discover places, organize personalized travel itineraries, explore geographical locations, and learn about local traditions through interactive digital experiences.

From the beautiful coastlines of Malamawi Island to the traditional artistry of Yakan Tennun weaving, TAGUIMA brings travel discovery and cultural storytelling together in one platform.

### Our Mission

To connect people with the beauty, culture, and stories of Basilan through accessible technology, meaningful travel experiences, and digital cultural preservation.

### Our Goal

To make Basilan easier to discover and explore while promoting its tourism opportunities, cultural heritage, and local communities.

---

## Features and Functionalities

### 1. Interactive Basilan Map

Explore Basilan through an interactive geographical map powered by MapLibre GL.

- Interactive destination markers.
- Numbered travel route markers.
- Destination information and map previews.
- Day-based itinerary map switching.
- Animated route and boat-crossing visualizations.
- Multiple map styles, including terrain, minimal, and dark.
- Automatic map camera positioning based on selected destinations.

### 2. AI-Powered Basilan Trip Studio

A guided trip-planning experience that helps visitors create personalized itineraries.

**Three-step planning process:**

1. **Where and Who**
   - Starting location.
   - Number of travelers.
   - Trip duration.

2. **Budget and Dietary Preferences**
   - Estimated travel budget in Philippine pesos.
   - Food allergies and dietary preferences.
   - Meal-related considerations.

3. **Travel Style and Preferences**
   - Preferred destinations and activities.
   - Travel pace.
   - Optional travel guide inquiry.
   - Additional travel preferences.

**Generated itinerary includes:**

- Day-by-day activities.
- Destination recommendations.
- Estimated distances.
- Suggested transportation modes.
- Available fare and accommodation references.
- Travel reminders.
- Smart packing checklist.

Additional capabilities:
- Shareable itinerary links.
- QR code generation.
- Printable travel plans.
- Built-in planner fallback when AI generation is unavailable.

Gemini integration is optional and requires a configured API key.

### 3. Weather Information and Travel Advisories

Weather information powered by Open-Meteo.

- Weather forecasts.
- Temperature information.
- Rain probability.
- Wind information.
- Weather and sea-crossing advisory interface.

Weather information is intended for travel awareness and should not replace official maritime or weather safety advisories.

### 4. Destinations and Accommodations

Discover tourist attractions and local establishments across Basilan.

- Destination photographs and descriptions.
- Location information.
- Accommodation listings.
- Resort and hotel information.
- Local establishment details.
- Travel and visitor information.

### 5. Culture and Heritage

Discover the cultural identity and traditions of Basilan.

**Yakan Tennun Motif Explorer**
- Explore traditional Tennun patterns.
- Discover featured textile designs.
- Learn about cultural craftsmanship and symbolism through reviewed content.

**Kisah Digital Storytelling**
- Cultural stories and articles.
- Editorial story reader.
- Photographs and multimedia.
- Stories connected to geographical locations.

**Taste of Basilan**
- Traditional local dishes.
- Food and culinary discoveries.
- Local food-related stories.

### 6. Emergency Information Center

A mobile-friendly emergency information page.

- One-tap telephone links.
- National emergency contact information.
- Local emergency service directory.
- Relevant police and disaster-response contacts.

Emergency contact information should be verified with the appropriate authorities and reviewed regularly.

---

## System Architecture

The application follows a modular Next.js App Router architecture.

```mermaid
flowchart TD
    User["Visitor - Desktop / Mobile"]

    User --> Home["Landing Page"]
    User --> Planner["AI Trip Studio"]
    User --> Emergency["Emergency Center"]

    Home --> Map["MapLibre Interactive Map"]
    Home --> Culture["Culture and Kisah"]
    Home --> Places["Destinations and Accommodations"]

    Planner --> API["Trip Planning API"]
    API --> Weather["Open-Meteo API"]
    API --> Gemini["Gemini AI Integration"]
    API --> Fallback["TAGUIMA Smart Planner Fallback"]

    Gemini --> Output["Generated Itinerary"]
    Fallback --> Output
    Weather --> Output

    Output --> Map
    Output --> Share["Shareable Link and QR Code"]
```

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework and routing |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and responsive layouts |
| Lucide React | Interface icons |
| Motion | Animations and transitions |
| MapLibre GL | Interactive maps |
| Open-Meteo | Weather information |
| Google Gemini API | AI-powered itinerary generation |
| QR Code Library | Shareable itinerary QR codes |
| Sonner | Toast notifications |

---

## Brand Identity

TAGUIMA uses a visual identity inspired by the ocean, warmth, and cultural heritage of Basilan.

| Brand color | Hex | Purpose |
|---|---|---|
| Ocean Blue | `#0A56D4` | Primary brand color |
| Warm Orange | `#FF8A00` | Primary actions and highlights |
| Deep Navy | `#0B2B5B` | Headings and strong contrast |
| Heritage Teal | `#0F766E` | Supporting accents |
| Soft Blue | `#F4F8FF` | Backgrounds and surfaces |
| White | `#FFFFFF` | Primary interface background |

The design combines clean, modern interfaces with subtle cultural elements inspired by traditional Yakan Tennun weaving.

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Google Gemini API key (optional)

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd taguima
```

Replace `YOUR_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Gemini integration is optional. The built-in planner fallback can be used when AI generation is unavailable.

Never commit `.env.local` or expose private API keys in client-side code.

### 4. Start the Development Server

```bash
npm run dev
```

Open:

[http://localhost:3000](http://localhost:3000)

### 5. Run Lint and Production Build

```bash
npm run lint
npm run build
```

---

## Project Structure

```text
taguima/
├── app/
│   ├── api/
│   │   └── plan-trip/
│   │       └── route.ts
│   ├── emergency/
│   │   └── page.tsx
│   ├── plan/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── components/
│   ├── landing/
│   │   ├── ai-trip-planner.tsx
│   │   ├── basilan-map.tsx
│   │   ├── hero-section.tsx
│   │   ├── hero-traveler.tsx
│   │   ├── home-sections.tsx
│   │   ├── landing-context.tsx
│   │   ├── motion-primitives.tsx
│   │   ├── site-header.tsx
│   │   └── splash-loader.tsx
│   │
│   └── ui/
│
├── lib/
│   └── basilan-data.ts
│
├── public/
│   ├── hero/
│   ├── photos/
│   └── logos.png
│
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

*The structure above is based on the described application. Update it whenever the actual project structure changes.*

---

## Travel Information and Data Accuracy

TAGUIMA presents geographical information, transportation references, accommodation information, and emergency contacts to assist visitors.

Travel fares, schedules, accommodation rates, routes, and contact details may change. Information should be checked against official sources, local operators, and relevant authorities before being presented as verified or relied upon by travelers.

Cultural stories and representations should also be reviewed with knowledgeable local community members.

---

## Deployment

TAGUIMA is deployed through Vercel.

**Live Website:**

[https://taguima.vercel.app](https://taguima.vercel.app)

---

<div align="center">

### TAGUIMA

**Discover Basilan. Experience its stories.**

Place · People · Heritage

Made with care for Basilan, Philippines.

</div>