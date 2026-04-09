import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="font-montserrat text-xs font-600 tracking-[0.3em] uppercase text-gold mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="font-montserrat font-black text-4xl md:text-5xl text-ink-offwhite leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-ink-gray font-inter text-base leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
