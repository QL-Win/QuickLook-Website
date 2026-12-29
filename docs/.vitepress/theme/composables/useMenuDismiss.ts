import { onMounted, onUnmounted } from 'vue'

// Closes the phone menu when you tap outside it or press Esc.
// VitePress keeps the open/closed state to itself, so we press its hamburger button for it.
export function useMenuDismiss() {
  const hamburger = () => document.querySelector<HTMLElement>('.VPNavBarHamburger')
  const menuIsOpen = () => hamburger()?.getAttribute('aria-expanded') === 'true'

  function onOutsideClick(event: MouseEvent) {
    if (!menuIsOpen()) return
    const target = event.target as Element
    // Taps inside the menu, and on the hamburger itself (which toggles), are left alone
    if (target.closest('.VPNavScreen, .VPNavBarHamburger')) return
    // Capture phase: stop the tap from also following a link on the page underneath
    event.preventDefault()
    event.stopPropagation()
    hamburger()?.click()
  }

  function onEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuIsOpen()) hamburger()?.click()
  }

  onMounted(() => {
    document.addEventListener('click', onOutsideClick, true)
    document.addEventListener('keydown', onEscape)
  })
  onUnmounted(() => {
    document.removeEventListener('click', onOutsideClick, true)
    document.removeEventListener('keydown', onEscape)
  })
}
