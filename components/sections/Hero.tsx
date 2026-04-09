"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1920&q=90",
  "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=90",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&q=90",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background slideshow */}
      {heroImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1500 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={src}
            alt="Grayscale wedding photography"
            fill
            className="object-cover scale-105"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black/70 via-ink-black/40 to-ink-black/90 z-10" />

      {/* Content */}
      <div
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s ease 0.3s, transform 1s ease 0.3s",
        }}
      >
        <p className="font-montserrat text-xs font-600 tracking-[0.4em] uppercase text-gold mb-6">
          Hyderabad · India · Worldwide
        </p>

        <h1 className="font-montserrat font-black text-5xl md:text-7xl lg:text-8xl text-ink-offwhite leading-[1.0] tracking-tight max-w-5xl">
          Every shade of
          <br />
          <span className="italic font-light text-gold">your story.</span>
        </h1>

        <p className="mt-8 text-ink-light font-inter text-base md:text-lg max-w-lg leading-relaxed">
          We don&apos;t shoot weddings. We collect emotions, preserve legacies, and craft films you&apos;ll
          watch with your grandchildren.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 items-center">
          <Link
            href="/photography"
            className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300"
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-4 border border-ink-offwhite/40 text-ink-offwhite hover:border-gold hover:text-gold transition-all duration-300"
          >
            Book a Consultation
          </Link>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300"
              aria-label={`Go to slide ${i + 1}`}
            >
              <div
                className={`h-[2px] transition-all duration-300 ${
                  i === current ? "w-8 bg-gold" : "w-4 bg-ink-gray"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-gray animate-bounce">
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}
