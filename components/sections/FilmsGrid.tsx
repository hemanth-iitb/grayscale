"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import VideoModal from "@/components/shared/VideoModal";
import { films } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function FilmsGrid() {
  const [activeFilm, setActiveFilm] = useState<string | null>(null);
  const preview = films.slice(0, 4);

  return (
    <section className="py-24 bg-ink-dark border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Films"
            title="Handcrafted with love."
            subtitle="Each film is a letter to the future — a moving, breathing record of the day your forever began."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {preview.map((film, i) => (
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
                {/* Overlay */}
                <div className="absolute inset-0 bg-ink-black/50 group-hover:bg-ink-black/30 transition-all duration-400 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play size={20} className="text-gold ml-1" fill="currentColor" />
                  </div>
                </div>
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-ink-black to-transparent">
                  <p className="font-montserrat font-700 text-sm text-ink-offwhite">{film.title}</p>
                  <p className="font-montserrat text-xs tracking-[0.15em] uppercase text-gold mt-1">
                    {film.location}
                  </p>
                </div>
                {/* Duration badge */}
                <div className="absolute top-4 right-4 bg-ink-black/70 px-2 py-1 text-xs font-montserrat text-ink-gray">
                  {film.duration}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/films"
            className="inline-block font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-10 py-4 border border-ink-border text-ink-gray hover:border-gold hover:text-gold transition-all duration-300"
          >
            All Wedding Films
          </Link>
        </div>
      </div>

      {activeFilm && (
        <VideoModal youtubeId={activeFilm} onClose={() => setActiveFilm(null)} />
      )}
    </section>
  );
}
