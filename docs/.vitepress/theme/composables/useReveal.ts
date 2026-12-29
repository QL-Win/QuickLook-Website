import { onMounted, onUnmounted } from 'vue'

// Fades elements in the first time they scroll into view.
// Anything matching `selector` that has the class "ql-reveal" gets "visible" added (see custom.css).
export function useReveal(selector: string, threshold = 0.1) {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('visible')
          observer?.unobserve(entry.target)
        }),
      { threshold },
    )
    document.querySelectorAll(selector).forEach((el) => observer!.observe(el))
  })

  onUnmounted(() => observer?.disconnect())
}
