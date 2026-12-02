import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
  openGraph: {
    title: "Kisan Mitra AI | Smarter & More Profitable Farming",
    description:
      "AI-powered farming intelligence for Indian farmers: crop guidance, weather, planning and expert support.",
    type: "website",
    locale: "en_IN",
    siteName: "Kisan Mitra AI",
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
