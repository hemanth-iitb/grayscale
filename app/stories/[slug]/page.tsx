import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { stories, photos } from "@/lib/data";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = stories.find((s) => s.slug === params.slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
  };
}

export default function StoryPage({ params }: Props) {
  const story = stories.find((s) => s.slug === params.slug);
  if (!story) notFound();

  // Use some photos as editorial images
  const editorialPhotos = photos.slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero */}
        <div className="relative h-[70vh] overflow-hidden">
          <Image
            src={story.coverImage}
            alt={story.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-black/50 via-transparent to-ink-black" />
          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-16">
            <div className="flex gap-2 mb-4 flex-wrap">
              {story.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-montserrat text-[10px] font-600 tracking-[0.2em] uppercase text-gold border border-gold/40 px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="font-montserrat font-black text-4xl md:text-6xl text-ink-offwhite max-w-3xl leading-tight">
              {story.title}
            </h1>
            <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-gold mt-4">
              {story.location} · {story.date}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          {/* Back link */}
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-ink-gray hover:text-gold transition-colors mb-16"
          >
            <ArrowLeft size={14} /> All Stories
          </Link>

          {/* Intro text */}
          <div className="max-w-2xl mb-20">
            <ScrollReveal>
              <p className="font-inter text-lg text-ink-light leading-relaxed italic mb-6">
                {story.excerpt}
              </p>
              <p className="font-inter text-base text-ink-gray leading-relaxed">
                Some weddings stay with you. Not because of the grand gestures or the spectacular
                venues — though those are never unwelcome — but because of the way two people look
                at each other when they think no one is watching. That&apos;s the moment we live for.
                That&apos;s the frame we&apos;re always hunting.
              </p>
            </ScrollReveal>
          </div>

          {/* Photo grid — editorial layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <ScrollReveal>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={editorialPhotos[0].src}
                  alt="Wedding moment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="grid grid-rows-2 gap-4 h-full">
                <div className="relative overflow-hidden">
                  <Image
                    src={editorialPhotos[1].src}
                    alt="Wedding detail"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="relative overflow-hidden">
                  <Image
                    src={editorialPhotos[2].src}
                    alt="Wedding portrait"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Pull quote */}
          <ScrollReveal>
            <div className="py-16 text-center border-y border-ink-border my-12">
              <p className="font-montserrat font-black text-2xl md:text-4xl text-ink-offwhite max-w-3xl mx-auto leading-tight italic">
                &ldquo;We didn&apos;t just want photos. We wanted to feel the day again
                every time we opened the album.&rdquo;
              </p>
              <p className="mt-6 font-montserrat text-xs tracking-[0.3em] uppercase text-gold">
                — The Couple
              </p>
            </div>
          </ScrollReveal>

          {/* More photos */}
          <div className="grid grid-cols-3 gap-3 mb-20">
            {editorialPhotos.slice(3, 6).map((photo, i) => (
              <ScrollReveal key={photo.id} delay={i * 80}>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 33vw, 25vw"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Next story link */}
          <ScrollReveal>
            <div className="border-t border-ink-border pt-16 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="font-montserrat text-xs font-600 tracking-[0.3em] uppercase text-ink-gray">
                Continue Reading
              </p>
              <Link
                href="/stories"
                className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-ink-black transition-all duration-300"
              >
                All Stories
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
