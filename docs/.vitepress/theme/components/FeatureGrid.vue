<template>
  <div class="feature-grid">
    <div class="ql-card feat-card ql-reveal" v-for="(f, i) in features" :key="i" :style="{ '--d': i * 0.07 + 's' }">
      <div class="feat-icon ql-icon">
        <component :is="f.icon" :size="24" :stroke-width="2" color="white" />
      </div>
      <h3 class="feat-title">{{ f.title }}</h3>
      <p class="feat-desc">{{ f.desc }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import { features } from '../data/features'

// Cards fade in as they scroll into view
useReveal('.ql-reveal')
</script>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 1.5rem 0;
}

@media (min-width: 540px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 900px) {
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feat-card {
  /* The stagger delay only applies to the fade-in, never to hover (an inline transition-delay would delay hover too) */
  transition: opacity 0.6s var(--ql-ease) var(--d, 0s), transform 0.6s var(--ql-ease) var(--d, 0s), translate 0.35s var(--ql-ease), box-shadow 0.35s var(--ql-ease);
  overflow: hidden;
  padding: 22px 22px 24px;
  box-shadow: inset 0 0 0 1px var(--ql-line), inset 0 1px 0 var(--ql-highlight);
}

/* A faint dot pattern that fades out from the top-right corner gives the flat card some texture */
.feat-card::before {
  content: "";
  position: absolute;
  right: -1px;
  top: -1px;
  width: 150px;
  height: 110px;
  pointer-events: none;
  background-image: radial-gradient(var(--ql-line) 1.2px, transparent 1.4px);
  background-size: 12px 12px;
  -webkit-mask-image: radial-gradient(circle at 100% 0, #000, transparent 72%);
  mask-image: radial-gradient(circle at 100% 0, #000, transparent 72%);
}

.feat-card:hover {
  translate: 0 -4px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ql-link) 45%, transparent), inset 0 1px 0 var(--ql-highlight), var(--ql-shadow);
}

.feat-icon {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: var(--ql-r-md);
}

/* Thin ring around the icon */
.feat-icon::after {
  content: "";
  position: absolute;
  inset: -5px;
  border-radius: calc(var(--ql-r-md) + 5px);
  box-shadow: 0 0 0 1px var(--ql-line);
}

.feat-icon svg {
  width: 22px;
  height: 22px;
}

.vp-doc .feat-title {
  font-size: 15.5px;
  font-weight: 620;
  letter-spacing: -0.012em;
  margin: 20px 0 8px;
}

.vp-doc .feat-desc {
  position: relative;
  font-size: 13.5px;
  line-height: 1.6;
  margin: 0;
}
</style>
