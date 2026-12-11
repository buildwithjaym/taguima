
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

const siteUrl = "https://taguima.vercel.app";

const siteTitle = "TAGUIMA | Discover Basilan";

const siteDescription =
  "The Island Has More to Show You. Discover Basilan, Philippines through interactive maps, travel planning, beautiful destinations, local experiences, and cultural heritage.";

const socialImage = "/photos/malamawi-island.jpg";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A56D4",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | TAGUIMA",
  },

  description: siteDescription,

  applicationName: "TAGUIMA",

  authors: [
    {
      name: "Jaymar Maruji",
    },
  ],

  creator: "Jaymar Maruji",

  publisher: "TAGUIMA",

  keywords: [
    "TAGUIMA",
    "Discover Basilan",
    "Basilan Philippines",
    "Basilan travel guide",
    "Basilan tourism",
    "Basilan destinations",
    "Basilan interactive map",
    "Basilan trip planner",
    "Malamawi White Beach",
    "Panigayan Beach",
    "Yakan Tennun weaving",
    "Yakan cultural heritage",
    "Boheyakan Yakan Weaving Village",
    "Lamitan City",
    "Isabela City Basilan",
    "Basilan local experiences",
    "Basilan food and culture",
    "Mindanao tourism",
  ],

  category: "travel",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteUrl,
    siteName: "TAGUIMA",
    title: "TAGUIMA | The Island Has More to Show You.",
    description: siteDescription,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Discover the beautiful island landscapes of Basilan, Philippines through TAGUIMA.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "TAGUIMA | Discover Basilan",
    description:
      "The Island Has More to Show You. Explore Basilan's destinations, people, experiences, and cultural heritage.",
    images: [socialImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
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
      <body
        className={`${displayFont.variable} ${bodyFont.variable} min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
