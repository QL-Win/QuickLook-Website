import { nextTick, provide } from 'vue'
import { useData } from 'vitepress'
import type { ViewTransitionDocument } from '../types'

// The light/dark switch: a ring of light spreads out from the button (see custom.css, section 7).
// VitePress's switch calls "toggle-appearance" instead of flipping the theme instantly, so we provide our own.
export function useThemeSwitch() {
  const { isDark } = useData()
  let switching = false

  provide('toggle-appearance', async (event?: MouseEvent) => {
    if (switching) return

    const canAnimate =
      'startViewTransition' in document &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Old browsers and "reduce motion": just switch
    if (!canAnimate) {
      isDark.value = !isDark.value
      return
    }

    // Start the ring at the click. A keyboard "click" reports 0, so use the top right.
    const x = event?.clientX || window.innerWidth - 80
    const y = event?.clientY || 40
    // Distance to the farthest corner, plus the width of the soft edge
    const max = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 170

    const root = document.documentElement
    root.style.setProperty('--ql-x', `${x}px`)
    root.style.setProperty('--ql-y', `${y}px`)
    root.style.setProperty('--ql-max', `${max}px`)
    root.classList.add('ql-theme')

    // The glow that rides on the edge of the circle
    const ring = document.createElement('div')
    ring.className = 'ql-ring'
    ring.setAttribute('aria-hidden', 'true')
    document.body.append(ring)
    switching = true

    // The browser photographs the old theme, we switch, then CSS reveals the new one.
    const transition = (document as ViewTransitionDocument).startViewTransition!(async () => {
      isDark.value = !isDark.value
      await nextTick()
    })

    transition.finished.finally(() => {
      root.classList.remove('ql-theme')
      ring.remove()
      switching = false
    })
  })
}
