import { onBeforeUnmount, onMounted } from 'vue'
import type Lenis from 'lenis'

// Smooth, eased mouse-wheel scrolling for the whole site (called once, in Layout.vue).
// Lenis takes over the wheel and moves the page itself a little each frame; everything else
// (the scrollbar, keyboard, Ctrl+F, the "scrolled" navbar) keeps working because the page is
// still scrolled natively.
// Kept outside the function so scrollToTop() below can use it too. It stays null on the server,
// on touch devices and for people who asked for less motion.
let lenis: Lenis | null = null

export function scrollToTop() {
    if (lenis) {
        lenis.scrollTo(0)
        return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

export function useSmoothScroll() {
    let frame = 0

    onMounted(async () => {
        // Skip for people who asked for less motion, and on touch devices (already smooth)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        if (reduced || !finePointer) return

        // Loaded after the page is ready, so it never blocks the first paint, and skipped entirely when not needed
        const { default: LenisCtor } = await import('lenis')
        lenis = new LenisCtor({
            duration: 1.1,
            // Ease out: fast at the start, settling gently at the end
            easing: (t: number) => 1 - Math.pow(1 - t, 3.2),
            wheelMultiplier: 1,
            // These areas scroll on their own, so Lenis must leave the wheel alone there
            prevent: (node: HTMLElement) =>
                !!node.closest('.VPLocalSearchBox, .VPNavScreen, .VPMenu, .VPSidebar, pre, [data-lenis-prevent]'),
        })

        const raf = (time: number) => {
            lenis?.raf(time)
            frame = requestAnimationFrame(raf)
        }
        frame = requestAnimationFrame(raf)
    })

    onBeforeUnmount(() => {
        cancelAnimationFrame(frame)
        lenis?.destroy()
        lenis = null
    })
}