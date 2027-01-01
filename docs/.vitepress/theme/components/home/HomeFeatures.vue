<template>
  <!-- Titles and text come from the locales/*/messages.json files; the little picture on each card is chosen by its position -->
  <section class="wrap bento">
    <!-- Invisible heading so the page goes h1 -> h2 -> h3 without skipping a level -->
    <h2 class="sr-only">{{ t('features.heading') }}</h2>
    <article v-for="(key, i) in featureKeys" :key="key" class="ql-card tile ql-reveal" :class="'t' + i">
      <div v-if="i === 0" class="vis rings">
        <i /><i /><i />
        <span class="ql-key cap">Space</span>
      </div>
      <div v-else-if="i === 1" class="vis files">
        <span v-for="(e, n) in fileExtensions" :key="e" :class="'c' + ((n * 3) % 4)">{{ e }}</span>
      </div>
      <div v-else-if="i === 2" class="vis plugins">
        <div v-for="(p, n) in featurePlugins" :key="p[0]"><s :class="'c' + n" />{{ p[0] }}<em>{{ p[1] }}</em></div>
      </div>
      <div v-else-if="i === 3" class="vis">
        <div class="split">
          <i /><i /><i /><i />
          <img :src="withBase('/preview.webp')" alt="" loading="lazy" />
        </div>
      </div>
      <div v-else-if="i === 4" class="vis caps">
        <div v-for="k in shortcutKeys" :key="k[0]"><span class="ql-key">{{ k[0] }}</span><small>{{ t(k[1]) }}</small>
        </div>
      </div>
      <div v-else class="vis licence">GPL-3.0</div>
      <div class="txt">
        <h3>{{ t(`features.${key}.title`) }}</h3>
        <p>{{ t(`features.${key}.details`) }}</p>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import { useT } from '../../composables/useT'
import { featureKeys, featurePlugins, fileExtensions, shortcutKeys } from '../../data/home'

const { t } = useT()
</script>

<style scoped>
/* Hidden from view, still read by screen readers */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.bento {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.tile {
  position: relative;
  overflow: hidden;
  grid-column: span 2;
}

.t0,
.t1 {
  grid-column: span 3;
}

.t5 {
  grid-column: span 6;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 28px 0;
}

.tile .vis {
  position: relative;
  height: 270px;
}

.txt {
  padding: 0 30px 30px;
}

.t5 .txt {
  padding-bottom: 0;
}

.t5 .vis {
  height: auto;
}

.tile p {
  font-size: 14.5px;
  line-height: 1.6;
}

.licence {
  text-align: center;
  font-size: clamp(3.5rem, 9vw, 7rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 1.2;
  background: linear-gradient(180deg, #2b95e8, #00528f);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.rings {
  display: grid;
  place-items: center;
}

.rings i {
  position: absolute;
  width: 290px;
  height: 150px;
  border-radius: 40px;
  border: 1px solid rgba(43, 149, 232, 0.45);
  animation: ripple 3.6s ease-out infinite;
}

.rings i:nth-child(2) {
  animation-delay: 1.2s;
}

.rings i:nth-child(3) {
  animation-delay: 2.4s;
}

@keyframes ripple {
  from {
    transform: scale(0.65);
    opacity: 1;
  }

  to {
    transform: scale(1.5);
    opacity: 0;
  }
}

.cap {
  width: 190px;
  height: 70px;
}

.files {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 62px));
  gap: 14px 20px;
  justify-content: center;
  align-content: center;
  padding: 0 16px;
}

.files span {
  height: 66px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 9px;
  border-radius: 8px 22px 8px 8px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  box-shadow: inset 0 1px rgba(255, 255, 255, 0.35);
  transition: translate 0.35s var(--ql-spring);
}

.files span:hover {
  translate: 0 -6px;
}

.plugins {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  padding: 0 28px;
}

.plugins div {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--ql-r-md);
  background: var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line);
  font-size: 13px;
  font-weight: 500;
}

.plugins s {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: var(--ql-r-sm);
}

.plugins em {
  margin-left: auto;
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.split {
  position: absolute;
  inset: 44px 30px 34px;
  overflow: hidden;
  border-radius: var(--ql-r-md);
  background: linear-gradient(105deg, #fff 50%, #0c1626 50%);
  box-shadow: var(--ql-shadow);
}

.split i {
  position: absolute;
  left: 22px;
  top: 60px;
  width: 38%;
  height: 9px;
  border-radius: 5px;
  background: #93a6c9;
  opacity: 0.5;
}

.split i:nth-child(1) {
  top: 26px;
  width: 26%;
  opacity: 1;
}

.split i:nth-child(3) {
  top: 82px;
  width: 32%;
}

.split i:nth-child(4) {
  top: 104px;
}

.split img {
  position: absolute;
  right: 18px;
  top: 42px;
  width: 36%;
  height: 110px;
  object-fit: cover;
  border-radius: var(--ql-r-sm);
}

.caps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: center;
  gap: 22px 14px;
  padding: 0 30px;
}

.caps span {
  height: 58px;
  font-size: 14px;
}

.caps small {
  display: block;
  margin-top: 11px;
  text-align: center;
  font-size: 11px;
  color: var(--vp-c-text-2);
}

@media (max-width: 860px) {

  .tile,
  .t0,
  .t1 {
    grid-column: span 6;
  }

  .t5 {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 12px;
  }
}
</style>
