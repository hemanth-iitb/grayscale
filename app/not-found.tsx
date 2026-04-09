import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          {/* Big 404 */}
          <p className="font-montserrat font-black text-[140px] md:text-[200px] leading-none text-ink-border select-none">
            404
          </p>

          <div className="-mt-8 relative z-10">
            <p className="font-montserrat text-xs font-600 tracking-[0.35em] uppercase text-gold mb-5">
              Page not found
            </p>
            <h1 className="font-montserrat font-black text-3xl md:text-4xl text-ink-offwhite">
              This frame is empty.
            </h1>
            <p className="mt-5 text-ink-gray font-inter text-base leading-relaxed max-w-sm mx-auto">
              The page you&apos;re looking for doesn&apos;t exist — but there&apos;s plenty
              worth seeing. Let&apos;s take you somewhere beautiful.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300"
              >
                Go Home
              </Link>
              <Link
                href="/photography"
                className="font-montserrat text-xs font-700 tracking-[0.2em] uppercase px-8 py-4 border border-ink-border text-ink-gray hover:border-gold hover:text-gold transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
