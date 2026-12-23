<script setup lang="ts">
// A row of rounded "pill" links, used for the "Learn more" / "Next steps" lists at the end of a docs page.
//   <LearnMore :links="[{ text: 'Plugins', href: '/features/plugins', icon: 'puzzle' }]" />
import type { Component } from 'vue'
import { withBase } from 'vitepress'
import { ArrowRight, ArrowUpRight, BookOpen, Cpu, Download, FileText, Keyboard, LayoutGrid, LifeBuoy, Puzzle } from '@lucide/vue'

interface LearnLink {
  text: string
  href: string
  icon?: keyof typeof icons
}

// Icons a page can ask for by name. Add more here when a page needs one.
const icons = {
  file: FileText,
  puzzle: Puzzle,
  keyboard: Keyboard,
  download: Download,
  features: LayoutGrid,
  requirements: Cpu,
  book: BookOpen,
  help: LifeBuoy,
} satisfies Record<string, Component>

defineProps<{ links: LearnLink[] }>()

// Links to other sites open in a new tab and get a diagonal arrow
const isExternal = (href: string) => /^https?:\/\//.test(href)
</script>

<template>
  <nav class="learn-more" aria-label="Related pages">
    <!-- withBase adds the site's base path (for example /QuickLook/) when the site is not served from the root -->
    <a v-for="l in links" :key="l.href" :href="withBase(l.href)" class="lm-pill"
      :target="isExternal(l.href) ? '_blank' : undefined" :rel="isExternal(l.href) ? 'noopener noreferrer' : undefined">
      <span v-if="l.icon" class="lm-icon">
        <component :is="icons[l.icon]" :size="15" :stroke-width="2" />
      </span>
      <span class="lm-text">{{ l.text }}</span>
      <component :is="isExternal(l.href) ? ArrowUpRight : ArrowRight" class="lm-arrow" :size="15" :stroke-width="2" />
    </a>
  </nav>
</template>

<style scoped>
.learn-more {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 16px 0 0;
}

.lm-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px 9px 10px;
  border-radius: var(--ql-r-pill);
  border: 1px solid var(--ql-line);
  background: var(--ql-card);
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.005em;
  transition: border-color 0.3s var(--ql-ease), background-color 0.3s var(--ql-ease), box-shadow 0.3s var(--ql-ease), translate 0.35s var(--ql-ease), scale 0.4s var(--ql-spring);
}

/* The doc text's own link style (blue, underline on hover) would otherwise win on specificity */
.vp-doc .lm-pill,
.vp-doc .lm-pill:hover {
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-weight: 600;
}

/* Pills without an icon need a little more room on the left */
.lm-pill:not(:has(.lm-icon)) {
  padding-left: 16px;
}

.lm-icon {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.lm-arrow {
  color: var(--vp-c-text-3);
  transition: transform 0.3s var(--ql-ease), color 0.3s var(--ql-ease);
}

@media (hover: hover) {
  .lm-pill:hover {
    border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, var(--ql-line));
    translate: 0 -2px;
  }

  .lm-pill:hover .lm-arrow {
    color: var(--vp-c-brand-1);
    transform: translateX(3px);
  }

  .lm-pill[target="_blank"]:hover .lm-arrow {
    transform: translate(2px, -2px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .lm-pill:active {
    scale: 0.97;
    transition: border-color 0.3s var(--ql-ease), background-color 0.3s var(--ql-ease), translate 0.35s var(--ql-ease), scale 0.1s ease-out;
  }
}

@media (prefers-reduced-motion: reduce) {

  .lm-pill,
  .lm-arrow {
    transition: none;
  }

  .lm-pill:hover {
    translate: none;
  }
}
</style>
