"use client";

/**
 * Header — Sticky navigation bar
 * Becomes opaque + adds shadow after scrolling past the hero.
 * Mobile: hamburger menu with full-screen overlay nav.
 */

import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

// ── SWAP: Replace with real phone number ──
const PHONE_NUMBER = "(561) 489-8874";
const PHONE_HREF = "tel:+15614898874";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Service Area", href: "#service-area" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-navy/95 backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 sm:h-22 flex items-center justify-between" style={{height: "72px"}}>
          {/* Logo / wordmark */}
          <a
            href="#"
            className="flex flex-col leading-none group"
            aria-label="Built Right Plumber of Jupiter — Home"
          >
            <span className="font-display font-bold text-cream text-lg sm:text-xl tracking-tight">
              Built Right
            </span>
            <span className="text-amber text-xs sm:text-sm font-sans font-semibold tracking-[0.18em] uppercase">
              Plumber of Jupiter
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-10"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cream/80 hover:text-cream text-base font-display font-medium uppercase tracking-widest transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-amber transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={PHONE_HREF}
            className="hidden md:flex items-center gap-2 bg-amber hover:bg-amber-light text-navy font-bold text-base font-display uppercase tracking-widest px-5 py-2.5 rounded transition-colors duration-200"
          >
            <Phone size={15} strokeWidth={2.5} />
            {PHONE_NUMBER}
          </a>

          {/* Mobile: phone icon + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href={PHONE_HREF}
              className="w-9 h-9 flex items-center justify-center bg-amber rounded-full text-navy"
              aria-label="Call now"
            >
              <Phone size={16} strokeWidth={2.5} />
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="w-9 h-9 flex items-center justify-center text-cream"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen overlay menu */}
      <div
        className={`fixed inset-0 z-[60] bg-navy flex flex-col transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between px-5 h-16">
          <span className="font-display font-bold text-cream text-lg">
            Built Right
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center text-cream/70 hover:text-cream"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col px-8 pt-10 gap-6" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-3xl font-semibold text-cream border-b border-white/10 pb-5 hover:text-amber transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="px-8 mt-auto pb-12">
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-3 bg-amber text-navy font-bold text-lg py-4 rounded-lg w-full"
          >
            <Phone size={20} strokeWidth={2.5} />
            Call {PHONE_NUMBER}
          </a>
          <p className="text-cream/40 text-xs text-center mt-4 tracking-wide">
            Jupiter, FL · Available for emergencies
          </p>
        </div>
      </div>
    </>
  );
}
