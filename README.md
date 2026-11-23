# Radiant Energy Systems Ltd — Website

Next.js 14 (App Router) · TypeScript · Tailwind CSS 3.4

## Getting started
    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000

## Images
Placeholder SVGs are generated in `public/images/`. Replace them with the real
visuals from the brief (same filenames, or update the paths in
`src/data/projects.ts` and `src/app/page.tsx`):
- home-hero.svg            — homepage banner
- radiant-parks.svg        — Radiant Parks concept
- chargerezq.svg           — ChargeRezQ container concept
- chargerezq-carport.svg   — Carport concept
EnergyHub, Odo-Egiri and the leadership portrait render dashed placeholders.

## Placeholders to replace before launch
Search the repo for `[` – all items are kept verbatim from the brief:
- src/data/site.ts           → address, email, telephone, LinkedIn, jurisdiction, company number
- src/data/projects.ts       → Odo-Egiri stage / capacity / programme; TBC ratings
- src/data/partnerships.ts   → investor materials note
- src/data/insights.ts       → Odo-Egiri article content
- src/app/about/page.tsx     → China scope of activity, portrait
- src/app/_legal.tsx         → privacy, cookies and terms copy

## Enquiry form
POST /api/enquiry validates input, drops honeypot submissions, and either
emails via Resend (if RESEND_API_KEY + ENQUIRY_TO_EMAIL are set) or logs to
the server console. Partnership CTAs deep-link with `?type=` to pre-select
the enquiry type.
