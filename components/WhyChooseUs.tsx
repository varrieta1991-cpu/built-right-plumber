/**
 * Why Choose Us — Numbered editorial list
 *
 * Replaces the icon card grid with a bold numbered statement layout.
 * Each item is a full row: large amber number anchor + bold title + description.
 * Feels like a print ad or magazine feature — not a SaaS template.
 */

const features = [
  {
    title: "On Time, Every Time",
    description:
      "We respect your schedule. If we say 10am, we mean 10am — not a 4-hour window where you sit home all day waiting.",
  },
  {
    title: "Honest, Upfront Pricing",
    description:
      "No surprises on the invoice. We diagnose the problem, explain your options, and give you a clear price before we touch anything.",
  },
  {
    title: "Clean Work, Spotless Finish",
    description:
      "We treat your home with respect. Job done means everything cleaned up — like we were never there.",
  },
  {
    title: "Fast Diagnostics",
    description:
      "Years working in South Florida homes means we find the root cause fast — not guess and charge while we figure it out.",
  },
  {
    title: "Same-Day Help Available",
    description:
      "Plumbing doesn't wait for Monday. When something goes wrong, we do our best to be there the same day.",
  },
  {
    title: "Jupiter Local — Not a Chain",
    description:
      "We live and work here. We know Jupiter homes, Jupiter water, and what it means to serve your neighbors.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-cream py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 mb-16 sm:mb-20 reveal">
          <div>
            <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-4 font-sans">
              Why Homeowners Choose Us
            </span>
            <h2
              id="why-us-heading"
              className="font-display font-bold text-navy uppercase tracking-wide text-4xl sm:text-5xl lg:text-6xl leading-none"
            >
              Plumbing done right —{" "}
              <span className="text-amber">not just done.</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-navy/55 text-base sm:text-lg leading-relaxed font-sans">
              Jupiter homeowners keep calling us back for one reason: we show
              up, do the job properly, and make sure you feel good about it.
              That&rsquo;s it.
            </p>
          </div>
        </div>

        {/* Numbered feature list */}
        <div className="divide-y divide-cream-darker">
          {features.map(({ title, description }, i) => (
            <div
              key={title}
              className={`reveal reveal-delay-${(i % 3) + 1} group grid grid-cols-[56px_1fr] sm:grid-cols-[80px_1fr_1fr] gap-x-6 sm:gap-x-10 gap-y-2 py-8 sm:py-10 items-start hover:bg-white/60 -mx-5 px-5 sm:-mx-8 sm:px-8 transition-colors duration-200 rounded-lg`}
            >
              {/* Number */}
              <span className="font-display font-bold text-amber/30 group-hover:text-amber/60 text-4xl sm:text-5xl leading-none transition-colors duration-300 select-none pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <h3 className="font-display font-bold text-navy uppercase tracking-wide text-xl sm:text-2xl lg:text-3xl leading-tight pt-1 sm:pt-2">
                {title}
              </h3>

              {/* Description — full width on mobile, third column on desktop */}
              <p className="col-span-2 sm:col-span-1 text-navy/55 text-base leading-relaxed font-sans sm:pt-2">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
