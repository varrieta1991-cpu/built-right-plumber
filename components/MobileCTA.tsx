"use client";

/**
 * MobileCTA — Sticky bottom bar on mobile
 *
 * Always-visible floating call bar at the bottom of the screen on mobile.
 * Hidden on desktop (md+) since the header already has the phone CTA.
 * Fades in after 2 seconds to not interrupt the initial page impression.
 */

import { Phone, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

// ── SWAP: Replace with real phone number ──
const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  // Delay the appearance so it doesn't cover the initial hero impression
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 z-40 md:hidden
        transition-transform duration-500 ease-out
        ${visible ? "translate-y-0" : "translate-y-full"}
      `}
      role="complementary"
      aria-label="Quick call action"
    >
      {/* Gradient fade above the bar so it doesn't hard-clip */}
      <div
        className="h-8 bg-gradient-to-t from-navy/40 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="bg-navy border-t border-white/10 px-4 py-3 flex gap-3 items-center">
        {/* Primary: call */}
        <a
          href={PHONE_HREF}
          className="flex-1 flex items-center justify-center gap-2 bg-amber hover:bg-amber-light text-navy font-bold text-sm py-3.5 rounded-xl transition-colors"
        >
          <Phone size={17} strokeWidth={2.5} />
          Call {PHONE_NUMBER}
        </a>

        {/* Secondary: form */}
        <a
          href="https://calendly.com/devingr-business/schedule-plumbing-service-jupiter"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-white/8 text-cream/80 font-semibold text-xs px-4 py-3.5 rounded-xl whitespace-nowrap"
        >
          Book
          <ArrowRight size={13} />
        </a>
      </div>

      {/* Safe area padding for notched iPhones */}
      <div className="bg-navy" style={{ paddingBottom: "env(safe-area-inset-bottom)" }} />
    </div>
  );
}
