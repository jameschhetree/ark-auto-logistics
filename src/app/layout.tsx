import type { Metadata } from "next";
import { Geist, Oswald } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const oswald = Oswald({ variable: "--font-ark-display", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arkautologistics.com"),
  title: "Ark Auto Logistics | Reliable Vehicle Transportation",
  description:
    "Licensed & insured auto transport across the United States. Open & enclosed carrier options for dealers, auctions, businesses, and individuals. Get a free quote today.",
  keywords:
    "auto transport, car shipping, vehicle transportation, dealer transport, auction transport, enclosed transport",
  appleWebApp: { title: "Ark Auto" },
  openGraph: {
    title: "Ark Auto Logistics | Reliable Vehicle Transportation",
    description:
      "Licensed & insured auto transport across the United States. Get a free quote today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${oswald.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
