import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function PhotoGrid() {
  const gridPhotos = photos.slice(0, 9);

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Portfolio"
          title="Frames that last forever."
          subtitle="A selection from weddings and portraits across India and the world."
        />
      </ScrollReveal>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {gridPhotos.map((photo, i) => (
          <ScrollReveal key={photo.id} delay={i * 60} className="break-inside-avoid">
            <div className="relative overflow-hidden group cursor-pointer">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={800}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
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

      <div className="mt-16 text-center">
        <Link
          href="/photography"
          className="inline-block font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-10 py-4 border border-ink-border text-ink-gray hover:border-gold hover:text-gold transition-all duration-300"
        >
          View Full Portfolio
        </Link>
      </div>
    </section>
  );
}
