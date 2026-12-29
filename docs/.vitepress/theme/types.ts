// Shared types for the theme

// Not every browser has the View Transitions API, so `startViewTransition` is marked optional.
// Code that calls it first checks that the browser supports it.
export type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => { finished: Promise<unknown> }
}
