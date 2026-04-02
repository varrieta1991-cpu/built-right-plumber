/**
 * Root Layout — Built Right Plumber of Jupiter
 *
 * Title tag suggestion:
 *   "Built Right Plumber of Jupiter | Fast, Honest Local Plumber in Jupiter, FL"
 *
 * Meta description suggestion:
 *   "Jupiter's trusted local plumber. Fast response, honest pricing, and clean work
 *    every time. Emergency plumbing, leak repair, drain cleaning, water heater service.
 *    Serving Jupiter, Palm Beach Gardens, and West Palm Beach, FL. Call today."
 */

import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import "./globals.css";

/* ─── Display font: Oswald ─────────────────────────────────────────────────
   Oswald is a bold condensed sans-serif — strong, no-nonsense, industrial.
   Used in sports brands, trade companies, and blue-collar businesses.
   Reads as confident and reliable without feeling like a tech startup.
   ──────────────────────────────────────────────────────────────────────── */
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/* ─── Body font: Source Sans 3 ─────────────────────────────────────────────
   Adobe's workhorse sans-serif — clean, highly legible, professional.
   Feels grounded and readable, not trendy. Perfect for service businesses.
   ──────────────────────────────────────────────────────────────────────── */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Built Right Plumber of Jupiter | Local Plumber in Jupiter, FL",
  description:
    "Fast, honest, and professional plumbing in Jupiter, FL. Emergency plumbing, leak repair, drain cleaning, water heater service & more. Serving Jupiter, Palm Beach Gardens, and West Palm Beach. Call (561) 489-8874 for same-day service.",
  keywords:
    "plumber Jupiter FL, emergency plumber Jupiter, drain cleaning Jupiter, leak repair Jupiter, water heater repair Jupiter, local plumber Jupiter Florida, plumber Palm Beach Gardens",
  openGraph: {
    title: "Built Right Plumber of Jupiter",
    description:
      "Jupiter's trusted local plumber — fast response, honest pricing, clean work every time.",
    type: "website",
    locale: "en_US",
    // ── SWAP: Add real domain when live ──
    // url: "https://builtrightplumber.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased bg-cream">{children}</body>
    </html>
  );
}
