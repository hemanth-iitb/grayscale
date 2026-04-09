import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { stories } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Wedding Stories",
  description: "Browse Grayscale's real wedding stories — intimate, destination, and luxury weddings from across India and the world.",
};

export default function StoriesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Real Wedding Stories"
              title="Love, documented."
              subtitle="Every wedding holds a world. We spend time understanding yours before we ever pick up a camera — so what we capture is true."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {stories.map((story, i) => (
              <ScrollReveal key={story.slug} delay={i * 100}>
                <Link href={`/stories/${story.slug}`} className="block group">
                  {/* Cover */}
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <Image
                      src={story.coverImage}
                      alt={story.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-black/70 via-ink-black/10 to-transparent" />
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                      {story.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-montserrat text-[10px] font-600 tracking-[0.2em] uppercase text-gold bg-ink-black/60 border border-gold/30 px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="pt-5">
                    <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-ink-gray mb-2">
                      {story.location} · {story.date}
                    </p>
                    <h2 className="font-montserrat font-800 text-xl text-ink-offwhite group-hover:text-gold transition-colors duration-300 leading-snug">
                      {story.title}
                    </h2>
                    <p className="mt-3 text-ink-gray font-inter text-sm leading-relaxed line-clamp-2">
                      {story.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-2 font-montserrat text-xs font-600 tracking-[0.15em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Read Story <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
