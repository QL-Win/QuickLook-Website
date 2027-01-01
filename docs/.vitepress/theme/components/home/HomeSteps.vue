<template>
  <section class="wrap">
    <h2>{{ t('steps.heading') }}</h2>
    <div class="steps">
      <article v-for="(step, i) in howItWorksSteps" :key="step" class="ql-card step ql-reveal">
        <div class="vis">
          <div v-if="i === 0" class="list">
            <div><s />notes.md</div>
            <div class="on"><s />mountain-lake.jpg</div>
            <div><s />report.pdf</div>
          </div>
          <span v-else-if="i === 1" class="ql-key big">Space</span>
          <img v-else draggable="false" :src="withBase('/preview.webp')" alt="" loading="lazy" />
        </div>
        <h3>{{ t(`steps.${step}.title`) }}</h3>
        <p>{{ t(`steps.${step}.desc`) }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import { useT } from '../../composables/useT'
import { howItWorksSteps } from '../../data/home'

const { t } = useT()
</script>

<style scoped>
.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.step {
  padding: 0 30px 30px;
}

.step p {
  font-size: 14.5px;
  line-height: 1.6;
}

.step .vis {
  height: 200px;
  display: grid;
  place-items: center;
}

.step img {
  width: 100%;
  max-width: 220px;
  height: 132px;
  object-fit: cover;
  border-radius: var(--ql-r-md);
  box-shadow: 0 0 0 6px var(--ql-glass), var(--ql-shadow);
}

.big {
  width: 100%;
  max-width: 220px;
  height: 76px;
}

.list {
  width: 100%;
  max-width: 220px;
  padding: 8px;
  border-radius: var(--ql-r-md);
  background: var(--ql-glass);
  box-shadow: var(--ql-shadow);
  font-size: 12px;
}

.list div {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 7px 10px;
  border-radius: var(--ql-r-xs);
}

.list .on {
  background: #0063af;
  color: #fff;
}

.list s {
  width: 13px;
  height: 16px;
  border-radius: 3px;
  background: #93a6c9;
}

@media (max-width: 860px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
