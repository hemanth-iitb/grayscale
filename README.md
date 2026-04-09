# Grayscale — Photography Studio Website

> *Every shade of your story.*

A world-class wedding & portrait photography studio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**. Cinematic, minimal, emotionally rich. Inspired by [shutterink.in](https://shutterink.in).

---

## Quick Start

### 1. Scaffold

```bash
npx create-next-app@latest grayscale \
  --typescript --tailwind --app --no-src-dir --no-eslint
cd grayscale
```

### 2. Install dependencies

```bash
npm install framer-motion lucide-react clsx tailwind-merge \
  class-variance-authority @radix-ui/react-dialog \
  @radix-ui/react-slot @radix-ui/react-navigation-menu
```

### 3. Copy files

```bash
tar -xzf grayscale-website.tar.gz --strip-components=1
```

### 4. Environment variables

```bash
cp .env.example .env.local
# Fill in your values
```

### 5. Run

```bash
npm run dev   # http://localhost:3000
npm run build # Production build
```

---

## Project Structure

```
grayscale/
├── app/
│   ├── layout.tsx              Root layout, JSON-LD, PageTransition
│   ├── page.tsx                Homepage
│   ├── loading.tsx             Global loading skeleton
│   ├── not-found.tsx           Custom 404
│   ├── sitemap.ts              Auto XML sitemap
│   ├── robots.ts               robots.txt
│   ├── photography/page.tsx    Filterable gallery + lightbox
│   ├── films/page.tsx          Films + YouTube modal
│   ├── stories/
│   │   ├── page.tsx            Blog index
│   │   └── [slug]/page.tsx     Editorial story page
│   ├── about/page.tsx          About + awards
│   ├── contact/page.tsx        Contact form + API
│   └── api/contact/route.ts    POST handler
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   ├── sections/
│   │   ├── Hero.tsx            Slideshow hero
│   │   ├── AwardsStrip.tsx     Marquee strip
│   │   ├── Philosophy.tsx      Belief section
│   │   ├── StatsRow.tsx        Animated count-up stats
│   │   ├── PhotoGrid.tsx       Masonry grid
│   │   ├── FilmsGrid.tsx       Film cards
│   │   ├── StoriesPreview.tsx  Blog preview
│   │   ├── Testimonials.tsx    Carousel
│   │   └── CtaBanner.tsx       Full-width CTA
│   └── shared/
│       ├── SectionHeading.tsx
│       ├── ScrollReveal.tsx
│       ├── BookingForm.tsx
│       ├── ImageCard.tsx
│       ├── VideoModal.tsx
│       └── Marquee.tsx
│
├── lib/
│   ├── utils.ts
│   ├── data.ts
│   └── useCountUp.ts
│
├── styles/globals.css
├── .env.example
├── vercel.json
└── tailwind.config.ts
```

---

## Customise

**Brand colour** — change `gold.DEFAULT` in `tailwind.config.ts`

**Content** — edit `lib/data.ts` (photos, films, stories, testimonials, awards)

**Contact email** — in `app/api/contact/route.ts`, plug in Resend / Nodemailer / Supabase

**Deploy** — `npx vercel` or push to GitHub and connect on vercel.com

---

## SEO

- Per-page metadata (title, description, OpenGraph, Twitter)
- `/sitemap.xml` auto-generated
- `/robots.txt` auto-generated
- JSON-LD `PhotographyBusiness` structured data
- Security headers via `vercel.json`

---

*Built with obsessive attention to craft.*
