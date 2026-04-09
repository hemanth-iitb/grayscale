import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AwardsStrip from "@/components/sections/AwardsStrip";
import Philosophy from "@/components/sections/Philosophy";
import StatsRow from "@/components/sections/StatsRow";
import PhotoGrid from "@/components/sections/PhotoGrid";
import FilmsGrid from "@/components/sections/FilmsGrid";
import StoriesPreview from "@/components/sections/StoriesPreview";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Grayscale — Every Shade of Your Story",
  description:
    "World-class wedding & portrait photography. Based in Hyderabad, shooting across the globe. Ranked among the top wedding photographers in the world.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AwardsStrip />
        <Philosophy />
        <StatsRow />
        <PhotoGrid />
        <FilmsGrid />
        <StoriesPreview />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
