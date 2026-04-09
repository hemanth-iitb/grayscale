import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  speed?: "slow" | "normal" | "fast";
  separator?: string;
  className?: string;
  itemClassName?: string;
}

const speedMap = {
  slow: "animate-[marquee_40s_linear_infinite]",
  normal: "animate-marquee",
  fast: "animate-[marquee_18s_linear_infinite]",
};

export default function Marquee({
  items,
  speed = "normal",
  separator = "✦",
  className,
  itemClassName,
}: MarqueeProps) {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className={cn("overflow-hidden flex", className)}>
      <div className={cn("flex gap-10 whitespace-nowrap shrink-0 will-change-transform", speedMap[speed])}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={cn(
              "flex items-center gap-4 font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-ink-gray",
              itemClassName
            )}
          >
            <span className="text-gold text-base">{separator}</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
