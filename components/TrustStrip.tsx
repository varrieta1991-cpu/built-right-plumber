/**
 * TrustStrip — Pure typography, no icons
 * Three bold statements in an amber band. Raw and confident.
 */

export default function TrustStrip() {
  return (
    <section aria-label="Trust indicators" className="bg-amber py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-navy/20">
          {[
            { stat: "Same-Day", label: "Response available — call, we pick up" },
            { stat: "5.0 · 87", label: "Stars — here's what people are saying about us" },
            { stat: "Jupiter", label: "Serving Jupiter & surrounding areas" },
          ].map(({ stat, label }) => (
            <div key={stat} className="flex flex-col py-4 sm:py-0 sm:px-10 first:pl-0 last:pr-0">
              <span className="font-display font-bold text-navy text-3xl sm:text-4xl uppercase tracking-wide leading-none">
                {stat}
              </span>
              <span className="text-navy/65 text-sm font-sans mt-1.5 leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
