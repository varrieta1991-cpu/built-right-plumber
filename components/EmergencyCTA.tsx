/**
 * Emergency CTA Section
 *
 * Bold full-bleed amber background — this is a high-contrast conversion moment.
 * The amber-on-navy color flip from the rest of the site creates visual urgency
 * without being alarming. Strong headline, phone number front and center.
 */

import { Phone, Clock, ArrowRight } from "lucide-react";

// ── SWAP: Replace with real phone number ──
const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";

export default function EmergencyCTA() {
  return (
    <section
      aria-label="Emergency plumbing contact"
      className="bg-navy py-20 sm:py-28 px-5 sm:px-8 relative overflow-hidden"
    >
      {/* Background texture details */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #c8902a 0px, #c8902a 1px, transparent 1px, transparent 60px)",
        }}
        aria-hidden="true"
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-amber/15 border border-amber/30 rounded-full px-4 py-1.5 mb-8 reveal">
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
            <span className="text-amber text-xs sm:text-sm font-semibold tracking-wide">
              Emergency Plumbing · Jupiter, FL
            </span>
          </div>

          <h2 className="font-display font-bold text-cream text-3xl sm:text-5xl lg:text-6xl leading-tight mb-6 reveal">
            Plumbing problem{" "}
            <span className="text-amber italic">right now?</span>
          </h2>

          <p className="text-cream/60 text-base sm:text-lg leading-relaxed mb-10 font-sans reveal reveal-delay-1">
            Don&rsquo;t wait for a slow drain to become a flooded room. When
            something goes wrong, we move fast. Call us — a real person answers,
            not a voicemail box.
          </p>

          {/* Primary phone CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal reveal-delay-2">
            <a
              href={PHONE_HREF}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-amber hover:bg-amber-light text-navy font-bold text-xl px-8 py-5 rounded-xl transition-all duration-200 shadow-xl shadow-amber/20 hover:shadow-amber/30 hover:-translate-y-0.5"
            >
              <Phone size={22} strokeWidth={2.5} />
              {PHONE_NUMBER}
            </a>
            <a
              href="https://calendly.com/devingr-business/schedule-plumbing-service-jupiter"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-cream/80 hover:text-cream font-semibold text-base px-7 py-5 rounded-xl transition-all duration-200"
            >
              Schedule a Service
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Reassurance line */}
          <div className="flex items-center justify-center gap-2 mt-8 text-cream/35 text-sm font-sans reveal reveal-delay-3">
            <Clock size={14} />
            <span>
              Available for emergency plumbing in Jupiter and Palm Beach County
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
