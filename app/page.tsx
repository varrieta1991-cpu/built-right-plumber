/**
 * Built Right Plumber of Jupiter — Main Page
 *
 * Sections:
 * 1. Header (sticky nav)
 * 2. Hero
 * 3. Trust strip (stats)
 * 4. Why Choose Us
 * 5. Services
 * 6. Reviews / Social Proof
 * 7. Service Area
 * 8. Emergency CTA
 * 9. Contact / Request Service
 * 10. Footer
 * 11. Mobile sticky CTA
 */

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import ServiceArea from "@/components/ServiceArea";
import WorkGallery from "@/components/WorkGallery";
import ReviewTicker from "@/components/ReviewTicker";
import EmergencyCTA from "@/components/EmergencyCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      {/* ── Local Business Schema Markup (SEO) ─────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Plumber",
            name: "Built Right Plumber of Jupiter",
            description:
              "Fast, honest, and professional plumbing in Jupiter, FL. Emergency plumbing, leak repair, drain cleaning, water heater service.",
            // ── SWAP: Fill in when live ──
            // url: "https://builtrightplumber.com",
            // telephone: "+1-561-000-0000",
            // email: "hello@builtrightplumber.com",
            areaServed: [
              "Jupiter, FL",
              "Palm Beach Gardens, FL",
              "West Palm Beach, FL",
              "Tequesta, FL",
              "Juno Beach, FL",
            ],
            serviceType: [
              "Emergency Plumbing",
              "Leak Repair",
              "Drain Cleaning",
              "Water Heater Repair",
              "Water Pressure Repair",
              "Sewer and Vent Pipe Diagnostics",
            ],
            // ── SWAP: Add real address when confirmed ──
            address: {
              "@type": "PostalAddress",
              addressLocality: "Jupiter",
              addressRegion: "FL",
              addressCountry: "US",
            },
          }),
        }}
      />

      <ScrollReveal />
      <Header />

      <main>
        <Hero />
        <TrustStrip />
        <ReviewTicker variant="light" speed={40} />
        <WhyChooseUs />
        <Services />
        <WorkGallery />
        <ReviewTicker variant="dark" speed={50} />
        <Reviews />
        <ServiceArea />
        <EmergencyCTA />
        <Contact />
      </main>

      <Footer />

      {/* Sticky mobile CTA — fixed bottom bar on small screens */}
      <MobileCTA />
    </>
  );
}
