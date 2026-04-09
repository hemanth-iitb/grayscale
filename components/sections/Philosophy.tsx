import ScrollReveal from "@/components/shared/ScrollReveal";

export default function Philosophy() {
  return (
    <section className="py-32 border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — large quote */}
          <ScrollReveal>
            <p className="font-montserrat text-xs font-600 tracking-[0.3em] uppercase text-gold mb-8">
              Our Belief
            </p>
            <h2 className="font-montserrat font-black text-4xl md:text-5xl lg:text-6xl text-ink-offwhite leading-tight">
              We see love
              <br />
              <span className="italic font-light text-gold">everywhere.</span>
            </h2>
            <div className="mt-10 w-12 h-[2px] bg-gold" />
          </ScrollReveal>

          {/* Right — editorial text */}
          <ScrollReveal delay={200}>
            <div className="space-y-6 text-ink-gray font-inter text-base leading-relaxed">
              <p>
                Weddings are once in a lifetime. Every single one deserves to be documented
                with the same obsessive care, the same hunger for light, the same reverence
                for the human beings at the centre of it all.
              </p>
              <p>
                We are not vendors. We move through your celebration like trusted family —
                invisible when we need to be, present when it matters. Our work is a fine
                balance of documentary honesty and painterly portraiture, always chasing the
                frame that will still stop you cold twenty years from now.
              </p>
              <p>
                This is why we&apos;ve been named among the world&apos;s finest. Not for technical
                perfection — but for the feeling inside the frame.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-6 text-sm font-montserrat tracking-[0.15em] uppercase">
              <div className="flex items-center gap-3 text-ink-gray">
                <span className="text-gold text-xl">✦</span>
                Photo Journalistic
              </div>
              <div className="flex items-center gap-3 text-ink-gray">
                <span className="text-gold text-xl">✦</span>
                Fine Art Portraits
              </div>
              <div className="flex items-center gap-3 text-ink-gray">
                <span className="text-gold text-xl">✦</span>
                Cinematic Films
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
