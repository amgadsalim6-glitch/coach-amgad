# COACH AMGAD — Online Fitness Coaching Website

Static, bilingual (English LTR / Arabic RTL) online bodybuilding & fitness coaching website built with React, TypeScript, Vite, Tailwind CSS, Motion (`motion/react`), and Lucide React. Configured for zero-backend static hosting on **Cloudflare Pages** or **Cloudflare Workers Static Assets**.

---

## Folder Structure

```text
public/
  _headers
  _redirects
  favicon.svg
  images/
    hero/               # Hero photos
    coach/              # Additional coach photos if needed
    transformations/    # Client transformation photos
    whatsapp-reviews/   # WhatsApp review screenshot images
    general/            # General visual assets
src/
  components/           # BrandLogo, LanguageSwitcher, LightboxModal, LocationIntro, Reveal, TermsModal
  data/                 # contact.ts, faq.ts, packages.ts, siteContent.ts, statistics.ts, testimonials.ts, transformations.ts
  hooks/                # useLanguage.ts, useTermsGate.ts
  i18n/                 # en.ts, ar.ts, index.ts
  sections/             # Navbar, HeroSection, StatisticsSection, MotivationalMarquee, TransformationsSection, TestimonialsSection, PackagesSection, FinalCtaSection, FaqSection, Footer
  types/                # coaching.ts
  utils/                # whatsapp.ts, logic.test.ts, typewriter.ts
  App.tsx
  index.css
  main.tsx
wrangler.jsonc          # Cloudflare Workers Static Assets configuration
```

---

## Content Management Guide

### 1. Replace Your Hero Photos
- Update `HERO_BACKGROUND_IMAGES` in `src/data/siteContent.ts` with paths under `public/assets/aistudio/` or `public/images/hero/`.
- Tablet and laptop screens display both photos side-by-side, while mobile crossfades cleanly between them.

### 2. Add Client Transformation Photos (Photos Only)
1. Place transformation photos inside `public/images/transformations/` (e.g. `client-01.jpg`).
2. Open `src/data/transformations.ts`, set `isPlaceholder: false`, and update `src` to `'/images/transformations/client-01.jpg'`.

### 3. Add WhatsApp Review Screenshots
1. Place WhatsApp review screenshot images inside `public/images/whatsapp-reviews/` (e.g. `review-01.png`).
2. Open `src/data/testimonials.ts`, set `isPlaceholder: false`, update `filename: 'review-01.png'`, and optionally set `caption` (`en` / `ar`).

### 4. Update Package Prices & Benefits
- Open `src/data/packages.ts` to edit `priceEgp`, `duration`, and `features` (`en` / `ar`) for **BASIC**, **PRO**, and **VIP**.

### 5. Edit Statistics, FAQ, Marquee & Copy
- Statistics strip: `src/data/statistics.ts`
- FAQ accordion: `src/data/faq.ts`
- Motivational marquee phrases & Terms text: `src/data/siteContent.ts`
- UI headings & buttons: `src/i18n/en.ts` and `src/i18n/ar.ts`

### 6. Configure WhatsApp & Social Links
- Open `src/data/contact.ts` and update `whatsappPhoneRaw` (country code + digits without `+` or spaces), `instagramUrl`, `tiktokUrl`, and `facebookUrl`.

---

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

---

## Deploying to Cloudflare

### Cloudflare Pages (GitHub Integration)
1. Push this repository to GitHub.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and use:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Cloudflare Workers Static Assets (`wrangler.jsonc`)
```bash
npm run build
npx wrangler deploy
```
