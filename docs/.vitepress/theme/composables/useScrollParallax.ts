import { onMounted, onUnmounted, ref } from 'vue'

// How far the page has scrolled (capped), so floating windows can drift as you scroll.
// Skipped when the visitor asked for reduced motion.
export function useScrollParallax(max = 900) {
  const scroll = ref(0)
  let frame = 0

  // At most one update per frame, so scrolling stays smooth
  function onScroll() {
    if (frame) return
    frame = requestAnimationFrame(() => {
      scroll.value = Math.min(window.scrollY, max)
      frame = 0
    })
  }

  onMounted(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.addEventListener('scroll', onScroll, { passive: true })
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  })

  return scroll
}
