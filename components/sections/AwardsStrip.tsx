import MarqueeStrip from "@/components/shared/Marquee";

const awardItems = [
  "Fearless Photographers · Top 10 World",
  "ISPWP · Top 25 Global",
  "Junebug Weddings · Best of the Best",
  "Wezoree · Top 20 Indian Weddings Worldwide",
  "NDTV Featured",
  "Hindustan Times Featured",
  "fotografi-cameramani · Judge",
];

export default function AwardsStrip() {
  return (
    <section className="bg-ink-dark border-y border-ink-border py-5 overflow-hidden">
      <MarqueeStrip items={awardItems} speed="normal" />
    </section>
  );
}
