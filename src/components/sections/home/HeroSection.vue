<!-- HeroSection.vue — Section Hero de la home page (v2)
     - Fond crème clair (--color-bg), claymorphism, mascotte Nova + mockup téléphone clair
     - Col gauche : eyebrow "essai 7 jours", titre + accroche accent, subline, 2 CTAs, preuve sociale
     - Col droite : mascotte Nova (placeholder vectoriel) + mockup téléphone + 2 badges flottants
     - Layout 1 col mobile → 2 cols desktop (≥1024px) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import AppCtaLink from '@/components/ui/AppCtaLink.vue'
const { t, localePath } = useLocale()

// Preuve sociale — réactive à la locale
const proofItems = computed(() => [
  { key: 'offline', label: t('home.hero.proofOffline'), href: null },
  { key: 'coppa', label: t('home.hero.proofCoppa'), href: 'https://www.ftc.gov/rules/coppa' },
  { key: 'bilingual', label: t('home.hero.proofBilingual'), href: null },
])
</script>

<template>
  <section class="hero" aria-label="Présentation Erudia">
    <div class="container">
      <div class="hero__content">

        <!-- ── Colonne texte ── -->
        <div class="hero__text">
          <div class="hero__eyebrow">
            <span class="hero__eyebrow-dot" aria-hidden="true"></span>
            {{ t('home.hero.eyebrow') }}
          </div>

          <h1 class="hero__title">{{ t('home.hero.title') }}</h1>
          <p class="hero__title-accent">{{ t('home.hero.titleAccent') }}</p>
          <p class="hero__subline">{{ t('home.hero.subline') }}</p>

          <!-- CTAs -->
          <div class="hero__actions">
            <AppCtaLink class="btn btn--primary btn--lg">
              {{ t('home.hero.ctaPrimary') }}
            </AppCtaLink>
            <RouterLink :to="localePath('/how-it-works')" class="hero__btn-ghost">
              {{ t('home.hero.ctaSecondary') }}
            </RouterLink>
          </div>

          <!-- Preuve sociale -->
          <div class="hero__proof">
            <div
              v-for="item in proofItems"
              :key="item.key"
              class="hero__proof-item"
            >
              <svg v-if="item.key === 'offline'" class="hero__proof-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 18a1.6 1.6 0 1 1 0 3.2A1.6 1.6 0 0 1 12 18Zm0-4.2c1.9 0 3.7.66 5.1 1.86l-1.6 1.9A5.4 5.4 0 0 0 12 16.2c-1.35 0-2.6.44-3.5 1.36l-1.6-1.9A8.2 8.2 0 0 1 12 13.8Zm0-4.4c1.55 0 3.03.3 4.35.86l-1.5 1.83a7 7 0 0 0-2.85-.29 7 7 0 0 0-2.85.29l-1.5-1.83A11 11 0 0 1 12 9.4ZM3 8.5C4.6 7.1 6.5 6 8.6 5.3l-1.5 1.83A9.4 9.4 0 0 0 4.6 10.4L3 8.5Zm18 0-1.6 1.9a9.4 9.4 0 0 0-2.5-3.27L18.4 5.3c1.6.66 3.05 1.7 4.2 3.03z" fill="var(--color-primary-dark)" opacity="0.45"/>
                <path d="M3.5 3.5 20.5 20.5" stroke="var(--color-primary-dark)" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <svg v-else-if="item.key === 'coppa'" class="hero__proof-icon" width="18" height="18" viewBox="0 0 24 24" fill="var(--color-primary-dark)" aria-hidden="true">
                <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5Zm-1.1 13.4L7 11.5l1.5-1.5 2.4 2.4 4.6-4.6 1.5 1.5Z"/>
              </svg>
              <svg v-else class="hero__proof-icon" width="18" height="18" viewBox="0 0 24 24" fill="var(--color-primary-dark)" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 8h-3.02a15.6 15.6 0 0 0-1.2-5.44A8.03 8.03 0 0 1 18.9 10ZM12 4.06c.86 1.16 1.62 3.1 1.86 5.94h-3.72c.24-2.84 1-4.78 1.86-5.94ZM9.32 4.56A15.6 15.6 0 0 0 8.12 10H5.1a8.03 8.03 0 0 1 4.22-5.44ZM5.1 12h3.02c.14 2.1.6 4 1.2 5.44A8.03 8.03 0 0 1 5.1 12Zm5.04 0h3.72c-.24 2.84-1 4.78-1.86 5.94-.86-1.16-1.62-3.1-1.86-5.94Zm4.74 5.44c.6-1.44 1.06-3.34 1.2-5.44h3.02a8.03 8.03 0 0 1-4.22 5.44Z"/>
              </svg>
              <a
                v-if="item.href"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="hero__proof-link"
              >{{ item.label }}</a>
              <span v-else>{{ item.label }}</span>
            </div>
          </div>
        </div>

        <!-- ── Colonne visuel ── -->
        <div class="hero__visual" aria-hidden="true">

          <!-- Mascotte Nova (placeholder vectoriel — cf. mockup Home v2) -->
          <div class="hero__mascot">
            <svg width="130" height="130" viewBox="0 0 130 130" fill="none">
              <ellipse cx="65" cy="72" rx="52" ry="48" fill="url(#novaHeroGrad)"/>
              <path d="M30 38 L18 10 L48 28 Z" fill="url(#novaHeroGrad)"/>
              <path d="M100 38 L112 10 L82 28 Z" fill="url(#novaHeroGrad)"/>
              <ellipse cx="65" cy="80" rx="30" ry="26" fill="#FFFDF9"/>
              <circle cx="50" cy="68" r="13" fill="#FFFFFF"/>
              <circle cx="80" cy="68" r="13" fill="#FFFFFF"/>
              <circle cx="52" cy="70" r="6.5" fill="#3B362F"/>
              <circle cx="82" cy="70" r="6.5" fill="#3B362F"/>
              <circle cx="54.2" cy="67.5" r="2" fill="#FFFFFF"/>
              <circle cx="84.2" cy="67.5" r="2" fill="#FFFFFF"/>
              <path d="M60 84 L65 91 L70 84 Z" fill="#EB6834"/>
              <defs>
                <linearGradient id="novaHeroGrad" x1="20" y1="20" x2="110" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FFD79A"/>
                  <stop offset="1" stop-color="#FCA96F"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <!-- Téléphone mockup -->
          <div class="hero__mockup-wrapper">
            <div class="hero__phone">
              <div class="hero__screen">

                <!-- Header app simulé -->
                <div class="hero__screen-header">
                  <div class="hero__screen-avatar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7Z"/></svg>
                  </div>
                  <div class="hero__screen-score">
                    <div class="hero__screen-score-label">{{ t('home.hero.score') }}</div>
                    <span class="hero__screen-score-value">8 / 10</span>
                  </div>
                </div>

                <!-- Corps quiz simulé -->
                <div class="hero__screen-body">
                  <div class="hero__screen-counter">{{ t('home.hero.question') }}</div>
                  <div class="hero__screen-question">{{ t('home.hero.questionText') }}</div>

                  <div class="hero__screen-options">
                    <div class="hero__screen-option">
                      <div class="hero__screen-letter">A</div>
                      <span>{{ t('home.hero.answerA') }}</span>
                    </div>
                    <div class="hero__screen-option hero__screen-option--correct">
                      <div class="hero__screen-letter">B</div>
                      <span>{{ t('home.hero.answerB') }}</span>
                    </div>
                    <div class="hero__screen-option">
                      <div class="hero__screen-letter">C</div>
                      <span>{{ t('home.hero.answerC') }}</span>
                    </div>
                  </div>

                  <!-- Barre de progression -->
                  <div class="hero__screen-progress">
                    <div class="hero__screen-progress-fill"></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <!-- Fin mockup phone -->

          <!-- Badges flottants -->
          <div class="hero__badge hero__badge--1">
            <div class="hero__badge-icon hero__badge-icon--accent">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-primary-dark)"><path d="M12 2 14.8 8.6 22 9.3l-5.4 4.7L18.2 21 12 17.3 5.8 21l1.6-7-5.4-4.7 7.2-.7Z"/></svg>
            </div>
            <div>
              <div class="hero__badge-title">{{ t('home.hero.badge1Title') }}</div>
              <div class="hero__badge-sub">{{ t('home.hero.badge1Sub') }}</div>
            </div>
          </div>

          <div class="hero__badge hero__badge--2">
            <div class="hero__badge-icon hero__badge-icon--attention">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-attention)"><path d="M13 2s5 5.6 5 10.4A5.5 5.5 0 0 1 12 18a5.5 5.5 0 0 1-6-5.6C6 9.3 8.4 7.6 8.4 7.6c.2 1.5 1 2 1 2C9 6 13 2 13 2Z"/></svg>
            </div>
            <div>
              <div class="hero__badge-title">{{ t('home.hero.badge2Title') }}</div>
              <div class="hero__badge-sub">{{ t('home.hero.badge2Sub') }}</div>
            </div>
          </div>

        </div>
        <!-- Fin colonne visuel -->

      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/styles/abstracts/mixins' as m;

// ── Section hero ─────────────────────────────────────────────
.hero {
  background: var(--color-bg);
  padding-top: calc(var(--header-h) + 40px);
  padding-bottom: 80px;
  position: relative;
  overflow: hidden;

  // ── Grid contenu : 1 col mobile → 2 cols desktop ──
  &__content {
    display: grid;
    gap: 48px;
    align-items: center;

    @include m.respond-to(lg) {
      grid-template-columns: 1fr 0.92fr;
      gap: 64px;
    }
  }

  // ── Colonne texte ──
  &__text {
    animation: fadeInDown 0.6s ease both;
  }

  // Eyebrow "essai gratuit"
  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--color-surface);
    border-radius: var(--radius-full);
    padding: 8px 18px 8px 12px;
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--color-accent-active);
    box-shadow: var(--shadow-clay);
    margin-bottom: 24px;
  }

  &__eyebrow-dot {
    width: 8px;
    height: 8px;
    background: var(--color-success);
    border-radius: 50%;
    flex-shrink: 0;
  }

  // Titre H1
  &__title {
    font-family: var(--font-body);
    font-size: clamp(2.2rem, 5vw, 3.25rem);
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -0.02em;
    color: var(--color-text);
    margin-bottom: 14px;
    animation: fadeInDown 0.6s 0.1s ease both;
  }

  // Accroche accent sous le titre
  &__title-accent {
    font-size: clamp(1.05rem, 2vw, 1.3rem);
    font-weight: 800;
    color: var(--color-accent-active);
    margin-bottom: 20px;
    animation: fadeInDown 0.6s 0.15s ease both;
  }

  &__subline {
    font-size: clamp(1rem, 2vw, 1.1rem);
    font-weight: 600;
    color: var(--color-text-secondary);
    line-height: 1.7;
    margin-bottom: 32px;
    max-width: 480px;
    animation: fadeInDown 0.6s 0.2s ease both;
  }

  // CTAs
  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    animation: fadeInDown 0.6s 0.3s ease both;
  }

  &__btn-ghost {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-family: inherit;
    font-weight: 800;
    font-size: 1.1rem;
    padding: 18px 36px;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    color: var(--color-text);
    box-shadow: var(--shadow-clay);
    text-decoration: none;
    transition: transform var(--transition);

    &:hover {
      transform: translateY(-2px);
    }
  }

  // Preuve sociale
  &__proof {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
    margin-top: 28px;
    animation: fadeInDown 0.6s 0.4s ease both;
  }

  &__proof-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--color-text-secondary);
  }

  &__proof-icon {
    flex-shrink: 0;
  }

  &__proof-link {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: rgba(59, 54, 47, 0.25);
    text-underline-offset: 2px;
    transition: text-decoration-color var(--transition);

    &:hover {
      text-decoration-color: var(--color-text-secondary);
    }
  }

  // ── Colonne visuelle ──
  &__visual {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    min-height: 480px;
    animation: fadeInUp 0.8s 0.2s ease both;
  }

  // ── Mascotte Nova ──
  &__mascot {
    position: absolute;
    left: 0;
    bottom: 20px;
    z-index: 1;
    width: 100px;

    @include m.respond-to(md) {
      left: -20px;
      width: 130px;
    }
  }

  &__mockup-wrapper {
    position: relative;
    width: 280px;
    max-width: 100%;
    z-index: 2;

    @include m.respond-to(md) {
      width: 300px;
    }
  }

  // ── Badges flottants ──
  &__badge {
    position: absolute;
    background: var(--color-surface);
    border-radius: var(--radius-md);
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: var(--shadow-clay-lg);
    white-space: nowrap;
    z-index: 3;

    &--1 {
      top: 8px;
      right: -6px;
      animation: float 3.5s 0.5s ease-in-out infinite;

      @include m.respond-to(md) {
        right: -16px;
      }
    }

    &--2 {
      bottom: 50px;
      right: -10px;
      animation: float 4.5s 1s ease-in-out infinite;

      @include m.respond-to(md) {
        right: -36px;
      }
    }
  }

  &__badge-icon {
    width: 32px;
    height: 32px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &--accent { background: rgba(244, 146, 107, 0.15); }
    &--attention { background: rgba(240, 149, 43, 0.15); }
  }

  &__badge-title {
    font-size: 0.78rem;
    font-weight: 800;
    color: var(--color-text);
  }

  &__badge-sub {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--color-text-secondary);
  }

  // ── Mockup téléphone ──
  &__phone {
    background: var(--color-surface);
    border-radius: 36px;
    padding: 16px;
    box-shadow: var(--shadow-clay-lg);
  }

  &__screen {
    background: var(--color-bg);
    border-radius: 26px;
    overflow: hidden;
    aspect-ratio: 9 / 17.5;
    max-height: 480px;
    display: flex;
    flex-direction: column;

    &-header {
      background: var(--gradient-accent);
      padding: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &-avatar {
      width: 36px;
      height: 36px;
      background: rgba(255, 255, 255, 0.35);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    &-score {
      text-align: right;

      &-label {
        font-size: 0.7rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.85);
      }

      &-value {
        display: block;
        font-size: 1.05rem;
        font-weight: 900;
        color: #FFFFFF;
      }
    }

    &-body {
      padding: 18px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    &-counter {
      font-size: 0.68rem;
      font-weight: 800;
      color: var(--color-text-light);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    &-question {
      background: var(--color-surface);
      border: 1px solid rgba(59, 54, 47, 0.08);
      border-radius: 14px;
      padding: 14px;
      color: var(--color-text);
      font-size: 0.8rem;
      font-weight: 700;
      line-height: 1.5;
    }

    &-options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    &-option {
      padding: 11px 14px;
      border-radius: 12px;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--color-text-secondary);
      background: var(--color-surface);
      border: 1.5px solid rgba(59, 54, 47, 0.1);
      display: flex;
      align-items: center;
      gap: 10px;

      &--correct {
        background: rgba(27, 175, 122, 0.12);
        border-color: var(--color-success);
        color: #1F5A40;
        font-weight: 800;

        .hero__screen-letter {
          background: var(--color-success);
          color: white;
        }
      }
    }

    &-letter {
      width: 20px;
      height: 20px;
      border-radius: 6px;
      background: var(--color-bg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.62rem;
      font-weight: 800;
      flex-shrink: 0;
    }

    &-progress {
      margin-top: auto;
      height: 6px;
      background: rgba(59, 54, 47, 0.08);
      border-radius: 3px;
      overflow: hidden;
    }

    &-progress-fill {
      height: 100%;
      width: 60%;
      background: var(--gradient-accent);
      border-radius: 3px;
    }
  }
}

// ── Animations ───────────────────────────────────────────────
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50%       { transform: translateY(-8px) rotate(2deg); }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .hero__badge {
    animation: none !important;
  }

  .hero__text,
  .hero__title,
  .hero__title-accent,
  .hero__subline,
  .hero__actions,
  .hero__proof,
  .hero__visual {
    animation: none !important;
  }
}
</style>
