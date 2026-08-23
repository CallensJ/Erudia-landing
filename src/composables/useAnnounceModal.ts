// useAnnounceModal.ts — Composable singleton pour la modal d'annonce v1.4
// Affichée à chaque chargement de page (pas de persistance "vue") — annonce
// volontairement insistante pendant la période de transition vers la v1.4.
// Intègre le tracking GA4 cta_click à l'ouverture/fermeture.
import { ref } from 'vue'
import { useAnalytics } from '@/composables/useAnalytics'

const isOpen = ref(false)

export function useAnnounceModal() {
  const { trackCtaClick } = useAnalytics()

  function openModal() {
    isOpen.value = true
  }

  function closeModal() {
    isOpen.value = false
  }

  /**
   * @param label  Identifiant du bouton CTA (ex: 'announce_primary', 'announce_close').
   */
  function trackAnnounceCta(label: string) {
    trackCtaClick(label)
  }

  return { isOpen, openModal, closeModal, trackAnnounceCta }
}
