# Ambientz MCR

Demo website for **Ambientz MCR** — a Manchester premium car customisation studio (ambient lighting, starlight roofs, wireless CarPlay, ghost immobilisers, dash cameras).

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Stripe** for the booking deposit.

---

## Stack

| Layer       | Tool                 |
| ----------- | -------------------- |
| Framework   | Next.js 14 + React 18 |
| Language    | TypeScript           |
| Styling     | Tailwind CSS         |
| Payments    | Stripe Checkout      |
| Hosting     | Vercel (recommended) |

---

## Pages

- `/` — Home: hero (with starlight animation), services, gallery preview, finance banner, testimonials, CTA
- `/services` — Detailed breakdown of all 5 services with pricing
- `/gallery` — Filterable install gallery (placeholder tiles ready to be swapped for real photos)
- `/book` — 4-step booking form (service → vehicle → date → details) → Stripe deposit
- `/book/success` — Post-payment confirmation
- `/api/checkout` — Stripe checkout session endpoint

---

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and add your Stripe test key
cp .env.example .env.local
# edit .env.local and paste your STRIPE_SECRET_KEY (starts with sk_test_…)

# 3. Start the dev server
npm run dev
```

Open http://localhost:3000

> **Demo mode:** if `STRIPE_SECRET_KEY` is missing or still set to the placeholder, the booking flow skips Stripe and goes straight to the success page so you can demo the full UX without configuring Stripe first.

---

## Environment variables

Create a `.env.local` file in the project root:

```env
STRIPE_SECRET_KEY=sk_test_xxx_your_test_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Get test Stripe keys from <https://dashboard.stripe.com/test/apikeys>.

For production: use **live** keys (`sk_live_…`) and set `NEXT_PUBLIC_SITE_URL` to the deployed domain.

---

## Push to GitHub

From inside the project folder:

```bash
git init
git add .
git commit -m "Initial commit — Ambientz MCR demo"
git branch -M main

# Create the empty repo on github.com first (no README, no license)
git remote add origin git@github.com:<your-username>/ambientz-mcr.git
git push -u origin main
```

If you use HTTPS instead of SSH, swap the remote line for:

```bash
git remote add origin https://github.com/<your-username>/ambientz-mcr.git
```

---

## Deploy to Vercel

The fastest path:

1. Push to GitHub (above).
2. Go to <https://vercel.com/new> and import the repo.
3. Vercel auto-detects Next.js. Add environment variables:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your Vercel URL, e.g. `https://ambientz-mcr.vercel.app`)
4. Hit deploy.

Custom domain → Project Settings → Domains.

---

## What to swap before going live

- [ ] Replace placeholder gallery tiles in `app/gallery/page.tsx` and `components/GalleryPreview.tsx` with real install photos
- [ ] Update WhatsApp number in `components/Footer.tsx`, `components/CTA.tsx`, `app/services/page.tsx` (currently `+44 7000 000 000`)
- [ ] Update email in `components/Footer.tsx` (currently `bookings@ambientzmcr.com`)
- [ ] Add real testimonials in `components/Testimonials.tsx`
- [ ] Wire up the Payment Assist finance application link if needed
- [ ] Tune service pricing in `lib/services.ts`
- [ ] Add Open Graph image at `app/opengraph-image.png` for social previews

---

## Project structure

```
ambientz-mcr/
├── app/
│   ├── layout.tsx           # Root layout (fonts, nav, footer)
│   ├── page.tsx             # Home
│   ├── globals.css          # Tailwind + custom utilities
│   ├── services/page.tsx
│   ├── gallery/page.tsx
│   ├── book/
│   │   ├── page.tsx
│   │   └── success/page.tsx
│   └── api/checkout/route.ts # Stripe session creator
├── components/
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── Hero.tsx
│   ├── Starlight.tsx        # Animated starlight roof effect
│   ├── BrandBar.tsx
│   ├── ServicesGrid.tsx
│   ├── ServiceIcon.tsx
│   ├── GalleryPreview.tsx
│   ├── FinanceBanner.tsx
│   ├── Testimonials.tsx
│   ├── CTA.tsx
│   └── BookingForm.tsx      # Multi-step booking form
├── lib/
│   └── services.ts          # Single source of truth for service catalogue
├── .env.example
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

Built by Mohammed for Abuu @ Ambientz MCR.
