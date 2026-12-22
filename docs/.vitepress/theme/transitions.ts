import type { Router } from 'vitepress'
import type { ViewTransitionDocument } from './types'

// Smooth page changes using the browser's View Transitions API.
// Browsers without it simply change page as before.
export function setupPageTransitions(router: Router) {
  if (typeof document === 'undefined') return

  router.onAfterPageLoad = (href: string) => {
    const doc = document as ViewTransitionDocument
    const samePage = new URL(href, location.origin).pathname === router.route.path
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Skip the first load, in-page anchor jumps and reduced motion.
    if (!router.route.component || samePage || reduced || !doc.startViewTransition) return

    return new Promise<void>((resolve) => {
      doc.startViewTransition!(async () => {
        resolve() // let VitePress swap the page content now
        await new Promise((done) => setTimeout(done, 0)) // wait for Vue to draw it
        // VitePress scrolls to the top only after this. If we leave it, the browser photographs the
        // new page at the old scroll position and then it jumps. So go to the top before the photo.
        if (!new URL(href, location.origin).hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      })
    })
  }
}
