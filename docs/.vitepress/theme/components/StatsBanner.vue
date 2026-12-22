<template>
  <div class="stats-wrap">
    <div class="ql-card stat ql-reveal" v-for="(s, i) in statItems" :key="i"
      :style="{ transitionDelay: i * 0.08 + 's' }" :ref="(el) => {
        if (el) cardRefs[i] = el as HTMLElement;
      }
        ">
      <div class="val">
        <ClientOnly>
          <CountUp v-if="s.numeric && s.raw > 0" :endVal="s.raw" :duration="2.2" :options="{
            separator: ',',
            suffix: s.suffix,
            decimalPlaces: s.decimals,
          }" :ref="(el) => {
            if (el) countRefs[i] = el;
          }
            " />
          <span v-else-if="s.numeric">{{ s.v }}</span>
          <template #fallback>{{ s.v }}</template>
        </ClientOnly>
        <span v-if="!s.numeric">{{ s.v }}</span>
      </div>
      <div class="lbl">{{ s.l }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, defineAsyncComponent } from "vue";
import { useRepoStats } from "../composables/useRepoStats.ts";

const CountUp = defineAsyncComponent(() =>
  import('vue-countup-v3').then(m => m.ICountUp ?? m.default ?? m)
)

const { stats: repoStats, fetchRepoStats } = useRepoStats();

const cardRefs = ref<HTMLElement[]>([]);
// The CountUp components; each one has a start() method that plays its count-up
const countRefs = ref<{ start?: () => void }[]>([]);

const statItems = computed(() => [
  {
    v: repoStats.value?.starsFormatted.display ?? "...",
    raw: repoStats.value?.starsFormatted.endVal ?? 0,
    suffix: repoStats.value?.starsFormatted.suffix ?? "k",
    decimals: repoStats.value?.starsFormatted.decimals ?? 1,
    numeric: true,
    l: "GitHub Stars",
  },
  {
    v: repoStats.value?.forksFormatted.display ?? "...",
    raw: repoStats.value?.forksFormatted.endVal ?? 0,
    suffix: repoStats.value?.forksFormatted.suffix ?? "k",
    decimals: repoStats.value?.forksFormatted.decimals ?? 1,
    numeric: true,
    l: "Forks",
  },
  {
    v: "300+",
    raw: 300,
    suffix: "+",
    decimals: 0,
    numeric: true,
    l: "File Formats",
  },
  {
    v: "Free",
    raw: 0,
    suffix: "",
    decimals: 0,
    numeric: false,
    l: "Always & Forever",
  },
]);

onMounted(async () => {
  await fetchRepoStats();

  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          const idx = cardRefs.value.indexOf(e.target as HTMLElement);
          if (idx !== -1) {
            // small delay so CountUp has mounted before we call start
            setTimeout(() => countRefs.value[idx]?.start?.(), 150);
          }
          obs.unobserve(e.target);
        }
      }),
    { threshold: 0.3 },
  );
  cardRefs.value.forEach((el) => el && obs.observe(el));
});
</script>

<style scoped>
.stats-wrap {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin: 1.5rem 0;
}

@media (min-width: 640px) {
  .stats-wrap {
    grid-template-columns: repeat(4, 1fr);
  }
}

.stat {
  padding: 20px 12px;
  text-align: center;
}

.val {
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.lbl {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
</style>
