import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stories } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function StoriesPreview() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <ScrollReveal>
        <div className="flex items-end justify-between mb-14">
          <SectionHeading
            eyebrow="Real Wedding Stories"
            title="Love, documented."
            subtitle="Every wedding is a world unto itself. Here are a few of ours."
            className="mb-0"
          />
          <Link
            href="/stories"
            className="hidden md:flex items-center gap-2 font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-gold hover:gap-4 transition-all duration-300"
          >
            All Stories <ArrowRight size={14} />
          </Link>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stories.slice(0, 4).map((story, i) => (
          <ScrollReveal key={story.slug} delay={i * 100}>
            <Link href={`/stories/${story.slug}`} className="block group">
              <div className="relative overflow-hidden aspect-[16/10]">
                <Image
                  src={story.coverImage}
                  alt={story.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-ink-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {story.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-montserrat text-[10px] font-600 tracking-[0.2em] uppercase text-gold border border-gold/40 px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-montserrat font-800 text-lg text-ink-offwhite leading-snug group-hover:text-gold transition-colors duration-300">
                    {story.title}
                  </h3>
                  <p className="font-montserrat text-xs tracking-[0.15em] uppercase text-ink-gray mt-2">
                    {story.location} · {story.date}
                  </p>
                </div>
              </div>
              <div className="pt-4 pr-2">
                <p className="text-ink-gray font-inter text-sm leading-relaxed line-clamp-2">
                  {story.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-2 font-montserrat text-xs font-600 tracking-[0.15em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read Story <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-10 text-center md:hidden">
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 font-montserrat text-xs font-700 tracking-[0.2em] uppercase text-gold"
        >
          All Stories <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
