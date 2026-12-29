import { onMounted, onUnmounted, ref, type Ref } from 'vue'

// The Space key behaviour of the home page demo.
// Pressing Space (or clicking the on-screen key) opens and closes the preview windows.
// While the scene is on screen, Space toggles the demo instead of scrolling the page.
export function useSpaceToggle(scene: Ref<HTMLElement | null>) {
  const open = ref(true)
  const pulse = ref(0) // changes on every press, which replays the ripple
  const pressed = ref(false) // the on-screen key looks pushed in while Space is held

  function toggle() {
    open.value = !open.value
    pulse.value++
  }

  function isTyping(el: EventTarget | null) {
    return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|A|BUTTON)$/.test(el.tagName))
  }

  // "On screen" = the scene covers the middle of the window
  function sceneInView() {
    const box = scene.value?.getBoundingClientRect()
    return !!box && box.top < window.innerHeight * 0.55 && box.bottom > window.innerHeight * 0.45
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.code !== 'Space' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
    // Buttons and links already handle Space themselves (the demo key included)
    if (isTyping(event.target) || !sceneInView()) return
    event.preventDefault() // stops the page scrolling
    pressed.value = true
    toggle()
  }

  function onKeyUp(event: KeyboardEvent) {
    if (event.code === 'Space') pressed.value = false
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
  })

  return { open, pulse, pressed, toggle }
}
