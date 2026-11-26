import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Rail Gallery",
  description: "An interactive clothing rail product gallery built with React and Tailwind CSS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
