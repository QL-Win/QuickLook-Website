<template>
  <section class="wrap">
    <h2>{{ t('formats.heading') }}</h2>
    <p class="sub">{{ t('formats.sub') }}</p>
    <div class="chips">
      <span v-for="(f, i) in formatChips" :key="f" class="chip ql-reveal" :style="{ transitionDelay: i * 0.03 + 's' }">
        <s :class="'c' + (i % 4)" />{{ t('formats.' + f) }}
      </span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useT } from '../../composables/useT'
import { formatChips } from '../../data/home'

const { t } = useT()
</script>

<style scoped>
.ql-home .sub {
  margin: -32px 0 40px;
  text-align: center;
  font-size: 18px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  max-width: 960px;
  margin: 0 auto;
}

.chip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 24px 15px 17px;
  border-radius: var(--ql-r-lg);
  background: var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line);
  font-weight: 500;
  font-size: 15px;
}

.chip s {
  width: 22px;
  height: 28px;
  border-radius: 4px 9px 4px 4px;
}
</style>
