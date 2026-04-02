/**
 * Services — Bold numbered menu list, no icon cards
 *
 * Each service is a full-width row with a divider, a number, a large
 * uppercase service name, and a brief description. Feels like a
 * contractor's rate sheet or a magazine service directory — not a SaaS grid.
 * On hover the row highlights with an amber left stripe.
 */

import { Phone } from "lucide-react";

const PHONE_HREF = "tel:+15614898874";
const PHONE_NUMBER = "(561) 489-8874";

const services = [
  {
    name: "Emergency Plumbing",
    description: "Burst pipes, major leaks, sudden backups — when it can't wait, neither do we.",
    tag: "Urgent? Call now",
  },
  {
    name: "Leak Repair",
    description: "Hidden leaks, visible pipe damage, under-sink drips. We find the source fast and fix it right.",
    tag: null,
  },
  {
    name: "Drain Cleaning",
    description: "Slow drains, backed-up tubs, clogged kitchen lines — cleared and inspected so it won't happen again.",
    tag: null,
  },
  {
    name: "Water Heater Repair & Replacement",
    description: "No hot water? We diagnose quickly, explain your options, and get it back to working — often same day.",
    tag: "Same-day available",
  },
  {
    name: "Water Pressure Issues",
    description: "Low pressure usually means a failing pressure regulator. We diagnose and replace it the right way.",
    tag: null,
  },
  {
    name: "Sewer & Vent Pipe Diagnostics",
    description: "Sewer smell in your home? We trace the source and fix it properly — not just mask it.",
    tag: null,
  },
  {
    name: "General Plumbing Repairs",
    description: "Toilets, faucets, valves, pipes — whatever's on your list, handled professionally.",
    tag: null,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-navy py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 reveal">
          <div>
            <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-4 font-sans">
              What We Do
            </span>
            <h2
              id="services-heading"
              className="font-display font-bold text-cream uppercase tracking-wide text-4xl sm:text-5xl lg:text-6xl leading-none"
            >
              Plumbing<br />
              <span className="text-amber">Services</span>
            </h2>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-amber hover:bg-amber-light text-navy font-bold text-sm px-5 py-3 rounded-lg transition-colors self-start sm:self-end mb-1"
          >
            <Phone size={15} strokeWidth={2.5} />
            {PHONE_NUMBER}
          </a>
        </div>

        {/* Service rows */}
        <div className="border-t border-white/10">
          {services.map(({ name, description, tag }, i) => (
            <div
              key={name}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative border-b border-white/10 grid grid-cols-1 sm:grid-cols-[64px_1fr_auto] gap-x-8 gap-y-1 py-8 sm:py-9 pl-0 hover:pl-4 transition-all duration-300`}
            >
              {/* Amber left edge on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

              {/* Row number */}
              <span className="hidden sm:block font-display font-bold text-white/15 group-hover:text-amber/40 text-3xl leading-none pt-1 transition-colors duration-300 select-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Name + description */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-display font-bold text-cream uppercase tracking-wide text-2xl sm:text-3xl leading-none group-hover:text-amber transition-colors duration-300">
                    {name}
                  </h3>
                  {tag && (
                    <span className="inline-block bg-amber/15 text-amber text-xs font-semibold tracking-wide px-2.5 py-1 rounded-full font-sans">
                      {tag}
                    </span>
                  )}
                </div>
                <p className="text-cream/45 text-base font-sans leading-relaxed max-w-xl">
                  {description}
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex items-center justify-end">
                <span className="text-white/10 group-hover:text-amber text-2xl font-display transition-all duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-cream/30 text-sm mt-8 font-sans text-center reveal">
          Not sure if we cover your issue?{" "}
          <a href="https://calendly.com/devingr-business/schedule-plumbing-service-jupiter" target="_blank" rel="noopener noreferrer" className="text-amber hover:text-amber-light underline underline-offset-2 transition-colors">
            Just ask — we&rsquo;ll be straight with you.
          </a>
        </p>
      </div>
    </section>
  );
}
