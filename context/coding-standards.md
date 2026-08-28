# Coding Standards — Erudia Landing

## Core Principles

- Conserver la structure existante (`src/components/sections/<page>/`, `src/views/`,
  `src/composables/`, `src/locales/`) plutôt que d'introduire une nouvelle organisation.
- Composants Vue 3 en Composition API, `<script setup lang="ts">` systématiquement.
- Pas de nouvelle dépendance npm si la stack actuelle (Vue, Vite, SCSS, `motion`, `zod`) couvre le
  besoin.
- Ce chantier v1.4 (voir `current-feature.md`) est **contenu et copy, pas redesign** — ne pas
  toucher à la structure des composants ou à leur style au-delà de ce que le changement de texte
  impose.

## TypeScript

- Mode strict activé (`tsconfig.app.json` : `strict`, `noUnusedLocals`, `noUnusedParameters`,
  `noFallthroughCasesInSwitch`, `noUncheckedSideEffectImports`).
- Alias `@/*` → `src/*`.
- Pas de `any` non justifié.
- Validation des payloads d'API (`api/contact.ts`, `api/newsletter.ts`) via `zod` — suivre le
  pattern existant plutôt que de valider à la main.

## Vue Components

- `<script setup lang="ts">` en tête de fichier.
- Un composant de section par fichier dans `components/sections/<page>/`, nommage
  `<Sujet><Type>Section.vue` (ex. `PricingHeroSection` → en réalité `PricingHero.vue`, suivre les
  noms déjà en place, ne pas renommer sans raison).
- Les vues (`views/*.vue`) restent de simples compositions de sections — la logique de contenu
  vit dans les sections, pas dans la vue.
- SEO par page : `useSeoHead()` (meta title/description via `@unhead/vue`) + `useJsonLd()` si la
  page a des données structurées pertinentes (ex. FAQ → `FAQPage` schema).

## i18n (`src/locales/`)

- Toutes les chaînes UI passent par `fr.ts` / `en.ts`, jamais de texte en dur dans un composant.
- Accès via `useLocale()` : `t('section.cle')` pour une string, `td<T>('section.cle')` pour un
  tableau typé.
- **Ne jamais traduire en EN une section dont le FR est encore en cours de validation** — règle
  explicite de `../../Erudia_docs/landing/strategie-de-contenu-v1.4.md` §7, pour éviter de
  traduire deux fois.
- Vocabulaire à bannir dans toute nouvelle copy (voir `../../Erudia_docs/landing/strategie-de-contenu-v1.4.md`
  §5) : vocabulaire scolaire direct ("programme", "niveau CP/CE1"), FLE/CECRL hors décision
  explicite sur `FleSection`, comparaison nominative avec des concurrents, vocabulaire
  culpabilisant sur l'échec ("mauvaise réponse", "raté").

## Routing

- Respecter le schéma `/:locale(fr|en)/*` déjà en place (`src/router/index.ts`) — toute nouvelle
  page doit être un enfant de ce wrapper, jamais une route racine indépendante.
- Ne pas casser une route existante sans confirmer l'impact SEO (redirections, `hreflang`).

## SCSS

- Architecture 7-1 : `styles/abstracts/` (variables, mixins) → `styles/base/` (reset, typography)
  → `styles/components/` (utilitaires globaux réutilisés) → `styles/layout/` → styles spécifiques
  en `<style scoped>` dans chaque composant.
- Tokens de couleur centralisés dans `styles/base/_reset.scss` (`:root`) — un seul endroit à
  modifier pour propager une palette. Voir `../../Erudia_docs/landing/palette-v2-landing.md` pour
  le mapping vers la palette v2 le jour où cette passe sera lancée (**hors scope du chantier
  contenu actuel**, ne pas l'entamer sans instruction explicite).
- Pas de couleur en dur dans un composant si un token `:root` existe déjà pour cet usage.

## Vérification — ce qui existe réellement dans ce repo

⚠️ Contrairement à `quizzly` (Jest + Cypress), **ce repo n'a aucun test automatisé** au
2026-08-28 : pas de `npm run test`, pas de configuration ESLint/Prettier détectée. Ne pas prétendre
avoir "fait passer les tests" — la seule vérification automatisée disponible est :

```bash
npm run build   # vue-tsc -b && vite build — échoue sur toute erreur TypeScript
```

Au-delà de ça, vérification manuelle obligatoire avant de clore une tâche : comportement dans le
navigateur (`npm run dev`), les deux locales, responsive, liens/CTA, erreurs console.
