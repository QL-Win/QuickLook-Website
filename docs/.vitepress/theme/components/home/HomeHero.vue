<template>
  <!-- <main> gives screen readers the "main content" landmark that the home page was missing -->
  <main class="ql-home">
    <HomeDemo />
    <HomeStats />
    <HomeFeatures />
    <HomeSteps />
    <HomeFormats />
    <HomeCta />
  </main>
</template>

<script setup lang="ts">
// The home page is just these sections in order. Each one lives in its own file in this folder.
// Shared home styles (headings, buttons, page width) are in theme/custom.css, section 10.
import { useReveal } from '../../composables/useReveal'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import HomeDemo from './HomeDemo.vue'
import HomeStats from './HomeStats.vue'
import HomeFeatures from './HomeFeatures.vue'
import HomeSteps from './HomeSteps.vue'
import HomeFormats from './HomeFormats.vue'
import HomeCta from './HomeCta.vue'

// Cards and chips fade in as they scroll into view
useReveal('.ql-home .ql-reveal')

// Eased mouse-wheel scrolling on this page only
useSmoothScroll()
</script>