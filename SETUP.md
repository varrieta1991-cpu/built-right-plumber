# Built Right Plumber of Jupiter — Setup & Deployment Guide

## Project Overview

A production-grade, conversion-focused Next.js website for **Built Right Plumber of Jupiter** (Jupiter, FL).

Built with:
- **Next.js 14** (App Router)
- **Tailwind CSS**
- **TypeScript**
- **Lucide React** (icons)
- **Google Fonts**: Fraunces (display) + DM Sans (body)

---

## Run Locally

```bash
# 1. Navigate to the project folder
cd "Website Deisng"

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```
Follow the prompts. Vercel auto-detects Next.js — no configuration needed.

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a new GitHub repository
2. Go to [vercel.com](https://vercel.com) → "Add New Project"
3. Import the GitHub repo
4. Click **Deploy** — Vercel detects Next.js automatically
5. Live URL is generated instantly (e.g., `built-right-plumber.vercel.app`)

### Connecting a Custom Domain
After deployment:
1. Vercel Dashboard → Project → Settings → Domains
2. Add `builtrightplumber.com` (or whatever domain is purchased)
3. Update DNS records at the domain registrar as shown by Vercel

---

## Content to Swap Out

Search the codebase for `── SWAP:` comments — every placeholder is marked.

### Priority swaps:

| What | Where | File(s) |
|------|-------|---------|
| **Phone number** | `PHONE_NUMBER` / `PHONE_HREF` constants | `Header.tsx`, `Hero.tsx`, `EmergencyCTA.tsx`, `Contact.tsx`, `Footer.tsx`, `MobileCTA.tsx` |
| **Email address** | Commented out `// const EMAIL` | `Contact.tsx`, `Footer.tsx` |
| **Physical address** | Commented out address blocks | `Footer.tsx`, `app/page.tsx` (Schema) |
| **License number** | Footer bottom bar | `Footer.tsx` |
| **Social links** | Facebook, Instagram, Google Business hrefs | `Footer.tsx` |
| **Domain/URL** | `openGraph.url` and schema | `app/layout.tsx`, `app/page.tsx` |

### Adding a real hero photo:
In `components/Hero.tsx`, find the comment:
> *"Replace this entire div with a real `<Image>` component..."*

Replace the gradient background div with:
```tsx
import Image from "next/image";

// Inside the section, replace the gradient div:
<Image
  src="/hero-photo.jpg"          // Place photo in /public/hero-photo.jpg
  alt="Built Right Plumber team at work in Jupiter, FL"
  fill
  className="object-cover opacity-30"
  priority
/>
```

---

## File Structure

```
/
├── app/
│   ├── layout.tsx        — Root layout, fonts, metadata/SEO
│   ├── page.tsx          — Main page, imports all sections
│   └── globals.css       — Tailwind + custom CSS (animations, palette)
│
├── components/
│   ├── Header.tsx        — Sticky nav, mobile hamburger menu
│   ├── Hero.tsx          — Full-bleed hero, headline, CTAs, social proof
│   ├── TrustStrip.tsx    — Amber stat bar (Fast / 5★ / Local)
│   ├── WhyChooseUs.tsx   — 6-feature card grid
│   ├── Services.tsx      — 7 service cards on dark background
│   ├── Reviews.tsx       — Featured review + 5 review card grid
│   ├── ServiceArea.tsx   — Service area list, split layout
│   ├── EmergencyCTA.tsx  — Bold emergency call section
│   ├── Contact.tsx       — Split panel contact form
│   ├── Footer.tsx        — Full footer with links, areas, contact
│   ├── MobileCTA.tsx     — Sticky bottom call bar (mobile only)
│   └── ScrollReveal.tsx  — IntersectionObserver for scroll animations
│
├── package.json
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── postcss.config.js
```

---

## Design Notes

**Color palette** (defined as Tailwind theme extensions + CSS variables):
- `navy` `#0f1923` — primary dark
- `amber` `#c8902a` — brand accent / CTA color
- `cream` `#f8f3ec` — light section background

**Fonts** (loaded via `next/font/google`):
- **Fraunces** — warm optical serif for all headlines
- **DM Sans** — clean geometric sans for all body copy

**SEO**: Local Business schema markup is embedded in `page.tsx`.
Title + meta description can be edited in `app/layout.tsx`.

---

## Form Integration

The contact form currently has a simulated submission (shows success after 1.2s delay).

To wire up real submissions, in `Contact.tsx`:
1. **Formspree** (easiest): Create a free account at formspree.io, get your form ID, set `action={FORM_ACTION}` and `method="POST"` on the form
2. **Custom API route**: Create `app/api/contact/route.ts` and replace the `setTimeout` with a `fetch('/api/contact', ...)`
3. **Netlify Forms / other**: Add `netlify` or similar attributes per their docs
