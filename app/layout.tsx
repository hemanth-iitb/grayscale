import type { Metadata } from "next";
import "@/styles/globals.css";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Grayscale — Every Shade of Your Story",
    template: "%s | Grayscale Photography",
  },
  description:
    "Grayscale is a world-class wedding & portrait photography studio based in Hyderabad, India. Ranked among the top wedding photographers in the world.",
  keywords: [
    "wedding photographer India",
    "best wedding photographer Hyderabad",
    "destination wedding photography",
    "wedding cinematography India",
    "luxury wedding photographer",
  ],
  authors: [{ name: "Grayscale Photography" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://grayscale.studio",
    siteName: "Grayscale",
    title: "Grayscale — Every Shade of Your Story",
    description:
      "World-class wedding & portrait photography. Based in Hyderabad, shooting across the globe.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Grayscale Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grayscale — Every Shade of Your Story",
    description: "World-class wedding photography from Hyderabad, India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "PhotographyBusiness",
              name: "Grayscale Photography",
              description: "World-class wedding & portrait photography studio based in Hyderabad, India.",
              url: "https://grayscale.studio",
              telephone: "+91-98765-43210",
              email: "hello@grayscale.studio",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                addressCountry: "IN",
              },
              sameAs: [
                "https://instagram.com/grayscale.studio",
                "https://youtube.com/@grayscale",
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5",
                reviewCount: "500",
              },
            }),
          }}
        />
      </head>
      <body className="bg-ink-black text-ink-offwhite font-inter antialiased overflow-x-hidden">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
