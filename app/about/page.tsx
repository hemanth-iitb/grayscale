import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { awards, stats } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Grayscale",
  description: "The story behind Grayscale — our philosophy, our team, and why we do what we do.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-28 items-start">
            <ScrollReveal>
              <p className="font-montserrat text-xs font-600 tracking-[0.4em] uppercase text-gold mb-6">
                About Grayscale
              </p>
              <h1 className="font-montserrat font-black text-5xl md:text-6xl text-ink-offwhite leading-tight">
                We photograph
                <br />
                <span className="italic font-light text-gold">what matters most.</span>
              </h1>
              <div className="mt-10 w-12 h-[2px] bg-gold" />
              <div className="mt-10 space-y-5 text-ink-gray font-inter text-base leading-relaxed">
                <p>
                  Grayscale was founded on a simple, stubborn belief: that the best wedding
                  photography doesn&apos;t look like wedding photography. It looks like life — messy,
                  electric, tender, unrepeatable life — caught in the act of being extraordinary.
                </p>
                <p>
                  Based in Hyderabad and shooting across India and the globe, we are a boutique
                  studio that takes on a limited number of weddings each year. Not because we&apos;re
                  precious about it — but because every couple deserves our full attention, full
                  presence, and best work.
                </p>
                <p>
                  Over twelve years and five hundred weddings, we&apos;ve learned that the most important
                  thing we bring to a wedding isn&apos;t a camera — it&apos;s trust. Every frame begins with it.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80"
                  alt="Grayscale team at work"
                  width={700}
                  height={900}
                  className="w-full object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-ink-dark border border-ink-border p-6 max-w-xs">
                  <p className="font-montserrat font-black text-3xl text-gold">12+</p>
                  <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-ink-gray mt-1">
                    Years of Craft
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Stats */}
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ink-border mb-28">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-ink-black p-8 text-center">
                  <p className="font-montserrat font-black text-4xl text-gold">{stat.value}</p>
                  <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-ink-gray mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Philosophy */}
          <ScrollReveal>
            <div className="mb-28">
              <SectionHeading
                eyebrow="Philosophy"
                title="How we see the world."
                align="center"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-border mt-10">
                {[
                  {
                    icon: "◎",
                    title: "Photo Journalistic",
                    body: "We document with honesty. We don't manufacture moments — we recognise them faster than anyone else in the room.",
                  },
                  {
                    icon: "△",
                    title: "Fine Art Portraits",
                    body: "Every portrait is an act of collaboration. We work with light and landscape to create images that will outlive trends.",
                  },
                  {
                    icon: "◇",
                    title: "Cinematic Films",
                    body: "Our films are built in the edit. We find the music, the pacing, the quiet moments that make you stop breathing.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-ink-dark p-10">
                    <p className="text-gold text-2xl mb-5 font-montserrat">{item.icon}</p>
                    <h3 className="font-montserrat font-700 text-sm tracking-[0.15em] uppercase text-ink-offwhite mb-4">
                      {item.title}
                    </h3>
                    <p className="text-ink-gray font-inter text-sm leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Awards */}
          <ScrollReveal>
            <SectionHeading
              eyebrow="Recognition"
              title="Awards & Honours."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {awards.map((award, i) => (
                <div
                  key={i}
                  className="border border-ink-border p-6 hover:border-gold transition-colors duration-300"
                >
                  <p className="font-montserrat font-800 text-sm text-ink-offwhite">{award.name}</p>
                  <p className="font-montserrat text-xs tracking-[0.15em] uppercase text-gold mt-1">
                    {award.rank}
                  </p>
                  <p className="font-montserrat text-xs text-ink-muted mt-3">{award.year}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal>
            <div className="mt-24 bg-ink-dark border border-ink-border p-12 md:p-16 text-center">
              <h2 className="font-montserrat font-black text-3xl text-ink-offwhite">
                Want to know if we&apos;re the right fit?
              </h2>
              <p className="mt-4 text-ink-gray font-inter text-base max-w-xl mx-auto">
                We&apos;d love to hear about your wedding. Tell us your date, your vision, and what
                matters most to you. Let&apos;s find out if we were meant to work together.
              </p>
              <Link
                href="/contact"
                className="inline-block mt-8 font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-10 py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
