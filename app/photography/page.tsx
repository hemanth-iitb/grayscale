"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { photos } from "@/lib/data";

const categories = ["All", "Weddings", "Portraits", "Destination"];

export default function PhotographyPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? photos : photos.filter((p) => p.category === active);

  const prev = () =>
    setLightbox((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () =>
    setLightbox((i) => (i === null ? null : (i + 1) % filtered.length));

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Portfolio"
              title="The work speaks."
              subtitle="Selected photographs from weddings, portraits, and destination shoots across the globe."
            />
          </ScrollReveal>

          {/* Filter tabs */}
          <ScrollReveal delay={100}>
            <div className="flex gap-1 mb-12 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`font-montserrat text-xs font-600 tracking-[0.2em] uppercase px-5 py-2.5 transition-all duration-300 ${
                    active === cat
                      ? "bg-gold text-ink-black"
                      : "border border-ink-border text-ink-gray hover:border-gold hover:text-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((photo, i) => (
              <ScrollReveal key={photo.id} delay={i * 50} className="break-inside-avoid">
                <div
                  className="relative overflow-hidden group cursor-pointer"
                  onClick={() => setLightbox(i)}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={600}
                    height={800}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                    <div>
                      <p className="font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-gold">
                        {photo.category}
                      </p>
                      <p className="font-montserrat text-sm font-500 text-ink-offwhite mt-1">
                        {photo.location}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-ink-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-ink-gray hover:text-gold transition-colors z-10"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 border border-ink-border hover:border-gold text-ink-gray hover:text-gold transition-all flex items-center justify-center z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 border border-ink-border hover:border-gold text-ink-gray hover:text-gold transition-all flex items-center justify-center z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={20} />
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] w-full mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1200}
              height={900}
              className="object-contain max-h-[85vh] w-full"
            />
            <div className="mt-4 text-center">
              <p className="font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-gold">
                {filtered[lightbox].category} · {filtered[lightbox].location}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
