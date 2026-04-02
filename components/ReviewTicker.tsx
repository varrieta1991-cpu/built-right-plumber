"use client";

/**
 * ReviewTicker — Infinite horizontal marquee of Google reviews
 * Bigger cards, larger text. Pauses on hover.
 */

import { Star } from "lucide-react";

const reviews = [
  { quote: "Fast, professional, and reliable! Arrived on time, fixed the issue quickly, and left everything clean. Honest pricing from start to finish.", author: "Hershey Marie Cabrera" },
  { quote: "Exceptional service and lightning-fast response! Fixed my leak and left the workspace perfectly clean. Truly a top-tier local business.", author: "CIRT Production" },
  { quote: "Built Right is the real deal. Showed up on time, fixed my leak without any hassle. My new go-to Jupiter plumbers.", author: "Marbella Leon" },
  { quote: "Cleared the drain blockage quickly and checked the whole line to make sure it wouldn't happen again.", author: "Pamela" },
  { quote: "Diagnosed the water heater fast, explained our options clearly, and had it running again the same day.", author: "Camdynn Burns" },
  { quote: "Water pressure dropped suddenly — they replaced the failing pressure regulator the same day.", author: "Isaiah Simpson" },
  { quote: "Showed up when they said they would. Honest pricing, no surprise charges. Exactly what you want.", author: "Jupiter Homeowner" },
  { quote: "Called in the morning, they were at my door by noon. Outstanding response time.", author: "Tequesta Resident" },
  { quote: "Super professional crew. Fixed the issue fast and left the place cleaner than they found it.", author: "Palm Beach Gardens" },
  { quote: "5 stars, no question. Real people, real work, real prices. Couldn't ask for better.", author: "West Palm Beach" },
];

const doubled = [...reviews, ...reviews];

interface ReviewTickerProps {
  variant?: "light" | "dark";
  speed?: number;
}

export default function ReviewTicker({ variant = "light", speed = 55 }: ReviewTickerProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`w-full overflow-hidden py-6 ${
        isDark
          ? "bg-navy-mid border-y border-white/8"
          : "bg-cream-dark border-y border-cream-darker"
      }`}
      aria-label="Scrolling Google reviews"
    >
      <div
        className="flex gap-5 w-max animate-ticker"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map(({ quote, author }, i) => (
          <div
            key={i}
            className={`flex-shrink-0 flex flex-col gap-3 px-7 py-5 rounded-2xl border w-[420px] sm:w-[480px] ${
              isDark
                ? "bg-white/5 border-white/10"
                : "bg-white border-cream-darker shadow-sm"
            }`}
          >
            {/* Stars */}
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, s) => (
                <Star key={s} size={14} className="text-amber fill-amber" />
              ))}
            </div>
            <p className={`text-sm sm:text-base leading-relaxed font-sans italic ${
              isDark ? "text-cream/80" : "text-navy/75"
            }`}>
              &ldquo;{quote}&rdquo;
            </p>
            <p className={`text-sm font-semibold font-sans ${
              isDark ? "text-cream/40" : "text-navy/40"
            }`}>
              — {author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
