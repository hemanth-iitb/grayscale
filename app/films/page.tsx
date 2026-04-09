"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import VideoModal from "@/components/shared/VideoModal";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { films } from "@/lib/data";

export default function FilmsPage() {
  const [activeFilm, setActiveFilm] = useState<string | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen">
        {/* Page hero */}
        <div className="relative h-64 md:h-96 overflow-hidden mb-20">
          <Image
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80"
            alt="Wedding films"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-ink-black/70 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">
              <p className="font-montserrat text-xs font-600 tracking-[0.4em] uppercase text-gold mb-4">
                Wedding Cinema
              </p>
              <h1 className="font-montserrat font-black text-4xl md:text-6xl text-ink-offwhite">
                Films that feel.
              </h1>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Films"
              title="Every film tells a story."
              subtitle="We take the time to know you before we pick up a camera. Then we build a film that feels unmistakably like you."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {films.map((film, i) => (
              <ScrollReveal key={film.id} delay={i * 100}>
                <div
                  className="relative group cursor-pointer overflow-hidden"
                  onClick={() => setActiveFilm(film.youtubeId)}
                >
                  <Image
                    src={film.thumbnail}
                    alt={film.title}
                    width={800}
                    height={450}
                    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-ink-black/50 group-hover:bg-ink-black/25 transition-all duration-400" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-300">
                      <Play size={24} className="text-gold ml-1.5" fill="currentColor" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink-black to-transparent">
                    <p className="font-montserrat font-800 text-lg text-ink-offwhite">{film.title}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="font-montserrat text-xs tracking-[0.15em] uppercase text-gold">
                        {film.location}
                      </p>
                      <p className="font-montserrat text-xs text-ink-gray">{film.duration}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Philosophy block */}
          <ScrollReveal>
            <div className="mt-24 bg-ink-dark border border-ink-border p-10 md:p-16 text-center">
              <p className="font-montserrat text-xs font-600 tracking-[0.3em] uppercase text-gold mb-5">
                Our Approach
              </p>
              <h2 className="font-montserrat font-black text-3xl md:text-4xl text-ink-offwhite">
                Storytelling, not just recording.
              </h2>
              <p className="mt-6 text-ink-gray font-inter text-base leading-relaxed max-w-2xl mx-auto">
                Any camera can record a day. We obsess over the edit — the music, the pacing, the
                quiet moments between the big ones. Your film is a letter to your future self,
                and we treat it with that weight.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </main>

      {activeFilm && (
        <VideoModal youtubeId={activeFilm} onClose={() => setActiveFilm(null)} />
      )}

      <Footer />
    </>
  );
}
