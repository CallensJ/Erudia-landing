# Current Feature — Erudia Landing (v1.4 content rewrite)

## Feature Name

Refonte du contenu v1.4 — aligner la landing sur le pivot "100% Plaisir" de l'app

## Status

**Non démarré** (créé le 2026-08-28, préparation avant le premier chantier de rédaction). L'audit
complet et la copy FR de départ existent déjà — voir "Documents de référence" ci-dessous — ce
fichier suit l'**implémentation** dans le code de ce repo (locales, composants), pas le contenu
éditorial lui-même.

## Documents de référence (ne pas dupliquer ici)

- **`../../Erudia_docs/landing/audit-contenu-v1.4.md`** — audit page par page, statut 🔴/🟡/🟢 de
  chaque section, écarts précis entre la copy actuelle et la réalité v1.4.
- **`../../Erudia_docs/landing/copy-landing-v1.4.md`** — copy FR déjà rédigée pour Hero, section
  badges, Pricing, 3 nouvelles entrées FAQ — prête à intégrer dans `src/locales/fr.ts`.
- **`../../Erudia_docs/landing/strategie-de-contenu-v1.4.md`** — cadre éditorial, piliers de
  message, vocabulaire à bannir, ordre de priorité des pages (repris en checklist ci-dessous).
- **`../../Erudia_docs/shared/trial-flow-v1.4.md`** — comportement du trial que la copy
  Pricing/FAQ doit décrire. **Voir le garde-fou en tête de checklist.**

---

## ⚠️ Garde-fou : ne pas publier la copy Pricing/FAQ trial avant l'implémentation app

Le nouveau flux de trial (session anonyme, 7j + plafond de consommation, comportement frontend en
3 temps) est **décidé mais pas encore codé** côté `quizzly` — voir
`quizzly/context/v1.4/current-feature.md` §"Reste à faire avant lancement", point 1. La copy déjà
rédigée dans `copy-landing-v1.4.md` (Pricing, FAQ 6.3) décrit ce flux **en avance sur le code**.

**Ne pas merger/publier les sections Pricing et FAQ-trial tant que ce point n'est pas coché côté
`quizzly`** — le reste de la checklist ci-dessous (Home, Features, About, How-it-works) n'a pas
cette dépendance et peut avancer indépendamment.

---

## Scope & Implementation Checklist

Ordre repris de `strategie-de-contenu-v1.4.md` §6 (priorisation par risque commercial, pas par
facilité) :

### 1. Pricing (`/pricing`) — bloqué, voir garde-fou ci-dessus
- [ ] `PricingCards.vue` — refonte du modèle 2 colonnes Gratuit/Erudia+ → 1 bloc essai 7j + premium
- [ ] `FaqBillingSection.vue` — nouvelle entrée FAQ 6.3 (fonctionnement de l'essai)
- [ ] Confirmer avec Johan avant publication : "sans carte bancaire" et "annulable à tout moment"
      (non vérifiés — voir `audit-contenu-v1.4.md` §7 points 1 et non tranché sur l'annulation).
      Note : `locales/fr.ts` (`announce.trial`) affiche déjà "sans carte bancaire" dans la modale
      d'annonce v1.4 — signal que c'est probablement vrai, mais à confirmer explicitement avant de
      l'utiliser comme argument Pricing/FAQ à part entière.

### 2. Home (`/`)
- [ ] `HeroSection.vue` — nouveau titre/sous-titre (voir `copy-landing-v1.4.md` §2)
- [ ] `ProblemSection.vue`, `PedagoSection.vue` — reformuler pour enchaîner sur le nouveau hero
- [ ] `FeaturesSection.vue` — corriger les chiffres obsolètes (5 catégories, 10 questions/partie)
- [ ] `PricingTeaser.vue` — aligner sur le nouveau modèle Pricing (dépend du point 1)
- [ ] `FaqMini.vue` — vérifier qu'elle ne reprend pas des questions périmées de `FaqContent.vue`

### 3. FAQ (`/faq`) — bloqué en partie, voir garde-fou
- [ ] `FaqContent.vue` — ajouter les 2 entrées non liées à la facturation (difficulté par
      catégorie, langue interface ≠ langue quiz — voir `copy-landing-v1.4.md` §6.1/6.2)
- [ ] Auditer les entrées existantes (non fait dans l'audit initial, voir
      `audit-contenu-v1.4.md` "FAQ" — au moins une réponse sur "3 niveaux, Hard dépasse le
      primaire" à recaler sur le système par catégorie)

### 4. Features (`/features`)
- [ ] `ChildFeaturesGrid.vue` — chiffres obsolètes (catégories, questions)
- [ ] `ContentPhilosophySection.vue` — message "plaisir d'abord" (section prioritaire)
- [ ] `ConvictionsSection.vue` — retirer toute référence programmes scolaires/FLE/CECRL
- [ ] `ParentFeaturesSection.vue` — vérifier l'existence réelle des features citées (dashboard
      avancé, rapports PDF — voir point ouvert n°2 de `audit-contenu-v1.4.md` §7)
- [ ] `ComparisonSection.vue` — corriger le chiffre de badges (55, plus "14")

### 5. About (`/about`) — décision Johan requise avant rédaction
- [ ] **Décision préalable** : que faire de `FleSection.vue` ? 3 options dans
      `audit-contenu-v1.4.md` §6 (supprimer / recycler sans le cadre FLE / garder telle quelle) —
      ne pas commencer la rédaction de cette section avant que Johan tranche.
- [ ] `VisionSection.vue` — recaler sur `strategie-de-marque.md` §3 si antérieure au pivot

### 6. How-it-works, Contact, Changelog — corrections ponctuelles
- [ ] `ChildStepsSection.vue` — "20 questions" → 10
- [ ] `ParentJourneySection.vue` — refléter l'absence de blocage à la création du profil enfant
      (dépend du garde-fou trial ci-dessus pour être décrit avec précision)
- [ ] Contact/Changelog : pas de refonte de fond identifiée dans l'audit initial

### 7. Une fois le FR validé page par page
- [ ] Répercuter dans `src/locales/en.ts` — **pas de traduction en parallèle d'une copy FR encore
      mouvante** (règle de `strategie-de-contenu-v1.4.md` §7)

---

## Definition of Done

1. [ ] Aucune mention résiduelle du modèle v1.0 (21 catégories, 20 questions, 130 badges, split
       gratuit/premium par catégorie, FLE/CECRL hors décision explicite `FleSection`).
2. [ ] Pricing et FAQ-trial reflètent le flux réellement codé dans `quizzly` (pas en avance dessus).
3. [ ] `npm run build` (`vue-tsc -b && vite build`) passe sans erreur.
4. [ ] Vérification manuelle : navigation FR/EN, CTA fonctionnels, pas d'erreur console, métadonnées
       SEO (`useSeoHead`) cohérentes par page.
