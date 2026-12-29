<template>
  <div class="stats">
    <div class="panel">
      <StatsBanner />
    </div>
  </div>
</template>

<script setup lang="ts">
import StatsBanner from '../StatsBanner.vue'
</script>

<style scoped>
.stats {
  position: relative;
  max-width: 1140px;
  margin: 0 auto 120px;
  padding: 0 20px;
}

.panel {
  border-radius: var(--ql-r-xl);
  padding: 14px 8px;
  background: var(--ql-card);
  box-shadow: inset 0 0 0 1px var(--ql-line), inset 0 1px 0 var(--ql-highlight);
}

/* The stats banner draws its own cards; here they become one flat panel with dividers */
.panel :deep(.stats-wrap) {
  margin: 0;
  gap: 0;
}

.stats :deep(.stat) {
  background: none;
  box-shadow: none;
}

.stats :deep(.stat::after) {
  display: none;
}

.stats :deep(.val) {
  font-size: clamp(2rem, 4.4vw, 3.25rem);
}

@media (min-width: 640px) {
  .stats :deep(.stat + .stat) {
    border-left: 1px solid var(--ql-line);
    border-radius: 0;
  }
}

/* Keeps the stats panel from touching the Space key above it */
@media (max-width: 1000px) {
  .stats {
    margin-top: 34px;
  }
}

@media (max-width: 860px) {
  .stats {
    margin-bottom: 80px;
  }
}
</style>
