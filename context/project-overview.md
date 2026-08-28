# Erudia Landing — Project Overview

## Overview

`Erudia-landing` is the public marketing/conversion site for **Erudia**, a general-knowledge quiz
PWA for kids aged 6–11 (the app itself lives in the sibling repo `quizzly`). Static-ish Vue 3 SPA,
bilingual FR/EN via sub-path routing, no backend beyond two small serverless functions (contact
form, newsletter signup).

- **Landing (this repo)**: `https://erudia.app`
- **App (`quizzly`)**: `https://app.erudia.app`

**Relationship to other repos/docs**:
- `quizzly` — the actual product this site sells. Its `context/v1.4/` holds the app's own
  operational docs (gameplay, trial, badges implementation status).
- `../../Erudia_docs/` — shared strategy & content doc repo. In particular:
  - `shared/strategie-de-marque.md` — brand positioning, mission, personas (source of truth for
    all copy on this site).
  - `landing/audit-contenu-v1.4.md` — page-by-page audit of what's stale on this site vs. the
    v1.4 product, and what needs to change. **Read this before touching any page's copy.**
  - `landing/copy-landing-v1.4.md` — already-drafted FR copy for Home/Hero/Pricing/FAQ, ready to
    adapt into `src/locales/fr.ts`.
  - `landing/strategie-de-contenu-v1.4.md` — editorial framework (message pillars, forbidden
    vocabulary, page-by-page priority order).
  - `landing/palette-v2-landing.md` — mapping from this repo's current SCSS color tokens to the
    target v2 palette (color-only, not a layout redesign — see scope boundary in `claude.md`).
  - `shared/trial-flow-v1.4.md` — the 7-day trial architecture this site's Pricing/FAQ copy must
    describe accurately. **Not yet implemented in `quizzly`** as of 2026-08-28 — don't publish
    trial copy as final until it is (see `current-feature.md`).

---

## Tech Stack

| Domain | Technology |
|---|---|
| **Framework** | Vue 3 (Composition API, `<script setup>`) |
| **Language** | TypeScript strict (`tsconfig.app.json`) |
| **Build tool** | Vite |
| **Router** | vue-router (bilingual sub-path: `/:locale(fr|en)/*`) |
| **Styling** | SCSS, architecture 7-1, no Tailwind |
| **Fonts** | Sora (headings) + Nunito (body), via `@fontsource` |
| **Animation** | `motion` (Motion One) |
| **SEO** | `@unhead/vue` (`useSeoHead`), custom `useJsonLd` composable, `vite-plugin-sitemap` |
| **Analytics** | `@vercel/analytics`, custom `useAnalytics` (GA4 page views) |
| **Email** | Resend — contact form + newsletter (`api/contact.ts`, `api/newsletter.ts`, Vercel serverless functions) |
| **Validation** | `zod` (likely used for the contact/newsletter API payloads — verify in `api/`) |
| **Hosting** | Vercel |
| **Tests** | **None as of 2026-08-28** — no `npm run test` script, no ESLint/Prettier config in the repo. Only automated check is the TypeScript build (`vue-tsc -b`). |

---

## Architecture

```
Erudia-landing/
├── src/
│   ├── components/
│   │   ├── layout/        # AppHeader, AppFooter
│   │   ├── legal/          # LegalPage (shared shell for privacy/terms/mentions)
│   │   ├── sections/       # Page sections, one subfolder per page (home/, features/, pricing/, ...)
│   │   └── ui/              # AnnounceModal, ComingSoonModal, CookieConsent, AppCtaLink
│   ├── composables/         # useLocale, useSeoHead, useJsonLd, useAnalytics, useAnnounceModal, useComingSoon, useCookieConsent
│   ├── locales/             # fr.ts / en.ts — all UI strings, t('a.b') / td<T>('a.b') via useLocale()
│   ├── router/index.ts      # Route table, locale sync guard, GA4 page_view on navigation
│   ├── styles/               # SCSS 7-1: abstracts (variables, mixins) / base (reset, typography) / components / layout
│   └── views/                # One view per route, composes the section components
├── api/                     # Vercel serverless functions (Resend): contact.ts, newsletter.ts
└── public/                  # Static assets
```

Each page (`views/*.vue`) is a thin composition of section components from
`components/sections/<page>/`, listed here in on-page order — see
`Erudia_docs/landing/audit-contenu-v1.4.md` for the copy status of each:

| Page | Section components (in order) |
|---|---|
| Home | HeroSection → ProblemSection → PedagoSection → FeaturesSection → PricingTeaser → FaqMini → CtaSection |
| Features | FeaturesHero → ChildFeaturesGrid → ContentPhilosophySection → ConvictionsSection → ParentFeaturesSection → ComparisonSection → NovaShowcase → FeaturesCtaSection |
| How it works | HowItWorksHero → ChildStepsSection → ParentJourneySection → OfflineSection → TipsSection → HowItWorksCtaSection |
| Pricing | PricingHero → PricingCards → ValueSection → GuaranteeSection → FaqBillingSection → PricingCtaSection |
| FAQ | FaqHero → FaqContent → FaqContactSection → FaqCtaSection |
| About | AboutHero → VisionSection → FleSection → AboutCtaSection |
| Contact | ContactHero → ContactFormSection → BehindErudiaSection → ContactCtaSection |
| Changelog | single view, no sub-sections |
| Legal (privacy/terms/mentions) | `LegalPage.vue` shell, content-driven |

---

## Sitemap

Every page is prefixed by locale: `/:locale(fr|en)/...`. Root `/` redirects to the locale stored
in `localStorage` (`erudia_lang`), defaulting to `/fr`.

```
/                          → redirect to /fr or /en (localStorage: erudia_lang)
/:locale/                  → Home
/:locale/features          → Features
/:locale/how-it-works      → How it works
/:locale/pricing           → Pricing
/:locale/faq                → FAQ
/:locale/contact            → Contact
/:locale/about              → About
/:locale/changelog          → Changelog
/:locale/legal/privacy      → Legal — privacy
/:locale/legal/terms        → Legal — terms
/:locale/legal/mentions      → Legal — publisher notice
```

---

## Business Context

This site's sole conversion goal is starting the app's 7-day free trial — see
`Erudia_docs/landing/strategie-de-contenu-v1.4.md` §1. As of 2026-08-28, **most of the copy on
this site still describes the v1.0 product** (21 categories, 20 questions/session, permanent free
tier, 130 badges) — the app pivoted to v1.4 (5 categories, 10 questions/session, 7-day trial only,
55 badges) and the copy hasn't caught up yet. This is the entire subject of
`current-feature.md`.
