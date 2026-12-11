import { SiteHeader } from "@/components/landing/site-header";
import { HeroSection } from "@/components/landing/hero-section";
import { HomeSections } from "@/components/landing/home-sections";
import { SiteFooter } from "@/components/landing/site-footer";
import { ScrollToTop } from "@/components/landing/scroll-to-top";
import { LandingProvider } from "@/components/landing/landing-context";
import { TaguimaMotionProvider } from "@/components/landing/motion-primitives";
import { SplashLoader } from "@/components/landing/splash-loader";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: "TAGUIMA — Discover Basilan",
  description:
    "Curated travel and cultural heritage guide to Basilan, Philippines featuring interactive OpenStreetMap routes, Malamawi White Beach, Yakan Tennun weaving, and local culinary traditions.",
  url: "https://taguima-app.vercel.app/",
  touristType: [
    "Cultural Travelers",
    "Island & Beach Explorers",
    "Culinary Travelers",
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 6.6,
    longitude: 122.02,
  },
  includesAttraction: [
    {
      "@type": "TouristAttraction",
      name: "Malamawi White Beach",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.745932,
        longitude: 121.9652181,
      },
    },
    {
      "@type": "TouristAttraction",
      name: "Boheyakan Yakan Weaving Village",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.5854379,
        longitude: 122.1036386,
      },
    },
    {
      "@type": "TouristAttraction",
      name: "Isabela City & Port",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.7053597,
        longitude: 121.9710604,
      },
    },
    {
      "@type": "TouristAttraction",
      name: "Lamitan City",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.6575615,
        longitude: 122.1449694,
      },
    },
  ],
};

export default function Home() {
  return (
    <TaguimaMotionProvider>
      <LandingProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <main className="relative min-h-screen overflow-x-clip bg-white">
          <SplashLoader />
          <SiteHeader />
          <HeroSection />
          <HomeSections />
          <SiteFooter />
          <ScrollToTop />
        </main>
      </LandingProvider>
    </TaguimaMotionProvider>
  );
}
