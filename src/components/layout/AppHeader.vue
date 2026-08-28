<!-- AppHeader.vue — Navbar globale de la landing Erudia
     - Fixed, glassmorphism, shadow au scroll
     - Desktop (≥768px) : liens nav + toggle langue + CTA
     - Mobile (<768px) : hamburger + menu slide-down
     - i18n via useLocale() -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { useLocale } from "@/composables/useLocale";
import AppCtaLink from "@/components/ui/AppCtaLink.vue";
const route = useRoute();

// État menu mobile
const isMenuOpen = ref(false);

// Dropdown "Explorer" desktop
const isExplorerOpen = ref(false);

// Ombre au scroll
const isScrolled = ref(false);

const { locale, t, setLocale, localePath } = useLocale();

function toggleMenu() {
    isMenuOpen.value = !isMenuOpen.value;
}

function closeMenu() {
    isMenuOpen.value = false;
}

function toggleExplorer() {
    isExplorerOpen.value = !isExplorerOpen.value;
}

function closeExplorer() {
    isExplorerOpen.value = false;
}

function handleScroll() {
    isScrolled.value = window.scrollY > 10;
    if (isExplorerOpen.value) isExplorerOpen.value = false;
}

onMounted(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleOutsideClick);
});

onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
    document.removeEventListener("click", handleOutsideClick);
});

function handleOutsideClick(e: MouseEvent) {
    const dropdown = document.getElementById("explorer-dropdown");
    const trigger = document.getElementById("explorer-trigger");
    if (dropdown && trigger && !dropdown.contains(e.target as Node) && !trigger.contains(e.target as Node)) {
        isExplorerOpen.value = false;
    }
}

// Liens directs dans la navbar
const navLinks = computed(() => [
    { label: t("nav.features"),  to: localePath("/features") },
    { label: t("nav.pricing"),   to: localePath("/pricing") },
    { label: t("nav.contact"),   to: localePath("/contact") },
]);

// Liens regroupés dans le dropdown "Explorer"
const explorerLinks = computed(() => [
    { label: t("nav.howItWorks"), to: localePath("/how-it-works") },
    { label: t("nav.faq"),        to: localePath("/faq") },
    { label: t("nav.about"),      to: localePath("/about") },
    { label: t("nav.changelog"),  to: localePath("/changelog") },
]);

// Tous les liens pour le menu mobile (ordre original)
const mobileLinks = computed(() => [
    { label: t("nav.features"),   to: localePath("/features") },
    { label: t("nav.howItWorks"), to: localePath("/how-it-works") },
    { label: t("nav.pricing"),    to: localePath("/pricing") },
    { label: t("nav.faq"),        to: localePath("/faq") },
    { label: t("nav.about"),      to: localePath("/about") },
    { label: t("nav.contact"),    to: localePath("/contact") },
    { label: t("nav.changelog"),  to: localePath("/changelog") },
]);
</script>

<template>
    <header class="header" :class="{ 'header--scrolled': isScrolled }">
        <div class="container">
            <div class="header__inner">
                <!-- Logo -->
                <RouterLink :to="localePath('/')" class="header__logo" @click="closeMenu">
                    <div class="header__logo-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <ellipse cx="12" cy="13" rx="8" ry="7.5" fill="#FFFFFF"/>
                            <path d="M6 8 L4 3 L8.5 6.5 Z" fill="#FFFFFF"/>
                            <path d="M18 8 L20 3 L15.5 6.5 Z" fill="#FFFFFF"/>
                            <circle cx="9" cy="13" r="2.1" fill="#3B362F"/>
                            <circle cx="15" cy="13" r="2.1" fill="#3B362F"/>
                            <circle cx="9" cy="12.4" r="0.6" fill="#FFFFFF"/>
                            <circle cx="15" cy="12.4" r="0.6" fill="#FFFFFF"/>
                            <path d="M11 16 L12 17.5 L13 16 Z" fill="#EB6834"/>
                        </svg>
                    </div>
                    <span>Erudia</span>
                </RouterLink>

                <!-- Nav desktop -->
                <nav class="header__nav" aria-label="Navigation principale">
                    <RouterLink
                        v-for="link in navLinks"
                        :key="link.to"
                        :to="link.to"
                        class="header__nav-link"
                        :class="{ 'header__nav-link--active': route.path === link.to }"
                    >
                        {{ link.label }}
                    </RouterLink>

                    <!-- Dropdown "Explorer" -->
                    <div class="header__explorer">
                        <button
                            id="explorer-trigger"
                            class="header__nav-link header__explorer-trigger"
                            :class="{ 'header__nav-link--active': isExplorerOpen }"
                            :aria-expanded="isExplorerOpen"
                            aria-controls="explorer-dropdown"
                            @click="toggleExplorer"
                        >
                            {{ t('nav.explorer') }}
                            <svg class="header__explorer-arrow" :class="{ 'header__explorer-arrow--open': isExplorerOpen }" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <div
                            id="explorer-dropdown"
                            class="header__dropdown"
                            :class="{ 'header__dropdown--open': isExplorerOpen }"
                            role="menu"
                        >
                            <RouterLink
                                v-for="link in explorerLinks"
                                :key="link.to"
                                :to="link.to"
                                class="header__dropdown-link"
                                :class="{ 'header__dropdown-link--active': route.path === link.to }"
                                role="menuitem"
                                @click="closeExplorer"
                            >
                                {{ link.label }}
                            </RouterLink>
                        </div>
                    </div>
                </nav>

                <!-- Droite : langue + CTA + hamburger -->
                <div class="header__right">
                    <!-- Toggle langue -->
                    <div class="header__lang" role="group" aria-label="Langue">
                        <button
                            class="header__lang-btn"
                            :class="{
                                'header__lang-btn--active': locale === 'fr',
                            }"
                            @click="setLocale('fr')"
                        >
                            FR
                        </button>
                        <button
                            class="header__lang-btn"
                            :class="{
                                'header__lang-btn--active': locale === 'en',
                            }"
                            @click="setLocale('en')"
                        >
                            EN
                        </button>
                    </div>

                    <!-- CTA desktop -->
                    <AppCtaLink class="btn btn--primary btn--sm header__cta">
                        {{ t('nav.cta') }}
                    </AppCtaLink>

                    <!-- Hamburger mobile -->
                    <button
                        class="header__hamburger"
                        :class="{ 'header__hamburger--open': isMenuOpen }"
                        @click="toggleMenu"
                        :aria-label="t('nav.menu')"
                        :aria-expanded="isMenuOpen"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </div>
    </header>

    <!-- Menu mobile — en dehors du header pour le positionnement -->
    <nav
        class="mobile-menu"
        :class="{ 'mobile-menu--open': isMenuOpen }"
        aria-label="Menu mobile"
    >
        <RouterLink
            v-for="link in mobileLinks"
            :key="link.to"
            :to="link.to"
            class="mobile-menu__link"
            @click="closeMenu"
        >
            {{ link.label }}
        </RouterLink>
        <AppCtaLink class="btn btn--primary mobile-menu__cta" @click="closeMenu">
            {{ t('nav.cta') }}
        </AppCtaLink>
    </nav>
</template>

<style lang="scss" scoped>
@use "@/styles/abstracts/mixins" as m;

// ── Header ──────────────────────────────────────────────────
.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    height: var(--header-h);
    background: var(--color-bg);
    border-bottom: 1px solid rgba(59, 54, 47, 0.06);
    transition: box-shadow var(--transition);
    // display:flex sur le header pour que .container hérite la hauteur complète
    display: flex;
    align-items: stretch;

    // Le container doit s'étirer pour que header__inner puisse se centrer
    .container {
        display: flex;
        align-items: center;
        width: 100%;
    }

    &--scrolled {
        box-shadow: var(--shadow-md);
    }

    &__inner {
        display: flex;
        align-items: center;
        width: 100%;
    }

    // Logo — flex: 1 pour occuper la moitié gauche et pousser le nav au centre
    &__logo {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: var(--font-body);
        font-weight: 800;
        font-size: 1.3rem;
        color: var(--color-text);
        text-decoration: none;
    }

    &__logo-icon {
        width: 38px;
        height: 38px;
        background: var(--gradient-accent);
        border-radius: var(--radius-sm);
        box-shadow: var(--shadow-clay);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    // Nav desktop — masquée sur mobile
    &__nav {
        display: none;
        align-items: center;
        gap: 4px;

        @include m.respond-to(md) {
            display: flex;
        }
    }

    &__nav-link {
        padding: 8px 14px;
        border-radius: var(--radius-sm);
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--color-text-secondary);
        transition: all var(--transition);
        text-decoration: none;

        &:hover,
        &--active {
            color: var(--color-primary);
            background: rgba(244, 146, 107, 0.08);
        }
    }

    // Partie droite — flex: 1 pour occuper la moitié droite, contenu aligné à droite
    &__right {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
    }

    // Toggle langue
    &__lang {
        display: flex;
        align-items: center;
        background: var(--color-surface);
        border-radius: var(--radius-full);
        padding: 3px;
        gap: 2px;
    }

    &__lang-btn {
        padding: 5px 12px;
        border-radius: var(--radius-full);
        font-size: 0.8rem;
        font-weight: 700;
        // #4a4a6a sur #f7f8fc → ratio 7.9:1 (WCAG AA ✓)
        color: var(--color-text-secondary);
        transition: all var(--transition);
        cursor: pointer;
        border: none;
        background: none;
        font-family: inherit;

        &--active {
            background: white;
            // #764ba2 sur blanc → ratio 6.4:1 (WCAG AA ✓), remplace #667eea (ratio 3.66 ✗)
            color: var(--color-primary-dark);
            box-shadow: var(--shadow-sm);
        }
    }

    // ── Dropdown Explorer ──────────────────────────────────────
    &__explorer {
        position: relative;
    }

    &__explorer-trigger {
        display: flex;
        align-items: center;
        gap: 4px;
        cursor: pointer;
        border: none;
        background: none;
        font-family: inherit;
    }

    &__explorer-arrow {
        transition: transform var(--transition);
        flex-shrink: 0;

        &--open {
            transform: rotate(180deg);
        }
    }

    &__dropdown {
        position: absolute;
        top: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: white;
        border: 1px solid rgba(244, 146, 107, 0.15);
        border-radius: var(--radius-md);
        box-shadow: 0 8px 32px rgba(244, 146, 107, 0.12);
        padding: 6px;
        min-width: 180px;
        z-index: 200;

        // Masqué par défaut
        opacity: 0;
        pointer-events: none;
        transform: translateX(-50%) translateY(-6px);
        transition: opacity 0.18s ease, transform 0.18s ease;

        &--open {
            opacity: 1;
            pointer-events: auto;
            transform: translateX(-50%) translateY(0);
        }
    }

    &__dropdown-link {
        display: block;
        padding: 9px 14px;
        border-radius: var(--radius-sm);
        font-weight: 600;
        font-size: 0.875rem;
        color: var(--color-text-secondary);
        text-decoration: none;
        transition: all var(--transition);
        white-space: nowrap;

        &:hover,
        &--active {
            color: var(--color-primary);
            background: rgba(244, 146, 107, 0.08);
        }
    }

    // CTA — masqué sur mobile
    &__cta {
        display: none;

        @include m.respond-to(md) {
            display: inline-flex;
        }
    }

    // Hamburger — visible uniquement sur mobile
    &__hamburger {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 8px;
        border-radius: var(--radius-sm);
        cursor: pointer;
        border: none;
        background: none;

        @include m.respond-to(md) {
            display: none;
        }

        span {
            display: block;
            width: 22px;
            height: 2px;
            background: var(--color-text);
            border-radius: 2px;
            transition: all var(--transition);
        }

        // Animation croix
        &--open {
            span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            span:nth-child(2) {
                opacity: 0;
            }
            span:nth-child(3) {
                transform: rotate(-45deg) translate(5px, -5px);
            }
        }
    }
}

// ── Menu mobile ──────────────────────────────────────────────
.mobile-menu {
    position: fixed;
    top: var(--header-h);
    left: 0;
    right: 0;
    background: white;
    padding: 24px 20px;
    border-bottom: 1px solid var(--color-surface-dark);
    box-shadow: var(--shadow-md);
    z-index: 999;

    // Masqué par défaut avec slide up
    transform: translateY(-110%);
    opacity: 0;
    pointer-events: none;
    transition:
        transform 0.3s ease,
        opacity 0.3s ease;

    &--open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
    }

    // Masqué sur desktop
    @include m.respond-to(md) {
        display: none;
    }

    &__link {
        display: block;
        padding: 14px 0;
        font-weight: 600;
        font-size: 1rem;
        color: var(--color-text-secondary);
        border-bottom: 1px solid var(--color-surface);
        text-decoration: none;
        transition: color var(--transition);

        &:last-of-type {
            border-bottom: none;
        }

        &:hover {
            color: var(--color-primary);
        }
    }

    &__cta {
        margin-top: 20px;
        width: 100%;
        justify-content: center;
    }
}
</style>
