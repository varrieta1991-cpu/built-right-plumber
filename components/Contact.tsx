"use client";

/**
 * Contact / Book a Service Section
 *
 * Two clear options:
 * - Left panel: Call for urgent/emergency (phone first)
 * - Right panel: Book online via Calendly embed
 */

import { useEffect } from "react";
import { Phone, MapPin, CalendarDays } from "lucide-react";

const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";
const CALENDLY_URL = "https://calendly.com/devingr-business/schedule-plumbing-service-jupiter";

export default function Contact() {
  // Load Calendly widget script once on mount
  useEffect(() => {
    if (document.querySelector('script[src*="calendly"]')) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <>
      {/* Calendly CSS */}
      <link
        href="https://assets.calendly.com/assets/external/widget.css"
        rel="stylesheet"
      />

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-cream py-20 sm:py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="mb-12 reveal">
            <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-4 font-sans">
              Book a Service
            </span>
            <h2
              id="contact-heading"
              className="font-display font-bold text-navy uppercase tracking-wide text-4xl sm:text-5xl lg:text-6xl leading-none"
            >
              Ready to get it{" "}
              <span className="text-amber">fixed?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-0 rounded-3xl overflow-hidden shadow-xl shadow-navy/10 border border-cream-darker reveal reveal-delay-1">

            {/* ── Left panel: call info ──────────────────────────────────── */}
            <div className="lg:col-span-2 bg-navy p-8 sm:p-12 flex flex-col">
              <p className="text-cream/55 text-base leading-relaxed font-sans mb-8">
                For urgent or same-day issues, always call — a real person
                picks up. For everything else, book a time that works for you
                using the scheduler.
              </p>

              {/* Phone — most prominent */}
              <a
                href={PHONE_HREF}
                className="group flex items-center gap-4 bg-amber/10 hover:bg-amber/20 border border-amber/20 hover:border-amber/40 rounded-2xl p-5 mb-5 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-amber flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                  <Phone size={20} className="text-navy" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-cream/50 text-xs font-sans tracking-wide mb-0.5">
                    Call or text — urgent & same-day
                  </div>
                  <div className="text-cream font-display font-bold text-xl uppercase tracking-wide">
                    {PHONE_NUMBER}
                  </div>
                </div>
              </a>

              {/* Book online link (fallback for small screens where embed may be offscreen) */}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 mb-6 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-white/8 flex items-center justify-center flex-shrink-0">
                  <CalendarDays size={20} className="text-amber/80" />
                </div>
                <div>
                  <div className="text-cream/50 text-xs font-sans tracking-wide mb-0.5">
                    Open scheduler in new tab
                  </div>
                  <div className="text-cream font-semibold text-sm font-sans group-hover:text-amber transition-colors">
                    Book on Calendly →
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 px-1">
                <MapPin size={16} className="text-amber/60 flex-shrink-0" />
                <div>
                  <span className="text-cream/55 text-sm font-sans">
                    Based in Jupiter, FL · Serving Palm Beach County
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-white/10">
                <p className="text-cream/30 text-xs font-sans leading-relaxed">
                  We respond to all bookings promptly. For emergencies, always
                  call — don&rsquo;t wait for a confirmation email.
                </p>
              </div>
            </div>

            {/* ── Right panel: Calendly embed ───────────────────────────── */}
            <div className="lg:col-span-3 bg-white min-h-[600px] lg:min-h-[700px]">
              <div
                className="calendly-inline-widget w-full h-full"
                data-url={CALENDLY_URL}
                style={{ minWidth: "320px", height: "700px" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
