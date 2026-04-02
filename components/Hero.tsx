"use client";

/**
 * Hero Section — real team photo + animated review card
 */

import Image from "next/image";
import { useState, useEffect } from "react";
import { Phone, ArrowRight, Star, ShieldCheck, Clock } from "lucide-react";

const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";

const heroReviews = [
  { quote: "Built Right is the real deal. Showed up on time, fixed my leak without any hassle. Definitely my new go-to Jupiter plumbers.", author: "Marbella Leon", initials: "ML" },
  { quote: "Fast, professional, and reliable! Arrived on time, fixed the issue quickly, and left everything clean. Honest pricing from start to finish.", author: "Hershey M. Cabrera", initials: "HC" },
  { quote: "Exceptional service and lightning-fast response! Fixed my leak and left the workspace perfectly clean. Top-tier local business.", author: "CIRT Production", initials: "CP" },
  { quote: "Water heater stopped working out of nowhere. They diagnosed it fast, explained our options, and had it running again the same day.", author: "Camdynn Burns", initials: "CB" },
  { quote: "Water pressure dropped suddenly — they replaced the failing pressure regulator the same day. Couldn't believe how fast.", author: "Isaiah Simpson", initials: "IS" },
];

export default function Hero() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setReviewIdx((i) => (i + 1) % heroReviews.length);
        setFading(false);
      }, 400);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const review = heroReviews[reviewIdx];

  return (
    <section
      id="home"
      aria-label="Hero — Built Right Plumber of Jupiter"
      className="relative overflow-hidden bg-navy diagonal-bottom pb-24 sm:pb-32 pt-28 sm:pt-36"
    >
      {/* Real team photo background */}
      <div className="absolute inset-0">
        <Image
          src="/images/team.png"
          alt="Built Right Plumber team in Jupiter, FL"
          fill
          className="object-cover object-center"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(15,25,35,0.93) 0%, rgba(15,25,35,0.82) 45%, rgba(15,25,35,0.40) 100%)",
          }}
        />
      </div>

      {/* Accent line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/20 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
            <span className="text-cream/80 text-xs sm:text-sm font-medium tracking-wide">
              Serving Jupiter, FL &amp; surrounding communities
            </span>
          </div>

          {/* Headline — Oswald condensed feels like signage/truck wrap */}
          <h1 className="font-display font-bold text-cream leading-[1.0] uppercase mb-6 tracking-wide">
            <span className="block text-5xl sm:text-7xl lg:text-8xl">
              Jupiter&rsquo;s
            </span>
            <span className="block text-5xl sm:text-7xl lg:text-8xl text-amber">
              Most Trusted
            </span>
            <span className="block text-5xl sm:text-7xl lg:text-8xl">
              Local Plumber.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-cream/80 text-lg sm:text-xl max-w-xl leading-relaxed mb-10 font-sans">
            Fast response. Honest pricing. Professional work — every time. When
            something goes wrong with your plumbing, we&rsquo;re the Jupiter
            crew you can actually count on.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={PHONE_HREF}
              className="group inline-flex items-center justify-center gap-3 bg-amber hover:bg-amber-light text-navy font-bold text-base sm:text-lg px-7 py-4 rounded-lg transition-all duration-200 shadow-lg shadow-amber/30 hover:-translate-y-0.5"
            >
              <Phone size={20} strokeWidth={2.5} />
              Call {PHONE_NUMBER}
            </a>
            <a
              href="https://calendly.com/devingr-business/schedule-plumbing-service-jupiter"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 border border-white/30 hover:border-amber/60 text-cream font-semibold text-base sm:text-lg px-7 py-4 rounded-lg transition-all duration-200 hover:bg-white/5"
            >
              Book a Service
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="text-amber fill-amber" aria-hidden="true" />
                ))}
              </div>
              <span className="text-cream/80 text-sm font-medium">
                5.0 · 87 reviews on Google
              </span>
            </div>
            <span className="hidden sm:block w-px h-5 bg-white/20" />
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 text-cream/70 text-sm">
                <ShieldCheck size={15} className="text-amber/90" />
                <span>Honest Pricing</span>
              </div>
              <div className="flex items-center gap-1.5 text-cream/70 text-sm">
                <Clock size={15} className="text-amber/90" />
                <span>Same-Day Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Animated cycling review card (desktop) ─────────────────────── */}
        <div
          className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 w-72 bg-navy/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 shadow-2xl overflow-hidden"
          aria-hidden="true"
        >
          {/* Animated review content */}
          <div
            style={{
              opacity: fading ? 0 : 1,
              transform: fading ? "translateY(8px)" : "translateY(0)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-amber fill-amber" />
              ))}
            </div>
            <p className="text-cream/85 text-sm leading-relaxed font-sans italic mb-4">
              &ldquo;{review.quote}&rdquo;
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-amber/20 flex items-center justify-center text-amber font-bold text-xs flex-shrink-0">
                {review.initials}
              </div>
              <span className="text-cream/50 text-xs">{review.author} · Jupiter, FL</span>
            </div>
          </div>

          {/* Dot indicator */}
          <div className="flex gap-1.5 mt-4 justify-center">
            {heroReviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setFading(true); setTimeout(() => { setReviewIdx(i); setFading(false); }, 400); }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === reviewIdx ? "bg-amber w-4" : "bg-white/20"}`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
