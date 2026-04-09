"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || menuOpen
            ? "bg-ink-black/95 backdrop-blur-md border-b border-ink-border py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-montserrat font-black text-xl tracking-[0.15em] text-ink-offwhite uppercase hover:text-gold transition-colors duration-300"
          >
            Grayscale
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-montserrat text-xs font-600 tracking-[0.12em] uppercase transition-colors duration-300 gold-underline",
                  pathname === link.href
                    ? "text-gold"
                    : "text-ink-gray hover:text-ink-offwhite"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="font-montserrat text-xs font-700 tracking-[0.15em] uppercase px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-ink-black transition-all duration-300"
            >
              Book a Date
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-ink-offwhite hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink-black flex flex-col items-center justify-center transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-montserrat text-3xl font-black tracking-[0.1em] uppercase transition-colors duration-300",
                pathname === link.href ? "text-gold" : "text-ink-offwhite hover:text-gold",
                menuOpen ? "animate-fade-up" : ""
              )}
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-ink-black transition-all duration-300"
          >
            Book a Date
          </Link>
        </div>
      </div>
    </>
  );
}
