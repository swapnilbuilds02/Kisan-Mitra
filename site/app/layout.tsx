import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kisanmitraa.online").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kisan Mitra AI | Smarter & More Profitable Farming",
  description:
    "Kisan Mitra AI is an intelligent agricultural platform giving farmers personalized crop guidance, weather updates, operation planning and expert support.",
  applicationName: "Kisan Mitra AI",
  keywords: [
    "Kisan Mitra AI",
    "agriculture",
    "farming",
    "crop advisory",
    "weather",
    "Indian farmers",
    "Maharashtra",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/favicon-180x180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Kisan Mitra AI | Smarter & More Profitable Farming",
    description:
      "AI-powered farming intelligence for Indian farmers: crop guidance, weather, planning and expert support.",
    type: "website",
    locale: "en_IN",
    siteName: "Kisan Mitra AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kisan Mitra AI — Smarter & More Profitable Farming",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kisan Mitra AI | Smarter & More Profitable Farming",
    description:
      "AI-powered farming intelligence for Indian farmers: crop guidance, weather, planning and expert support.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#174C38",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
