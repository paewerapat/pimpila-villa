"use client";
import { useScrollReveal } from "@/components/useScrollReveal";
import { LangProvider, useLang } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RegisterSection from "@/components/RegisterSection";
import ConceptSection from "@/components/ConceptSection";
import LocationSection from "@/components/LocationSection";
import PlotsSection from "@/components/PlotsSection";
import GallerySection from "@/components/GallerySection";
import FloorPlanSection from "@/components/FloorPlanSection";
import PropertyGallerySection from "@/components/PropertyGallerySection";
import Footer from "@/components/Footer";

function PageContent() {
  useScrollReveal();
  const { t } = useLang();
  const cta = t.cta;

  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Register */}
        <RegisterSection />

        {/* 3. Concept */}
        <ConceptSection />

        {/* 4. Location */}
        <LocationSection />

        {/* 5. Plots */}
        <PlotsSection />

        {/* 6. Gallery */}
        <GallerySection />

        {/* 7. Floor Plans */}
        <FloorPlanSection />

        {/* 8. CTA Banner */}
        <section className="bg-copper py-24 px-6 text-center">
          <p className="font-body text-[11px] tracking-[0.45em] uppercase text-forest/70 mb-3">
            {cta.badge}
          </p>
          <h2 className="font-display text-4xl lg:text-5xl text-forest font-light mb-4">
            {cta.heading}
          </h2>
          <PropertyGallerySection />
          <p className="font-body text-sm text-forest/80 mt-10 mb-8">{cta.sub}</p>
          <a
            href="#register"
            className="inline-block font-body text-[12px] tracking-widest uppercase bg-forest text-copper px-12 py-4 hover:bg-forest-dark transition-colors duration-300 font-semibold"
          >
            {cta.button}
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function Home() {
  return (
    <LangProvider>
      <PageContent />
    </LangProvider>
  );
}
