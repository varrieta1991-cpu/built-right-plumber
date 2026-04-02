/**
 * WorkGallery — Real job photos from Built Right Plumber
 *
 * A masonry-style photo strip showing actual work done by the team.
 * Placed between Services and Reviews to reinforce "real, local, skilled."
 */

import Image from "next/image";

const photos = [
  {
    src: "/images/tech-drain.png",
    alt: "Built Right Plumber technician performing sewer camera inspection in Jupiter, FL",
    caption: "Sewer line inspection",
  },
  {
    src: "/images/pex-manifold.jpg",
    alt: "PEX pipe manifold installation by Built Right Plumber",
    caption: "PEX manifold install",
  },
  {
    src: "/images/pressure-valve.jpg",
    alt: "Pressure regulator valve repair by Built Right Plumber of Jupiter",
    caption: "Pressure regulator repair",
  },
  {
    src: "/images/shower-drain.jpg",
    alt: "Shower drain liner replacement — drain cleaning Jupiter FL",
    caption: "Shower drain repair",
  },
  {
    src: "/images/water-heater.jpg",
    alt: "Water heater service and repair in Jupiter, FL",
    caption: "Water heater service",
  },
  {
    src: "/images/pipe-system.jpg",
    alt: "Complex plumbing system work by Built Right Plumber",
    caption: "Plumbing system work",
  },
];

export default function WorkGallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-cream py-16 sm:py-20 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 reveal">
          <div>
            <span className="text-amber font-semibold text-sm tracking-[0.2em] uppercase block mb-2">
              Our Work
            </span>
            <h2
              id="gallery-heading"
              className="font-display font-bold text-navy text-2xl sm:text-3xl"
            >
              Real jobs. Real results.
            </h2>
          </div>
          <p className="text-navy/50 text-sm font-sans max-w-xs sm:text-right">
            Every photo is from an actual job in Jupiter and Palm Beach County.
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {photos.map(({ src, alt, caption }, i) => (
            <div
              key={src}
              className={`reveal reveal-delay-${(i % 3) + 1} group relative rounded-xl overflow-hidden bg-navy aspect-square`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              {/* Caption overlay on hover */}
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/60 transition-all duration-300 flex items-end">
                <span className="text-cream text-xs font-sans font-medium px-3 py-2.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
