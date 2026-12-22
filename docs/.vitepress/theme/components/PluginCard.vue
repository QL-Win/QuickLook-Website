<template>
  <div class="plugins-grid">
    <a v-for="p in plugins" :key="p.name" :href="p.url" target="_blank" class="ql-card plugin-card ql-reveal"
      :style="{ '--d': p.delay }">
      <div class="p-top">
        <div class="p-icon ql-icon">
          <component :is="p.icon" :size="22" :stroke-width="2" color="white" />
        </div>
        <div class="p-body">
          <div class="p-name">{{ p.name }}</div>
          <div class="p-author">by {{ p.author }}</div>
          <p class="p-desc">{{ p.desc }}</p>
        </div>
        <span class="p-go" aria-hidden="true">
          <ArrowUpRight :size="15" :stroke-width="2" />
        </span>
      </div>
      <div class="p-exts">
        <code v-for="e in p.exts" :key="e">{{ e }}</code>
      </div>
    </a>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { useReveal } from '../composables/useReveal'
import { plugins } from '../data/plugins'

// Cards fade in as they scroll into view
useReveal('.ql-reveal', 0.08)
</script>

<style scoped>
.plugins-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 1.25rem 0;
}

@media (min-width: 540px) {
  .plugins-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Equal-height cards: the extensions footer always sits at the bottom */
.vp-doc .plugin-card {
  /* VitePress gives every link `transition: color, opacity` which would switch off the hover animation, so it is set again here.
     The stagger delay only applies to the fade-in, never to hover. */
  transition: opacity 0.6s var(--ql-ease) var(--d, 0s), transform 0.6s var(--ql-ease) var(--d, 0s), translate 0.35s var(--ql-ease), box-shadow 0.35s var(--ql-ease), color 0.25s, scale 0.4s var(--ql-spring);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0;
  color: inherit;
  font-weight: 400;
  box-shadow: inset 0 0 0 1px var(--ql-line), inset 0 1px 0 var(--ql-highlight);
}

/* Pressed: same list, but the scale part is quick (0.1s). The release above is the springy one. */
@media (prefers-reduced-motion: no-preference) {
  .vp-doc a.plugin-card:active {
    transition: opacity 0.6s var(--ql-ease) var(--d, 0s), transform 0.6s var(--ql-ease) var(--d, 0s), translate 0.35s var(--ql-ease), box-shadow 0.35s var(--ql-ease), color 0.25s, scale 0.1s ease-out;
  }
}

.plugin-card::before {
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

.vp-doc a.plugin-card:hover {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ql-link) 45%, transparent), inset 0 1px 0 var(--ql-highlight), var(--ql-shadow);
}

.p-top {
  position: relative;
  flex: 1;
  display: flex;
  gap: 16px;
  padding: 22px 56px 18px 22px;
}

.p-icon {
  width: 46px;
  height: 46px;
  border-radius: var(--ql-r-md);
}

.p-icon svg {
  width: 22px;
  height: 22px;
}

.p-name {
  font-weight: 620;
  font-size: 16px;
  letter-spacing: -0.012em;
  color: var(--vp-c-text-1);
}

.p-author {
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin: 2px 0 8px;
}

.vp-doc .p-desc {
  font-size: 13.5px;
  line-height: 1.55;
  margin: 0;
}

/* Round arrow: fills with the brand blue when the card is hovered */
.p-go {
  position: absolute;
  right: 20px;
  top: 20px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--vp-c-text-3);
  box-shadow: inset 0 0 0 1px var(--ql-line);
  transition: color 0.3s var(--ql-ease), background 0.3s var(--ql-ease), box-shadow 0.3s var(--ql-ease), transform 0.3s var(--ql-ease);
}

.plugin-card:hover .p-go {
  color: #fff;
  background: linear-gradient(160deg, #2b95e8, #005494);
  box-shadow: none;
  transform: translate(2px, -2px);
}

.p-exts {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 14px 22px 18px;
  border-top: 1px solid var(--ql-line);
  background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--ql-chip) 60%, transparent));
}

.vp-doc .p-exts code {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: var(--ql-r-xs);
  color: var(--vp-c-text-2);
  background: var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line);
}

@media (prefers-reduced-motion: reduce) {
  .plugin-card:hover .p-go {
    transform: none;
  }
}
</style>
