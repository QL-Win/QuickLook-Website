import { onMounted, onUnmounted } from 'vue'

// Tells the card under the pointer where the pointer is (--mx, --my), for the soft highlight in CSS.
export function usePointerGlow() {
  function onPointerMove(event: PointerEvent) {
    const card = (event.target as Element).closest<HTMLElement>('.ql-card')
    if (!card) return
    const box = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - box.left}px`)
    card.style.setProperty('--my', `${event.clientY - box.top}px`)
  }

  onMounted(() => window.addEventListener('pointermove', onPointerMove, { passive: true }))
  onUnmounted(() => window.removeEventListener('pointermove', onPointerMove))
}
