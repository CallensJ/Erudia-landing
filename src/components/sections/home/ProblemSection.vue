<!-- ProblemSection.vue — Section "Tension → Révélation" de la home page (v2)
     Pivot narratif entre la promesse du Hero et les preuves concrètes (badges, mascotte).
     Chaque carte oppose un constat (tension) à ce qu'Erudia change concrètement (révélation).
     Fond crème continu avec le Hero (--color-bg) — les cartes claymorphism (blanc, shadow-clay)
     créent le relief, pas une bascule de fond pleine largeur. -->

<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'

const { t } = useLocale()

// Chaque item : un constat du quotidien parent (tension) + ce qu'Erudia change (révélation)
const problems = computed(() => [
  {
    icon: '🚗',
    label: t('home.problem.item1Title'),
    tension: t('home.problem.item1Tension'),
    revealIcon: '📡',
    reveal: t('home.problem.item1Reveal'),
    tone: 'primary',
  },
  {
    icon: '💛',
    label: t('home.problem.item2Title'),
    tension: t('home.problem.item2Tension'),
    revealIcon: '🎯',
    reveal: t('home.problem.item2Reveal'),
    tone: 'attention',
  },
  {
    icon: '🔍',
    label: t('home.problem.item3Title'),
    tension: t('home.problem.item3Tension'),
    revealIcon: '📊',
    reveal: t('home.problem.item3Reveal'),
    tone: 'success',
  },
])
</script>

<template>
  <section class="problem section" aria-labelledby="problem-title">
    <div class="container">

      <!-- En-tête de section -->
      <div class="problem__header">
        <div class="pill pill--primary problem__pill">{{ t('home.problem.pill') }}</div>
        <h2 id="problem-title" class="problem__title">
          {{ t('home.problem.title') }}
        </h2>
        <p class="problem__subline subline">{{ t('home.problem.subline') }}</p>
      </div>

      <!-- Grille 3 cartes -->
      <div class="problem__grid">
        <article
          v-for="item in problems"
          :key="item.label"
          class="problem__card"
        >
          <!-- Constat (tension) -->
          <div class="problem__tension">
            <div class="problem__tension-icon" aria-hidden="true">{{ item.icon }}</div>
            <div class="problem__tension-label">{{ item.label }}</div>
            <p class="problem__tension-text">{{ item.tension }}</p>
          </div>

          <!-- Séparateur visuel avec flèche -->
          <div class="problem__arrow" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M10 3v14M10 17l-4-4M10 17l4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <!-- Ce qu'Erudia change (révélation) -->
          <div class="problem__reveal">
            <div class="problem__reveal-icon" :class="`problem__reveal-icon--${item.tone}`" aria-hidden="true">{{ item.revealIcon }}</div>
            <p class="problem__reveal-text">{{ item.reveal }}</p>
          </div>
        </article>
      </div>

      <!-- Accroche finale -->
      <p class="problem__closing">{{ t('home.problem.closing') }}</p>

    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/styles/abstracts/mixins' as m;

.problem {
  background: var(--color-bg);

  // ── En-tête ──────────────────────────────────────────────
  &__header {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 56px;
  }

  &__pill {
    margin-bottom: 20px;
  }

  &__title {
    font-family: var(--font-body);
    font-size: clamp(1.7rem, 4vw, 2.5rem);
    font-weight: 900;
    line-height: 1.25;
    letter-spacing: -0.015em;
    color: var(--color-text);
    margin-bottom: 16px;
  }

  &__subline {
    max-width: 560px;
    margin: 0 auto;
  }

  // ── Grille cartes ─────────────────────────────────────────
  &__grid {
    display: grid;
    gap: 24px;

    @include m.respond-to(md) {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  // ── Carte claymorphism (v2) ────────────────────────────────
  &__card {
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-clay);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform var(--transition), box-shadow var(--transition);

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-clay-lg);
    }
  }

  // ── Constat (tension) ──────────────────────────────────────
  &__tension {
    padding: 28px 24px 20px;
    border-bottom: 1px solid rgba(59, 54, 47, 0.08);
  }

  &__tension-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-sm);
    background: rgba(59, 54, 47, 0.07);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    margin-bottom: 14px;
  }

  &__tension-label {
    font-family: var(--font-body);
    font-weight: 800;
    font-size: 0.72rem;
    color: var(--color-text-light);
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  &__tension-text {
    font-size: 0.92rem;
    color: var(--color-text-secondary);
    line-height: 1.6;
    font-weight: 600;
  }

  // ── Flèche de transition ───────────────────────────────────
  &__arrow {
    display: flex;
    justify-content: center;
    padding: 6px 0;
    color: var(--color-primary);
  }

  // ── Ce qu'Erudia change (révélation) ────────────────────────
  &__reveal {
    padding: 6px 24px 28px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__reveal-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;

    &--primary   { background: rgba(235, 104, 52, 0.14); }
    &--attention { background: rgba(240, 149, 43, 0.16); }
    &--success   { background: rgba(27, 175, 122, 0.14); }
  }

  &__reveal-text {
    font-size: 0.94rem;
    color: var(--color-text);
    line-height: 1.65;
    font-weight: 700;
  }

  // ── Accroche finale ───────────────────────────────────────
  &__closing {
    text-align: center;
    max-width: 640px;
    margin: 56px auto 0;
    font-family: var(--font-body);
    font-size: clamp(1.1rem, 2.5vw, 1.4rem);
    font-weight: 800;
    color: var(--color-text);

    // Accent gradient sur le texte
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}
</style>
