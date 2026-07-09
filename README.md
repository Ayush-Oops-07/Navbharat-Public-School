# Navbharat Public School — Website

A premium, production-ready marketing website for **Navbharat Public School**,
a CBSE-affiliated school (Nursery–Class 8) in Sukulwan Bajar, Gopalganj, Bihar.

Live focus: cinematic hero, an animated "Learning Journey" academics section,
founder-led leadership spotlight, WhatsApp-first admissions, and complete SEO —
built to feel handcrafted, not templated.

---

## Overview

| | |
|---|---|
| **Type** | Single-page school marketing site (with room for more routes) |
| **Status** | Production-ready |
| **Primary CTA** | WhatsApp — enquiry form, admissions banner, and floating button all deep-link straight into WhatsApp with a pre-filled message |
| **Design language** | Navy (`#0B2E63`) · Marigold gold (`#F2B705`) · Paper white, Sora (display) + Inter (body) |

### Section-by-section

1. **Hero** — full-bleed looping campus video with image fallback/poster, cinematic slow-zoom, staged entrance animation
2. **About** — school overview, credentials checklist, animated stats
3. **Academics — "The Learning Journey"** — an animated, scroll-linked vertical path from Nursery through Class 8, alternating glass-style cards with icon nodes
4. **Why Choose Us** — six feature cards with hover glow/lift
5. **Facilities** — photographed facilities (classrooms, computer lab, science lab, library, sports, transport) with icon badges
6. **Leadership** — a founders' spotlight (3 founders, elevated treatment) plus a staff grid
7. **Gallery** — bento-style masonry grid, lightbox with keyboard navigation, lazy-loaded images
8. **Admissions CTA** — glass panel banner with Enquire / WhatsApp / Call actions
9. **Contact** — address, phone, WhatsApp, email, embedded map, and a WhatsApp-powered enquiry form
10. **Footer** — quick links, contact info, YouTube + WhatsApp, and a signature credit card

---

## Tech Stack

- **[Next.js 16](https://nextjs.org/)** (App Router, TypeScript)
- **[Tailwind CSS v4](https://tailwindcss.com/)** — design tokens defined directly in `app/globals.css`
- **[Framer Motion](https://www.framer.com/motion/)** — scroll reveals, hero entrance, scroll-linked academics path, lightbox transitions
- **[Lucide React](https://lucide.dev/)** — icon set
- **[@fontsource](https://fontsource.org/)** (Sora + Inter) — self-hosted fonts, zero external font requests
- No unnecessary libraries — every dependency above is actively used

---

## Folder Structure

```
navbharat-school/
├── app/
│   ├── layout.tsx           # Root layout: metadata, JSON-LD, GA, WhatsApp button
│   ├── page.tsx             # Homepage — composes all sections
│   ├── globals.css          # Design tokens (colors, fonts), base styles
│   ├── sitemap.ts           # Dynamic sitemap.xml
│   └── robots.ts            # Dynamic robots.txt
├── components/
│   ├── sections/            # One component per homepage section
│   ├── layout/               # Navbar, Footer
│   ├── gallery/              # Masonry grid + accessible lightbox
│   ├── ui/                  # Shared primitives (Button, Container, ScrollReveal, ...)
│   └── analytics/           # Google Analytics (toggleable via env var)
├── lib/
│   ├── data/                 # ALL editable content lives here (see below)
│   └── utils.ts
├── types/
│   └── index.ts              # Shared TypeScript interfaces
├── public/
│   ├── logo.jpeg
│   ├── hero/                 # hero.mp4 + hero-poster.jpg
│   ├── facilities/, gallery/, staff/
├── .env.example               # GA + Search Console config template
└── README.md
```

---

## Installation

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev       # http://localhost:3000
```

```bash
npm run build     # production build
npm run start     # serve the production build locally
```

---

## Editing Content

Everything text-based — stats, staff, founders, facilities, gallery captions,
contact details — lives in `lib/data/*.ts`. Edit those files; no component
code needs to change for routine content updates.

| File | Controls |
|---|---|
| `lib/data/school.ts` | Name, motto, address, phone, WhatsApp number, email, map, YouTube link, homepage stats |
| `lib/data/academics.ts` | The 5 stages shown in the Learning Journey |
| `lib/data/leadership.ts` | `founders` (spotlight) and `leadership` (staff grid) |
| `lib/data/facilities.ts` | Facility cards (image optional — falls back to an icon tile) |
| `lib/data/gallery.ts` | Gallery images + real width/height (needed for masonry) |
| `lib/data/whyChooseUs.ts` | "Why Choose Us" feature cards |

### Hero video
`public/hero/hero.mp4` + `public/hero/hero-poster.jpg`. To replace: drop in a
new source video and re-run something like:
```bash
ffmpeg -i input.mp4 -t 14 -vf "scale=960:-2" -an -c:v libx264 -crf 26 -movflags +faststart public/hero/hero.mp4
ffmpeg -ss 2 -i public/hero/hero.mp4 -frames:v 1 -vf "scale=960:-2" public/hero/hero-poster.jpg
```
Keep clips short (12–15s) and under ~2MB for good load performance.

### Contact form
Sends enquiries straight to the school's WhatsApp via a `wa.me` deep link —
no backend, no email service, nothing to sign up for. The visitor's WhatsApp
opens pre-filled with their name/phone/email/message; they tap Send.

---

## SEO

- Full metadata: title template, description, keywords, canonical URL
- Open Graph + Twitter Card images
- `School` Schema.org JSON-LD (address, phone, email, founding date, YouTube `sameAs`)
- Dynamic `sitemap.xml` and `robots.txt`
- Semantic HTML (`nav`, `main`, `footer`, one `h1`, structured `h2`s), skip-to-content link
- Every image has descriptive, real `alt` text

**Before going live:** replace the placeholder `siteUrl` in `app/layout.tsx`,
`app/sitemap.ts`, and `app/robots.ts` with your real production domain.

---

## Google Analytics & Search Console

Both are optional and pre-wired — just add the values to your environment,
nothing in the code needs to change:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-code
```

- **GA4**: `components/analytics/GoogleAnalytics.tsx` renders nothing if the
  env var is unset — safe to leave in place always.
- **Search Console**: the verification code is injected into `<head>` via
  Next.js's built-in `metadata.verification.google` — use the "HTML tag"
  method in Search Console and paste just the `content` value.

---

## Performance & Accessibility

- Below-the-fold, JS-heavier sections (Academics' scroll-linked motion,
  Gallery's masonry + lightbox) are code-split via `next/dynamic`
- All images use `next/image`; hero video is a compressed, muted, `faststart` MP4
- The hero `<h1>` (the page's Largest Contentful Paint element) intentionally
  never animates opacity — only position — so it paints immediately instead
  of waiting on JS
- `prefers-reduced-motion` is respected globally
- Lighthouse (production build): **Accessibility 100 · Best Practices 100 · SEO 100**
- Lighthouse Performance will vary with your hosting/CDN — a full-bleed
  autoplay video hero is an inherent trade-off against a text-only hero;
  real-world (non-throttled) load times are meaningfully faster than
  synthetic lab scores suggest

---

## Notice & Circular System

A self-service admin panel lets school staff publish notices/circulars
without ever touching code:

```
Login at /nps-admin  →  Add Notice (PDF + details)  →  Publish  →  Live on the site
```

- **Public pages:** homepage shows the latest 5 notices; `/notices` lists
  everything with search-by-title
- **Every notice card** offers both **Read** (opens the PDF in a new tab) and
  **Download** (forces a real download via a small proxy route) — visitors
  choose, nothing is forced
- **Admin (`/nps-admin`):** single admin account (Supabase Auth, no
  sign-up), simple sidebar (Dashboard / Notices / Logout), add/edit/delete,
  publish/unpublish toggle
- Built on **Supabase's free plan** — Postgres + Auth + Storage

**First-time setup takes about 10 minutes — see [`SETUP-NOTICES.md`](./SETUP-NOTICES.md).**
Until Supabase is configured, the notices section/page simply doesn't
render — the rest of the site works normally either way.

---

## Deployment

Recommended: **[Vercel](https://vercel.com)** (built by the Next.js team, free tier is ample for a school site).

1. Push this repo to GitHub
2. Vercel → New Project → import the repo → Deploy
3. Add `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see
   `SETUP-NOTICES.md`) and, optionally, `NEXT_PUBLIC_GA_MEASUREMENT_ID` /
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
   under Project Settings → Environment Variables if you have them
4. Point your domain at the Vercel project, then update `siteUrl` as noted above

---

## Credits

Designed & Developed by **[AKA AI Studio](https://aka-ai-studio-eygf.vercel.app/)**
