import Link from "next/link";
import { Instagram, Youtube, Mail, Phone } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink-dark border-t border-ink-border">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Brand */}
          <div>
            <p className="font-montserrat font-black text-2xl tracking-[0.2em] uppercase text-ink-offwhite mb-4">
              Grayscale
            </p>
            <p className="text-ink-gray text-sm leading-relaxed mb-6 font-inter">
              Every shade of your story. Based in Hyderabad, shooting across the globe.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-gray hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-gray hover:text-gold transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="mailto:hello@grayscale.studio"
                className="text-ink-gray hover:text-gold transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="tel:+919876543210"
                className="text-ink-gray hover:text-gold transition-colors"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase text-gold mb-6">
              Navigate
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-ink-gray hover:text-ink-offwhite transition-colors text-sm font-inter"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase text-gold mb-6">
              Get in Touch
            </p>
            <div className="flex flex-col gap-3 text-sm text-ink-gray font-inter">
              <a
                href="tel:+919876543210"
                className="hover:text-ink-offwhite transition-colors"
              >
                +91 98765 43210
              </a>
              <a
                href="mailto:hello@grayscale.studio"
                className="hover:text-ink-offwhite transition-colors"
              >
                hello@grayscale.studio
              </a>
              <p className="text-ink-muted">Hyderabad, India</p>
            </div>
            <Link
              href="/contact"
              className="inline-block mt-8 font-montserrat text-xs font-700 tracking-[0.15em] uppercase px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-ink-black transition-all duration-300"
            >
              Book a Consultation
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ink-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ink-muted text-xs font-inter">
            © {new Date().getFullYear()} Grayscale Photography. All rights reserved.
          </p>
          <p className="text-ink-muted text-xs font-inter">
            Crafted with intention · Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  );
}
