/**
 * Service Area Section
 *
 * SEO-friendly section listing all served communities.
 * Design: clean white background, two-column layout.
 * Left side has the editorial headline + copy;
 * right side is a styled area list with visual grouping.
 */

import { MapPin, CheckCircle2 } from "lucide-react";

const primaryAreas = [
  "Jupiter, FL",
  "Palm Beach Gardens, FL",
  "West Palm Beach, FL",
  "Tequesta, FL",
];

const nearbyAreas = [
  "Juno Beach, FL",
  "North Palm Beach, FL",
  "Hobe Sound, FL",
  "Stuart, FL",
  "Riviera Beach, FL",
  "Lake Park, FL",
];

export default function ServiceArea() {
  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="bg-white py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: copy */}
          <div className="reveal">
            <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-3">
              Where We Work
            </span>
            <h2
              id="service-area-heading"
              className="font-display font-bold text-navy text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6"
            >
              Proudly serving{" "}
              <span className="text-amber">Jupiter</span>{" "}
              and the{" "}
              <span className="text-amber">Palm Beaches</span>
            </h2>
            <p className="text-navy/60 text-base sm:text-lg leading-relaxed font-sans mb-6">
              We&rsquo;re a local Jupiter, FL plumbing company — not a franchise
              or a call center dispatching from three counties away. When you
              call, you&rsquo;re getting a real Jupiter-based crew that knows
              the area, the water conditions, and the neighborhoods.
            </p>
            <p className="text-navy/60 text-base leading-relaxed font-sans">
              We serve homeowners across Jupiter, Palm Beach Gardens, West Palm
              Beach, and the surrounding communities. If you&rsquo;re not sure
              whether you&rsquo;re in our service area, just call — chances are
              we can help.
            </p>

            {/* Decorative location pin cluster */}
            <div className="flex items-center gap-2 mt-8">
              <div className="flex -space-x-1">
                {["J", "PBG", "WPB"].map((abbr) => (
                  <div
                    key={abbr}
                    className="w-9 h-9 rounded-full bg-amber/10 border-2 border-white flex items-center justify-center text-amber font-bold text-xs"
                  >
                    {abbr}
                  </div>
                ))}
              </div>
              <span className="text-navy/50 text-sm font-sans ml-2">
                + surrounding Palm Beach County communities
              </span>
            </div>
          </div>

          {/* Right: area list */}
          <div className="reveal reveal-delay-2">
            {/* Primary areas */}
            <div className="mb-8">
              <h3 className="text-navy/40 text-xs font-semibold tracking-[0.2em] uppercase mb-4 font-sans">
                Primary Service Area
              </h3>
              <ul className="space-y-3" role="list">
                {primaryAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-amber" />
                    </div>
                    <span className="font-display font-semibold text-navy text-lg group-hover:text-amber transition-colors duration-200">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Divider */}
            <div className="h-px bg-cream-darker mb-8" />

            {/* Nearby areas */}
            <div>
              <h3 className="text-navy/40 text-xs font-semibold tracking-[0.2em] uppercase mb-4 font-sans">
                Also Serving Nearby
              </h3>
              <ul
                className="grid grid-cols-2 gap-2.5"
                role="list"
              >
                {nearbyAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 text-navy/65 text-sm font-sans"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-amber/60 flex-shrink-0"
                    />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {/* SEO note / disclaimer */}
            <p className="text-navy/35 text-xs font-sans mt-8 italic">
              Not listed? Call us — we may still be able to help with your
              plumbing needs in the greater Palm Beach County area.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
