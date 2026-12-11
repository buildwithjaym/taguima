import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://taguima-app.vercel.app";

export const viewport: Viewport = {
  themeColor: "#0A56D4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TAGUIMA | Discover Basilan — Travel, Culture & Island Heritage",
    template: "%s | TAGUIMA Basilan",
  },
  description:
    "Explore Basilan, Philippines with TAGUIMA. Interactive island maps, Malamawi White Beach, Yakan Tennun weaving in Lamitan, Isabela City harbors, and authentic local flavors.",
  keywords: [
    "TAGUIMA",
    "Basilan travel guide",
    "Discover Basilan",
    "Malamawi White Beach",
    "Yakan Tennun weaving",
    "Lamitan City Basilan",
    "Isabela City Basilan",
    "Panigayan Beach",
    "Basilan interactive map",
    "Mindanao cultural tourism",
    "Kisah Basilan",
  ],
  authors: [{ name: "TAGUIMA" }],
  creator: "TAGUIMA",
  publisher: "TAGUIMA",
  applicationName: "TAGUIMA",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteUrl,
    siteName: "TAGUIMA",
    title: "TAGUIMA | Come for the Coast. Stay for the Culture.",
    description:
      "Your curated gateway to Basilan, Philippines — real interactive OpenStreetMap routes, white-sand coves, Yakan weaving houses, and coastal flavors.",
    images: [
      {
        url: "/photos/malamawi-island.jpg",
        width: 1200,
        height: 630,
        alt: "Malamawi Island white sand coastline in Basilan, Philippines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TAGUIMA | Discover Basilan, Philippines",
    description:
      "Interactive island maps, Malamawi's white sands, Yakan Tennun weaving, and local kitchens in Basilan.",
    images: ["/photos/malamawi-island.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
