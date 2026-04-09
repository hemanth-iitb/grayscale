"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  const t = testimonials[active];

  return (
    <section className="py-32 border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Kind words"
            title="What our couples say."
            align="center"
          />
        </ScrollReveal>

        <div
          className="mt-4 relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Quote card */}
          <div className="text-center px-4 md:px-16 min-h-[260px] flex flex-col items-center justify-center">
            <div className="text-gold text-5xl font-montserrat leading-none mb-6 opacity-60">&ldquo;</div>
            <p
              key={active}
              className="font-inter text-base md:text-lg text-ink-light leading-relaxed italic"
              style={{ animation: "fadeIn 0.5s ease forwards" }}
            >
              {t.quote}
            </p>
            <div className="mt-8">
              <p className="font-montserrat font-700 text-sm text-ink-offwhite">{t.name}</p>
              <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-gold mt-1">
                {t.title}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 border border-ink-border hover:border-gold text-ink-gray hover:text-gold transition-all duration-300 flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 h-[2px] ${
                    i === active ? "w-8 bg-gold" : "w-4 bg-ink-border"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-ink-border hover:border-gold text-ink-gray hover:text-gold transition-all duration-300 flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
