/**
 * Footer
 *
 * Dark navy footer with four column layout on desktop.
 * All placeholder spots are clearly marked with SWAP comments.
 * Includes: company name, tagline, service links, service areas, contact CTA,
 * and a bottom bar with legal/licensing placeholder.
 */

import { Phone, Facebook, Instagram, ExternalLink } from "lucide-react";

// ── SWAP: Replace with real phone number ──
const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";

const serviceLinks = [
  "Emergency Plumbing",
  "Leak Repair",
  "Drain Cleaning",
  "Water Heater Repair",
  "Water Pressure Issues",
  "Sewer & Vent Pipe Diagnostics",
  "General Plumbing Repairs",
];

const serviceAreas = [
  "Jupiter, FL",
  "Palm Beach Gardens, FL",
  "West Palm Beach, FL",
  "Tequesta, FL",
  "Juno Beach, FL",
  "Hobe Sound, FL",
  "North Palm Beach, FL",
];

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="bg-navy border-t border-white/8"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="font-display font-bold text-cream text-2xl leading-none mb-1">
                Built Right
              </div>
              <div className="text-amber text-xs font-sans font-semibold tracking-[0.2em] uppercase">
                Plumber of Jupiter
              </div>
            </div>
            <p className="text-cream/45 text-sm font-sans leading-relaxed mb-6 max-w-xs">
              Fast, honest, and professional plumbing in Jupiter, FL and the
              surrounding Palm Beach communities.
            </p>

            {/* Phone CTA */}
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-amber hover:bg-amber-light text-navy font-bold text-sm px-4 py-2.5 rounded-lg transition-colors duration-200"
            >
              <Phone size={15} strokeWidth={2.5} />
              {PHONE_NUMBER}
            </a>

            {/* Social links */}
            <div className="flex gap-3 mt-5">
              {/* ── SWAP: Add real social links ── */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-cream/40 hover:text-cream transition-all"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-cream/40 hover:text-cream transition-all"
              >
                <Instagram size={16} />
              </a>
              {/* Google Business Profile / Reviews */}
              <a
                href="https://share.google/idSspuCd3XzYH6j7y"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Business Profile"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-cream/40 hover:text-cream transition-all"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-cream/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5 font-sans">
              Services
            </h3>
            <ul className="space-y-2.5" role="list">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-cream/60 hover:text-amber text-sm font-sans transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-cream/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5 font-sans">
              Service Area
            </h3>
            <ul className="space-y-2.5" role="list">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <a
                    href="#service-area"
                    className="text-cream/60 hover:text-amber text-sm font-sans transition-colors duration-200"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Info */}
          <div>
            <h3 className="text-cream/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5 font-sans">
              Contact
            </h3>
            <ul className="space-y-4" role="list">
              <li>
                <span className="text-cream/40 text-xs block mb-1 font-sans">
                  Phone
                </span>
                <a
                  href={PHONE_HREF}
                  className="text-amber text-base font-bold hover:text-amber-light transition-colors font-display tracking-wide"
                >
                  {PHONE_NUMBER}
                </a>
              </li>
              {/* ── SWAP: Uncomment when email is set up ── */}
              {/*
              <li>
                <span className="text-cream/40 text-xs block mb-1 font-sans">Email</span>
                <a href="mailto:hello@builtrightplumber.com" className="text-cream text-sm font-semibold hover:text-amber transition-colors font-sans">
                  hello@builtrightplumber.com
                </a>
              </li>
              */}
              <li>
                <span className="text-cream/40 text-xs block mb-1 font-sans">
                  Based In
                </span>
                <span className="text-cream text-sm font-sans">
                  Jupiter, FL
                </span>
              </li>
              {/* ── SWAP: Add real address when confirmed ── */}
              {/*
              <li>
                <span className="text-cream/40 text-xs block mb-1 font-sans">Address</span>
                <span className="text-cream text-sm font-sans">
                  123 Main St<br />Jupiter, FL 33458
                </span>
              </li>
              */}
              <li>
                <a
                  href="https://calendly.com/devingr-business/schedule-plumbing-service-jupiter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber text-sm font-semibold hover:text-amber-light transition-colors"
                >
                  Book a Service →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 px-5 sm:px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-cream/25 text-xs font-sans">
            © {new Date().getFullYear()} Built Right Plumber of Jupiter · Jupiter,
            FL · All rights reserved.
          </p>
          {/* ── SWAP: Add real license number when available ── */}
          <p className="text-cream/20 text-xs font-sans">
            Licensed &amp; Insured · Florida Plumbing Contractor
            {/* · License #: CFC000000 */}
          </p>
          {/* ── SWAP: Add real domain when live ── */}
          {/* <p className="text-cream/20 text-xs font-sans">builtrightplumber.com</p> */}
        </div>
      </div>
    </footer>
  );
}
