import { onMounted, onUnmounted } from 'vue'

// Adds the class "ql-scrolled" to <html> once the page has moved, so CSS can tighten the header.
export function useHeaderScroll() {
  const update = () => document.documentElement.classList.toggle('ql-scrolled', window.scrollY > 24)

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })
  onUnmounted(() => window.removeEventListener('scroll', update))
}
