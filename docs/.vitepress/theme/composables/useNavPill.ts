import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'

// One highlight "pill" behind the nav links that slides to the active link when the page changes.
// This only measures: it sets two CSS variables (--pill-x, --pill-w) on the menu, and custom.css draws the pill.
export function useNavPill() {
  const route = useRoute()
  let ro: ResizeObserver | undefined

  const getMenu = () => document.querySelector<HTMLElement>('.VPNavBarMenu')

  function update() {
    const menu = getMenu()
    if (!menu) return
    // The active link, or the active dropdown's button
    const active = menu.querySelector<HTMLElement>('.VPNavBarMenuLink.active, .VPNavBarMenuGroup.active > .button')
    const box = menu.getBoundingClientRect()
    if (!active || box.width === 0) {
      menu.classList.remove('ql-pill-on')
      return
    }
    const r = active.getBoundingClientRect()
    menu.style.setProperty('--pill-x', `${r.left - box.left}px`)
    menu.style.setProperty('--pill-w', `${r.width}px`)
    menu.classList.add('ql-pill-on')
  }

  onMounted(() => {
    // First placement happens without sliding; the slide is switched on one frame later
    update()
    requestAnimationFrame(() => getMenu()?.classList.add('ql-pill-anim'))
    const menu = getMenu()
    if (menu) {
      ro = new ResizeObserver(update)
      ro.observe(menu)
    }
    // Web fonts change link widths when they arrive
    document.fonts?.ready.then(update)
  })

  watch(() => route.path, () => nextTick(update))
  onUnmounted(() => ro?.disconnect())
}
