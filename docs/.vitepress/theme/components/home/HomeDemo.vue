<template>
  <section class="hero" :style="{ '--scroll': scroll }">
    <div class="grid-lines" aria-hidden="true" />
    <h1 class="title">
      {{ t('hero.title1') }}<template v-if="t('hero.title2')"><br />{{ t('hero.title2') }}</template>
    </h1>
    <p class="tagline">{{ t('hero.tagline') }}</p>
    <div class="buttons">
      <DownloadButton class="btn ql-pri">{{ t('hero.download') }}</DownloadButton>
      <a class="btn ghost" :href="withBase('/guide/introduction')">
        {{ t('hero.getStarted') }}
      </a>
    </div>

    <!-- Sizes in here are written as calc(N * var(--u)), so the whole
         scene shrinks with the screen like a single picture. -->
    <div class="stage-wrap">
      <div ref="stage" class="stage" :class="{ closed: !open, pressed }">
        <div class="win side s1" aria-hidden="true">
          <div class="bar">useRelease.ts</div>
          <div class="code">
            <i>const</i> <b>release</b> = ref(null)<br />
            <i>async function</i> <b>fetch</b>() {<br />
            &nbsp;&nbsp;<i>const</i> res = <i>await</i> get(API)<br />
            &nbsp;&nbsp;<i>return</i> res.json()<br />
            }
          </div>
        </div>
        <div class="win side s2" aria-hidden="true">
          <div class="bar">report.pdf</div>
          <div class="page">
            <h6 />
            <i v-for="w in pdfLineWidths" :key="w" :style="{ width: w + '%' }" />
            <div class="chart">
              <s v-for="h in pdfChartBars" :key="h" :style="{ height: h + '%' }" />
            </div>
          </div>
        </div>
        <div class="win main">
          <div class="bar">
            <img draggable="false" :src="withBase('/favicon.webp')" alt="" />mountain-lake.jpg
            <span class="tools"><em>{{ t('demo.openWith') }}</em><span>⛶</span><span>✕</span></span>
          </div>
          <img class="photo" draggable="false" :src="withBase('/preview.webp')" :alt="t('demo.photoAlt')" />
        </div>
        <div class="win side s3" aria-hidden="true">
          <div class="bar">interview.mp3<span class="tools">2:14</span></div>
          <div class="wave">
            <s v-for="(h, i) in waveBars" :key="i" :class="{ on: i < 22 }" :style="{ '--h': h }" />
          </div>
        </div>
        <div class="win side s4" aria-hidden="true">
          <div class="bar">assets.zip<span class="tools">12 MB</span></div>
          <div class="zip">
            <div><s />icons<em>{{ t('demo.items', { n: 18 }) }}</em></div>
            <div><s />logo.webp<em>5 KB</em></div>
            <div><s />og-image.png<em>64 KB</em></div>
          </div>
        </div>
        <button class="ql-key space" type="button" :aria-pressed="open" :aria-label="t('demo.spaceLabel')"
          @click="toggle">
          <span v-if="pulse" :key="pulse" class="ripple" aria-hidden="true" />
          <span class="shine" aria-hidden="true" />
          Space
        </button>
        <!-- Tells visitors the key works: keyboard on desktop, tap on touch screens -->
        <p class="hint" aria-live="polite">
          <span
            class="hint-key">{{ t('demo.pressBefore') }}<b>{{ t('demo.pressKey') }}</b>{{ t('demo.pressAfter') }}</span><span
            class="hint-tap">{{ t('demo.hintTap') }}</span>
          {{ open ? t('demo.hintClose') : t('demo.hintOpen') }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { useT } from '../../composables/useT'
import { useSpaceToggle } from '../../composables/useSpaceToggle'
import { useScrollParallax } from '../../composables/useScrollParallax'
import { pdfChartBars, pdfLineWidths, waveBars } from '../../data/home'
import DownloadButton from '../DownloadButton.vue'

// t('key') gives the text in this page's language (docs/.vitepress/locales/*/messages.json).
// The title is two lines: hero.title1 and hero.title2 (a language can leave the second one empty).
const { t } = useT()

// The demo: the Space key logic is in composables/useSpaceToggle.ts
const stage = ref<HTMLElement | null>(null)
const { open, pulse, pressed, toggle } = useSpaceToggle(stage)

// The side windows drift as you scroll (composables/useScrollParallax.ts)
const scroll = useScrollParallax()
</script>

<style scoped>
.hero {
  position: relative;
  text-align: center;
  padding: 56px 20px 0;
}

/* Faint grid that fades out on every side */
.grid-lines {
  position: absolute;
  left: 0;
  right: 0;
  top: -76px;
  height: 760px;
  pointer-events: none;
  background-image: linear-gradient(var(--ql-line) 1px, transparent 1px), linear-gradient(90deg, var(--ql-line) 1px, transparent 1px);
  background-size: 64px 64px;
  background-position: center top;
  -webkit-mask-image: radial-gradient(50% 55% at 50% 35%, #000, transparent);
  mask-image: radial-gradient(50% 55% at 50% 35%, #000, transparent);
}

.title {
  position: relative;
  font-size: clamp(2.5rem, 6.4vw, 5.25rem);
  line-height: 1.04;
  letter-spacing: -0.055em;
  padding-bottom: 6px;
  animation: rise 0.9s var(--ql-ease) both;
}

.tagline {
  position: relative;
  max-width: 620px;
  margin: 20px auto 32px;
  font-size: clamp(1rem, 1.6vw, 1.18rem);
  line-height: 1.6;
  color: var(--vp-c-text-2);
  animation: rise 0.9s var(--ql-ease) 0.08s both;
}

.hero .buttons {
  animation: rise 0.9s var(--ql-ease) 0.16s both;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
}

/* ── Demo scene ── */
.stage-wrap {
  container-type: inline-size;
  max-width: 1240px;
  margin: 52px auto 0;
  animation: rise 1s var(--ql-ease) 0.24s both;
}

.stage {
  --u: calc(100cqw / 1240);
  position: relative;
  height: calc(770 * var(--u));
  text-align: left;
  font-size: calc(13 * var(--u));
  line-height: 1.5;
}

.win {
  position: absolute;
  overflow: hidden;
  border-radius: calc(18 * var(--u));
  background: var(--ql-glass);
  backdrop-filter: blur(28px) saturate(150%);
  -webkit-backdrop-filter: blur(28px) saturate(150%);
  box-shadow: inset 0 0 0 1px var(--ql-edge), var(--ql-shadow);
  transition: opacity 0.4s var(--ql-ease) var(--in, 0ms), transform 0.55s var(--ql-spring) var(--in, 0ms);
}

.bar {
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  height: calc(46 * var(--u));
  padding: 0 calc(18 * var(--u));
  white-space: nowrap;
}

.bar img {
  width: calc(18 * var(--u));
  border-radius: calc(5 * var(--u));
}

.tools {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: calc(22 * var(--u));
  color: var(--vp-c-text-2);
}

.tools em {
  font-style: normal;
  color: var(--vp-c-text-1);
  background: var(--ql-chip);
  padding: calc(2 * var(--u)) calc(12 * var(--u));
  border-radius: calc(7 * var(--u));
}

.main {
  --in: 0ms;
  --out: 260ms;
  left: calc(170 * var(--u));
  top: 0;
  width: calc(900 * var(--u));
  z-index: 3;
}

.photo {
  display: block;
  width: calc(884 * var(--u));
  height: calc(508 * var(--u));
  margin: 0 calc(8 * var(--u)) calc(8 * var(--u));
  border-radius: calc(12 * var(--u));
  object-fit: cover;
}

.side {
  z-index: 4;
  translate: 0 calc(var(--scroll) * var(--speed) * -1px);
}

.s1 {
  --in: 140ms;
  --out: 180ms;
  --speed: 0.05;
  left: calc(4 * var(--u));
  top: calc(96 * var(--u));
  width: calc(268 * var(--u));
}

.s2 {
  --in: 260ms;
  --out: 120ms;
  --speed: 0.09;
  left: calc(974 * var(--u));
  top: calc(54 * var(--u));
  width: calc(262 * var(--u));
}

.s3 {
  --in: 380ms;
  --out: 60ms;
  --speed: 0.03;
  left: calc(50 * var(--u));
  top: calc(404 * var(--u));
  width: calc(310 * var(--u));
  z-index: 5;
}

.s4 {
  --in: 500ms;
  --out: 0ms;
  --speed: 0.06;
  left: calc(922 * var(--u));
  top: calc(386 * var(--u));
  width: calc(300 * var(--u));
  z-index: 5;
}

.code {
  padding: 0 calc(18 * var(--u)) calc(22 * var(--u));
  font-family: var(--vp-font-family-mono);
  font-size: calc(11.5 * var(--u));
  line-height: 2.1;
  color: var(--vp-c-text-2);
}

.code i {
  font-style: normal;
  color: var(--vp-c-brand-1);
}

.code b {
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.page {
  margin: 0 calc(14 * var(--u)) calc(14 * var(--u));
  padding: calc(22 * var(--u));
  border-radius: calc(8 * var(--u));
  background: #fff;
}

.page h6 {
  width: 55%;
  height: calc(12 * var(--u));
  margin: 0 0 calc(18 * var(--u));
  border-radius: 3px;
  background: #16345c;
}

.page i {
  display: block;
  height: calc(6 * var(--u));
  margin-bottom: calc(10 * var(--u));
  border-radius: 3px;
  background: #dfe4ee;
}

.chart {
  display: flex;
  align-items: flex-end;
  gap: calc(9 * var(--u));
  height: calc(70 * var(--u));
  margin-top: calc(20 * var(--u));
}

.chart s {
  flex: 1;
  border-radius: 3px 3px 0 0;
  background: #93a6c9;
}

.wave {
  display: flex;
  align-items: center;
  gap: calc(3 * var(--u));
  height: calc(84 * var(--u));
  padding: 0 calc(20 * var(--u)) calc(10 * var(--u));
}

.wave s {
  flex: 1;
  height: calc(var(--h) * var(--u));
  border-radius: 3px;
  background: #93a6c9;
  opacity: 0.45;
}

.wave s.on {
  background: #2b95e8;
  opacity: 1;
}

.zip {
  padding: 0 calc(10 * var(--u)) calc(12 * var(--u));
}

.zip div {
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  padding: calc(7 * var(--u)) calc(10 * var(--u));
  border-radius: calc(8 * var(--u));
}

.zip div:nth-child(2) {
  background: var(--ql-chip);
}

.zip em {
  margin-left: auto;
  font-style: normal;
  color: var(--vp-c-text-2);
}

.zip s {
  width: calc(14 * var(--u));
  height: calc(17 * var(--u));
  border-radius: 3px;
  background: #93a6c9;
}

/* ── The Space key ── */
.space {
  position: absolute;
  z-index: 6;
  transition: transform 0.45s var(--ql-spring), box-shadow 0.3s;
  left: calc(400 * var(--u));
  top: calc(616 * var(--u));
  width: calc(440 * var(--u));
  height: calc(74 * var(--u));
  border-radius: calc(16 * var(--u));
  font-size: max(13px, calc(16 * var(--u)));
  cursor: pointer;
}

/* A light that travels around the edge of the key (--ang is animated, see custom.css) */
.space::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  pointer-events: none;
  background: conic-gradient(from var(--ang), transparent 0 62%, rgba(43, 149, 232, 0.9) 82%, #cfe6ff 92%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: home-spin 4.5s linear infinite;
  transition: opacity 0.5s;
}

.closed .space::before {
  opacity: 0.3;
}

/* A soft band of light sweeping across the key every few seconds */
.shine {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
}

.shine::before {
  content: "";
  position: absolute;
  top: -20%;
  bottom: -20%;
  left: 0;
  width: 34%;
  background: linear-gradient(100deg, transparent, var(--ql-highlight), transparent);
  transform: translateX(-130%) skewX(-18deg);
  animation: home-sheen 5s ease-in-out 1.2s infinite;
}

.space:hover {
  transform: translateY(-3px);
  box-shadow: inset 0 1px var(--ql-edge), inset 0 0 0 1px var(--ql-line), 0 8px 0 rgba(0, 20, 50, 0.22), 0 18px 40px -12px rgba(43, 149, 232, 0.6);
}

.space:active {
  transition-duration: 0.08s;
  transform: translateY(4px);
  box-shadow: inset 0 0 0 1px var(--ql-line), 0 1px 0 rgba(0, 20, 50, 0.22);
}

.space::after {
  content: "";
  position: absolute;
  left: 36%;
  right: 36%;
  bottom: calc(12 * var(--u));
  height: 3px;
  border-radius: 3px;
  background: #2b95e8;
  box-shadow: 0 0 18px 3px #2b95e8;
  transition: left 0.5s var(--ql-ease), right 0.5s var(--ql-ease), opacity 0.4s;
}

/* The glow under the label breathes while the preview is open */
.stage:not(.closed) .space::after {
  animation: breathe 3s ease-in-out infinite;
}

@keyframes breathe {
  50% {
    box-shadow: 0 0 28px 6px #2b95e8;
    left: 33%;
    right: 33%;
  }
}

/* The line under the key glows while the preview is open and shrinks away when it is closed */
.closed .space::after {
  left: 47%;
  right: 47%;
  opacity: 0.35;
}

/* The instruction under the key */
.hint {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(712 * var(--u));
  margin: 0;
  text-align: center;
  font-size: max(13px, calc(15 * var(--u)));
  color: var(--vp-c-text-2);
}

.hint b {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.hint-tap {
  display: none;
}

@media (hover: none) {
  .hint-key {
    display: none;
  }

  .hint-tap {
    display: inline;
  }
}

/* A ring that spreads out from the key on every press */
.ripple {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  border: 2px solid #2b95e8;
  box-shadow: 0 0 24px #2b95e8, inset 0 0 24px rgba(43, 149, 232, 0.35);
  animation: ripple 0.75s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes ripple {
  from {
    opacity: 0.9;
    transform: scale(1);
  }

  to {
    opacity: 0;
    transform: scale(1.22, 1.55);
  }
}

/* Pressing Space tucks the windows away */
.closed .win {
  opacity: 0;
  pointer-events: none;
  transform: translateY(calc(70 * var(--u))) scale(0.82);
  transition-delay: var(--out, 0ms);
}

/* The on-screen key sinks while the real Space key is held */
.pressed .space {
  transition-duration: 0.08s;
  transform: translateY(4px);
  box-shadow: inset 0 0 0 1px var(--ql-line), 0 1px 0 rgba(0, 20, 50, 0.22);
}

/* Phones: show just the main preview and the key */
@media (max-width: 700px) {
  .stage {
    --u: calc(100cqw / 900);
    height: calc(740 * var(--u));
  }

  .hint {
    top: calc(692 * var(--u));
    font-size: max(13px, calc(22 * var(--u)));
  }

  .side {
    display: none;
  }

  .main {
    left: 0;
  }

  .space {
    left: calc(230 * var(--u));
    top: calc(590 * var(--u));
    height: calc(86 * var(--u));
  }

  .main {
    --in: 0ms;
    --out: 0ms;
  }
}
</style>
