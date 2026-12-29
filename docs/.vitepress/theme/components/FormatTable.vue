<template>
  <div class="fmt-grid">
    <div v-for="(cat, i) in cats" :key="cat.name" class="ql-card fmt-card ql-reveal"
      :style="{ transitionDelay: i * 0.05 + 's' }">
      <div class="fmt-top">
        <div class="fmt-icon ql-icon">
          <component :is="cat.icon" :size="20" :stroke-width="2" color="white" />
        </div>
        <!-- Total number of types in this group (shown + "more"); video and audio only list examples -->
        <div class="fmt-count">
          <b>{{ cat.more !== undefined || cat.exts.length ? total(cat) : '' }}</b>
          <span>{{ hasTotal(cat) ? 'types' : 'most formats' }}</span>
        </div>
      </div>

      <div class="fmt-name">{{ cat.name }}</div>

      <div class="fmt-exts">
        <code v-for="e in cat.exts" :key="e">{{ e }}</code>
        <span v-if="cat.more" class="fmt-more">+{{ cat.more }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import { cats } from '../data/formats'

// Cards fade in as they scroll into view
useReveal('.ql-reveal')

// Video and audio have no "more" count (the official list only gives examples)
const hasTotal = (cat: (typeof cats)[number]) => !['Video', 'Audio'].includes(cat.name)
const total = (cat: (typeof cats)[number]) => (hasTotal(cat) ? cat.exts.length + (cat.more ?? 0) : '')
</script>

<style scoped>
.fmt-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 1.5rem 0;
}

@media (min-width: 640px) {
  .fmt-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* One accent only (the brand blue). Premium here = restraint: hairlines, soft depth, tidy numbers. */
.fmt-card {
  position: relative;
  overflow: hidden;
  padding: 20px 20px 22px;
}

/* Faint brand-blue light that fades in from the top edge on hover */
.fmt-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(120% 70% at 50% -10%, var(--ql-spot), transparent 70%);
  opacity: 0;
  transition: opacity 0.5s var(--ql-ease);
}

.fmt-card:hover::after {
  opacity: 1;
}

body .fmt-card.fmt-card {
  transition: transform 0.45s var(--ql-ease), box-shadow 0.45s var(--ql-ease), opacity 0.6s var(--ql-ease), translate 0.6s var(--ql-ease);
}

body .fmt-card.fmt-card:hover {
  transform: translateY(-3px);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ql-link) 38%, transparent), inset 0 1px 0 var(--ql-highlight), 0 24px 44px -26px var(--ql-glow);
}

.fmt-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fmt-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--ql-r-sm);
}

/* The count: quiet label, strong number. Video and audio only say "most formats". */
.fmt-count {
  display: flex;
  align-items: baseline;
  gap: 6px;
  line-height: 1;
}

.fmt-count b {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-1);
}

.fmt-count span {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.fmt-count b:empty {
  display: none;
}

.fmt-name {
  position: relative;
  z-index: 1;
  margin: 18px 0 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

/* A hairline between the title and the extensions gives the card a clear top and bottom */
.fmt-exts {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--ql-line);
}

/* Extension chips: slightly raised (soft gradient, 1px top highlight). On card hover they light up
   brand blue one after another; the delay is only on hover-in, so they fade out together. */
.vp-doc .fmt-exts code {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: var(--ql-r-xs);
  color: var(--vp-c-text-2);
  background: linear-gradient(180deg, color-mix(in srgb, #fff 6%, transparent), color-mix(in srgb, var(--vp-c-brand-1) 4%, transparent)), var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line), inset 0 1px 0 var(--ql-edge), 0 1px 2px rgba(10, 30, 70, 0.1);
  transition: color 0.3s, box-shadow 0.3s;
}

.fmt-card:hover .fmt-exts code {
  color: var(--vp-c-brand-1);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent), inset 0 1px 0 var(--ql-edge), 0 1px 2px rgba(10, 30, 70, 0.1);
  transition-delay: calc(var(--n, 0) * 35ms);
}

.fmt-exts code:nth-child(1) {
  --n: 0;
}

.fmt-exts code:nth-child(2) {
  --n: 1;
}

.fmt-exts code:nth-child(3) {
  --n: 2;
}

.fmt-exts code:nth-child(4) {
  --n: 3;
}

.fmt-exts code:nth-child(5) {
  --n: 4;
}

.fmt-exts code:nth-child(6) {
  --n: 5;
}

.fmt-exts code:nth-child(7) {
  --n: 6;
}

.fmt-exts code:nth-child(n+8) {
  --n: 7;
}

/* "+24": a soft brand-tinted chip, so it reads as "more" and not as another file type */
.fmt-more {
  display: inline-flex;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: var(--ql-r-xs);
  color: var(--ql-link);
  background: var(--vp-c-brand-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  body .fmt-card.fmt-card:hover {
    transform: none;
  }
}
</style>
