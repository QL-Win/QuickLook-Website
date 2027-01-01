<template>
  <!-- A real link, so it still works if JavaScript has not loaded yet. -->
  <a href="https://github.com/QL-Win/QuickLook/releases"
    :class="{ busy: downloadState === 'preparing', done: downloadState === 'started' }"
    :aria-busy="downloadState === 'preparing'" @click.prevent="downloadLatest">
    <!-- Both texts sit in the same spot, so the button never changes size while it works -->
    <span class="dl">
      <span class="dl-idle">
        <slot />
      </span>
      <span class="dl-state" aria-live="polite">
        <i v-if="downloadState === 'preparing'" class="spin" aria-hidden="true" />
        <svg v-else-if="downloadState === 'started'" class="tick" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
        {{ downloadState === 'preparing' ? t('download.preparing') : downloadState === 'started' ? t('download.started') : '' }}
      </span>
    </span>
  </a>
</template>

<script setup lang="ts">
import { useRelease } from '../composables/useRelease'
import { useT } from '../composables/useT'

const { t } = useT()

const { downloadLatest, downloadState } = useRelease()
</script>

<style scoped>
.dl {
  display: inline-grid;
  place-items: center;
}

.dl>* {
  grid-area: 1 / 1;
  transition: opacity 0.25s, transform 0.35s var(--ql-spring);
}

.dl-state {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(8px);
}

.busy .dl-idle,
.done .dl-idle {
  opacity: 0;
  transform: translateY(-8px);
}

.busy .dl-state,
.done .dl-state {
  opacity: 1;
  transform: none;
}

/* Preparing: a spinning ring, and the button softly pulses */
.spin {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-right-color: transparent;
  animation: dl-spin 0.7s linear infinite;
}

@keyframes dl-spin {
  to {
    transform: rotate(360deg);
  }
}

.busy {
  pointer-events: none;
  animation: dl-pulse 1.1s ease-in-out infinite;
}

@keyframes dl-pulse {
  50% {
    filter: brightness(1.18);
  }
}

/* Started: the ring stops and a tick draws itself */
.tick {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: dl-tick 0.4s ease-out 0.05s forwards;
}

@keyframes dl-tick {
  to {
    stroke-dashoffset: 0;
  }
}

.done {
  pointer-events: none;
}
</style>