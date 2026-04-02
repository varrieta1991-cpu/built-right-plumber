/**
 * Reviews / Social Proof Section
 *
 * Uniform grid of review cards — no single review gets preferential treatment.
 * All six reviews presented at the same scale and weight.
 */

import Image from "next/image";
import { Star, ExternalLink } from "lucide-react";

const GOOGLE_REVIEWS_URL = "https://share.google/idSspuCd3XzYH6j7y";

const reviews = [
  {
    quote: "Fast, professional, and reliable! They arrived on time, fixed the issue quickly, and left everything clean. Honest pricing and excellent service from start to finish.",
    author: "Hershey Marie Cabrera",
    location: "Jupiter, FL",
    initials: "HC",
  },
  {
    quote: "Exceptional service and lightning-fast response time! They fixed my leak quickly and left the workspace perfectly clean. Truly a top-tier local business.",
    author: "CIRT Production",
    location: "Jupiter, FL",
    initials: "CP",
  },
  {
    quote: "Built Right is the real deal. They showed up on time, fixed my leak without any hassle. Super professional and chill guys — definitely my new go-to Jupiter plumbers.",
    author: "Marbella Leon",
    location: "Jupiter, FL",
    initials: "ML",
  },
  {
    quote: "Our shower wouldn't drain and water kept backing up into the tub. Built Right cleared the blockage quickly and checked the rest of the line to make sure it wouldn't happen again.",
    author: "Pamela",
    location: "Jupiter, FL",
    initials: "PM",
  },
  {
    quote: "Our water heater stopped producing hot water out of nowhere. They diagnosed the issue quickly, explained our repair options clearly, and had the heater working again the same day.",
    author: "Camdynn Burns",
    location: "Jupiter, FL",
    initials: "CB",
  },
  {
    quote: "The pressure in our home suddenly dropped. They replaced a failing pressure regulator the same day — couldn't believe how fast and efficient they were.",
    author: "Isaiah Simpson",
    location: "Jupiter, FL",
    initials: "IS",
  },
];

function StarRow() {
  return (
    <div className="flex" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={15} className="text-amber fill-amber" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-cream-dark py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="mb-14 sm:mb-16 reveal">
          <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-4 font-sans">
            What People Are Saying
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              id="reviews-heading"
              className="font-display font-bold text-navy uppercase tracking-wide text-4xl sm:text-5xl lg:text-6xl leading-none"
            >
              Real people.<br />
              <span className="text-amber">Real results.</span>
            </h2>
            <p className="text-navy/50 text-base font-sans max-w-sm sm:text-right leading-relaxed">
              Here&rsquo;s what people are saying about us after we show up
              and get the job done.
            </p>
          </div>
        </div>

        {/* Uniform review grid — no card gets preferential treatment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ quote, author, location, initials }, i) => (
            <div
              key={author}
              className={`reveal reveal-delay-${(i % 3) + 1} bg-white rounded-2xl p-7 border border-cream-darker hover:border-amber/25 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5 flex flex-col`}
            >
              <StarRow />
              <blockquote className="mt-4 mb-6 flex-1">
                <p className="text-navy/75 text-base leading-relaxed font-sans">
                  &ldquo;{quote}&rdquo;
                </p>
              </blockquote>
              <div className="flex items-center gap-3 pt-5 border-t border-cream-darker">
                <div className="w-9 h-9 rounded-full bg-amber/15 flex items-center justify-center text-amber font-bold text-xs flex-shrink-0 font-display">
                  {initials}
                </div>
                <div>
                  <div className="text-navy font-semibold text-sm font-sans">{author}</div>
                  <div className="text-navy/40 text-xs font-sans">{location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: tech photo + Google link */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 reveal">
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 border-amber/30">
              <Image
                src="/images/tech-water-heater.png"
                alt="Built Right Plumber technician after completing water heater installation"
                fill
                className="object-cover object-top"
                sizes="56px"
              />
            </div>
            <div>
              <p className="text-navy font-semibold text-sm font-sans">Job done. Customer happy.</p>
              <p className="text-navy/45 text-xs font-sans">Same-day water heater install · Jupiter, FL</p>
            </div>
          </div>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber hover:text-amber-light font-semibold text-sm transition-colors font-sans"
          >
            <ExternalLink size={14} />
            Read all 87 reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
