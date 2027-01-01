<template>
  <Layout>
    <template #not-found>
      <NotFound />
    </template>
    <!-- The language switcher: a globe in the nav bar (desktop) and a row of languages in the phone menu -->
    <template #nav-bar-content-after>
      <LangSwitcher variant="bar" />
    </template>
    <template #nav-screen-content-after>
      <LangSwitcher variant="screen" />
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </Layout>
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import LangSwitcher from './components/LangSwitcher.vue'
import NotFound from './components/NotFound.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useHeaderScroll } from './composables/useHeaderScroll'
import { useMenuDismiss } from './composables/useMenuDismiss'
import { useNavPill } from './composables/useNavPill'
import { usePointerGlow } from './composables/usePointerGlow'
import { useSmoothScroll } from './composables/useSmoothScroll'
import { useThemeSwitch } from './composables/useThemeSwitch'

const { Layout } = DefaultTheme

// Each of these is a small behaviour kept in composables/
useHeaderScroll() // tighter header after scrolling
usePointerGlow() // soft highlight on cards that follows the pointer
useMenuDismiss() // phone menu closes on outside tap / Esc
useNavPill() // highlight pill slides to the active nav link
useSmoothScroll() // eased mouse-wheel scrolling on every page
useThemeSwitch() // light/dark with the ring animation
</script>
