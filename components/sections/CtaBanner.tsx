import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function CtaBanner() {
  return (
    <section className="relative py-40 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1920&q=80"
        alt="Wedding photography"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-ink-black/75" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <p className="font-montserrat text-xs font-600 tracking-[0.4em] uppercase text-gold mb-6">
            Your date, your story
          </p>
          <h2 className="font-montserrat font-black text-4xl md:text-6xl text-ink-offwhite leading-tight">
            Let&apos;s create something
            <br />
            <span className="italic font-light text-gold">extraordinary.</span>
          </h2>
          <p className="mt-6 text-ink-gray font-inter text-base leading-relaxed">
            We take on a limited number of weddings each year to give every couple our full attention.
            If your date is available, let&apos;s talk.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-10 py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300"
            >
              Check Your Date
            </Link>
            <Link
              href="/stories"
              className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-10 py-4 border border-ink-offwhite/30 text-ink-offwhite hover:border-gold hover:text-gold transition-all duration-300"
            >
              View Our Stories
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
