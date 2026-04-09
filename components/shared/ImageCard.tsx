import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ImageCardProps {
  src: string;
  alt: string;
  href?: string;
  category?: string;
  location?: string;
  title?: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "video";
  className?: string;
  onClick?: () => void;
}

const aspectMap = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/10]",
  video: "aspect-video",
};

export default function ImageCard({
  src,
  alt,
  href,
  category,
  location,
  title,
  aspectRatio = "portrait",
  className,
  onClick,
}: ImageCardProps) {
  const content = (
    <div
      className={cn(
        "relative overflow-hidden group cursor-pointer",
        aspectMap[aspectRatio],
        className
      )}
      onClick={onClick}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Info overlay */}
      {(category || location || title) && (
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
          {category && (
            <p className="font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-gold">
              {category}
            </p>
          )}
          {title && (
            <p className="font-montserrat font-700 text-sm text-ink-offwhite mt-1">{title}</p>
          )}
          {location && (
            <p className="font-montserrat text-xs text-ink-light mt-0.5">{location}</p>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
